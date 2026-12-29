<script setup lang="ts">
import { errMsg } from '@kickside/ui-kit/errMsg'
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { host } from '@wippy-fe/proxy'
import { applyCommands, countRecords, getBoard, getTimeline, listRecords, readListViews, recordsByIds, writeListViews, type ListViewsState } from '../crm-api'
import { createRecordCommands } from '../crm-commands'
import { CRM_EVENTS, type CrmActivity, type CrmAttribute, type CrmObject, type CrmPipeline, type CrmRecord, type CrmValue, type CrmView, type PipelineStage } from '../crm-types'
import { apiName, displayValue, formatTimestamp, indexRecordNames, initials, matchedChoices, matchExcerpt, objectAttributes, objectName, objectPipeline, recordId, recordLabel, relationEntries, relationValues, stages, subtitleFields, titleField, type NameIndex } from '../crm-model'
import { AGE_COLUMN, agoWords, ageWords, columnLabel, createdAt, defaultColumns, isStale, LAST_ACTIVITY_COLUMN, roleField, staleDays, SYSTEM_COLUMNS, usesActivity } from '../crm-columns'
import { deserializeFilters, parseScopeTokens, serializeConditions, type FilterCondition } from '../crm-filter'
import type { CrmFilter } from '../crm-types'
import { recordRoute } from '../crm-route'
import CrmFilterBar from './CrmFilterBar.vue'
import ValueDisplay from './ValueDisplay.vue'
import RecordEditor from './RecordEditor.vue'

const PAGE = 50
const LANE_PAGE = 30
// The columns every record carries whatever the schema declares, which a view may
// therefore sort on without declaring them as fields.
const SORTABLE_SYSTEM_ATTRS = ['updated_at', 'created_at', 'record_id', LAST_ACTIVITY_COLUMN]
const SYSTEM_SORT_LABELS: Record<string, string> = {
  updated_at: 'Updated',
  created_at: 'Created',
  record_id: 'Record ID',
}

const props = withDefaults(defineProps<{ crmId: string; object: CrmObject; objects: CrmObject[]; attributes: CrmAttribute[]; pipelines: CrmPipeline[]; views: CrmView[]; canWrite?: boolean; revision?: number }>(), { canWrite: true, revision: 0 })
const emit = defineEmits<{ navigate: [route: string] }>()
const records = ref<CrmRecord[]>([])
const names = ref<NameIndex>({})
const timeline = ref<CrmActivity[]>([])
const boardLanes = ref<Record<string, { rows: CrmRecord[]; total: number }>>({})
const layout = ref<'table' | 'board' | 'timeline'>('table')
const command = ref('')
const search = ref('')
const tokenFilters = ref<CrmFilter[]>([])
const loading = ref(true)
const loadingMore = ref(false)
const error = ref('')
const createOpen = ref(false)
const saving = ref(false)
const columnsOpen = ref(false)
const columnsMenuId = useId()
const saveViewOpen = ref(false)
const viewNameDraft = ref('')
const activeViewId = ref('')
const privateViews = ref<CrmView[]>([])
const sort = ref<{ attr: string; dir: 'asc' | 'desc' }>({ attr: '', dir: 'asc' })
const conditions = ref<FilterCondition[]>([])
const total = ref(0)
const grandTotal = ref(0)
const offset = ref(0)
let profileState: ListViewsState = {}

const fields = computed(() => objectAttributes(props.attributes, props.object.type))
const title = computed(() => titleField(fields.value))
const subtitles = computed(() => subtitleFields(fields.value))
const objectViews = computed(() => [...props.views.filter((view) => view.object_type === props.object.type), ...privateViews.value])
// The one filter authority: the criteria editor's conditions plus the command bar's typed
// scope tokens, both serialized by the same contract before they cross the API.
const activeFilters = computed(() => [...serializeConditions(conditions.value, fields.value), ...tokenFilters.value])
const pipeline = computed(() => objectPipeline(props.pipelines, props.object))
const fieldMap = computed(() => Object.fromEntries(fields.value.map((field) => [field.attr, field])))
const validColumns = computed(() => new Set([...fields.value.map((field) => field.attr), ...SYSTEM_COLUMNS.map((column) => column.key)]))
const validAttrs = computed(() => new Set(fields.value.map((field) => field.attr)))
const defaultView = computed(() => props.views.find((view) => view.object_type === props.object.type && (view.layout === 'table' || !view.layout) && Array.isArray(view.spec?.columns) && (view.spec?.columns?.length || 0) > 0))
const baseColumns = computed(() => {
  const declared = defaultView.value?.spec?.columns?.filter((column) => validColumns.value.has(column))
  return declared && declared.length ? declared : defaultColumns(fields.value, pipeline.value)
})
const chosen = ref<string[] | null>(null)
const columns = computed(() => {
  const picked = chosen.value ? chosen.value.filter((column) => validColumns.value.has(column)) : []
  return picked.length ? picked : baseColumns.value
})
const columnOptions = computed(() => [...fields.value.map((field) => ({ key: field.attr, label: field.label || field.attr })), ...SYSTEM_COLUMNS])
const stageField = computed(() => roleField('stage', fields.value, pipeline.value))
const createdField = computed(() => roleField('created', fields.value, pipeline.value))
const needsActivity = computed(() => usesActivity(columns.value))
// While a search is on, the answer leads with the best match. A column the reader
// clicks during that search orders it instead; the list's own order is left alone and
// comes back when the search is cleared.
const searchSort = ref<{ attr: string; dir: 'asc' | 'desc' } | null>(null)
const searching = computed(() => search.value.trim() !== '')
const activeSort = computed(() => (searching.value ? searchSort.value : sort.value.attr ? sort.value : null))
const sortLabel = computed(() => (activeSort.value ? `${sortName(activeSort.value.attr)} ${activeSort.value.dir}` : searching.value ? 'best match' : 'last updated'))
const staleIds = computed(() => new Set(records.value.filter((record) => isStale(record, pipeline.value, stageField.value, createdField.value)).map((record) => record.record_id)))
const staleNote = computed(() => `No activity for ${staleDays(pipeline.value)} days or more while the stage is open`)
const staleColumn = computed(() => (columns.value.includes(LAST_ACTIVITY_COLUMN) ? LAST_ACTIVITY_COLUMN : AGE_COLUMN))
const recordMap = computed(() => Object.fromEntries(records.value.map((record) => [record.record_id, record])))
const isNarrowed = computed(() => activeFilters.value.length > 0 || search.value.trim() !== '')
const shown = computed(() => records.value.length)
const hasMore = computed(() => shown.value < total.value)
const boardTotal = computed(() => Object.values(boardLanes.value).reduce((total, lane) => total + lane.total, 0))
const countLabel = computed(() => {
  const word = (n: number) => (n === 1 ? objectName(props.object).toLowerCase() : props.object.label.toLowerCase())
  if (layout.value === 'board') return `${boardTotal.value} in ${pipeline.value?.label || 'pipeline'}`
  return isNarrowed.value ? `${total.value} of ${grandTotal.value} ${word(total.value)}` : `${grandTotal.value} ${word(grandTotal.value)}`
})
const rangeLabel = computed(() => `${shown.value ? 1 : 0}–${shown.value} of ${total.value}`)
const showViewsBar = computed(() => objectViews.value.length > 0 || saveViewOpen.value)

interface ObjectViewState { columns?: string[]; sort?: { attr: string; dir: 'asc' | 'desc' }; views?: CrmView[] }
function stateFor(): ObjectViewState {
  const byCrm = (profileState[props.crmId] as Record<string, unknown>) || {}
  const entry = byCrm[props.object.type]
  return entry && typeof entry === 'object' ? (entry as ObjectViewState) : {}
}
async function persistState(patch: Partial<ObjectViewState>) {
  const byCrm = { ...((profileState[props.crmId] as Record<string, unknown>) || {}) }
  byCrm[props.object.type] = { ...stateFor(), ...patch }
  profileState = { ...profileState, [props.crmId]: byCrm }
  await writeListViews(profileState)
}
async function persistStateWithNotice(patch: Partial<ObjectViewState>) {
  try { await persistState(patch) }
  catch (cause) { host.toast({ severity: 'error', summary: 'Could not save view preferences', detail: errMsg(cause, 'Profile write failed.') }) }
}
function toggleColumn(attr: string) {
  if (attr === title.value?.attr) return
  const current = chosen.value ? [...chosen.value] : [...columns.value]
  const index = current.indexOf(attr)
  if (index >= 0) current.splice(index, 1)
  else current.push(attr)
  chosen.value = current
  void persistStateWithNotice({ columns: current })
}
function columnsFocusOut(event: FocusEvent) { if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) columnsOpen.value = false }
// The attribute a column is ordered by, or nothing where the query has no order for it.
function sortAttr(column: string): string {
  if (column === LAST_ACTIVITY_COLUMN) return column
  if (column === AGE_COLUMN) return createdField.value?.attr || 'created_at'
  return fieldMap.value[column]?.data_type === 'relation' ? '' : column
}
function sortName(attr: string): string { return attr === sortAttr(AGE_COLUMN) ? 'created' : (SYSTEM_SORT_LABELS[attr] || columnLabel(attr, fields.value)).toLowerCase() }
function started(record: CrmRecord): string { return createdAt(record, createdField.value) }
// Why a record is in a search's answer when its name does not say so.
function matchNote(record: CrmRecord): { field: string; text: string } | null {
  const attr = record.matched_in?.[0]
  if (!attr || !searching.value) return null
  const value = record.values[attr]
  const text = Array.isArray(value) ? matchedChoices(value, search.value, fieldMap.value[attr]).join(', ') : matchExcerpt(value, search.value)
  return { field: columnLabel(attr, fields.value), text }
}
function subtitle(record?: CrmRecord): string {
  if (!record) return ''
  for (const field of subtitles.value) {
    const value = record.values[field.attr]
    if (value === undefined || value === null || value === '') continue
    if (field.data_type === 'relation') { const entries = relationEntries(value, names.value, field.config?.target); if (entries.length) return entries.map((entry) => entry.label).join(', ') }
    return displayValue(value, field)
  }
  return ''
}
function rowName(record?: CrmRecord, fallbackId = ''): string { return record ? recordLabel(record, fields.value) : fallbackId }

// One bounded records_by_ids read resolves the names the page's relation values point at,
// so a cell shows "Cascadia Coffee" instead of a raw company:uuid, without scanning a type.
async function hydrateNames(rows: CrmRecord[], into: NameIndex) {
  indexRecordNames(rows, props.object.type, into, props.attributes)
  const relationAttrs = fields.value.filter((field) => field.data_type === 'relation')
  const ids = new Set<string>()
  for (const record of rows) for (const field of relationAttrs) for (const id of relationValues(record.values[field.attr])) if (!into[id]) ids.add(id)
  if (ids.size) indexRecordNames(await recordsByIds(props.crmId, [...ids]), '', into, props.attributes)
}

// A background load is the same query as the foreground one, re-read to the depth
// the reader has already paged to, without the spinner: an upstream write refreshes
// the rows in place instead of collapsing the view and losing the reader's position.
async function load(options: { background?: boolean } = {}) {
  const depth = options.background ? Math.max(PAGE, records.value.length) : PAGE
  if (!options.background) { loading.value = true; error.value = ''; offset.value = 0 }
  try {
    const [page, count, activity] = await Promise.all([
      listRecords(props.crmId, props.object.type, { filters: activeFilters.value, sort: activeSort.value ?? undefined, search: search.value, limit: depth, offset: 0, lastActivity: needsActivity.value }),
      countRecords(props.crmId, props.object.type),
      getTimeline(props.crmId, undefined, 100),
    ])
    records.value = page.rows; total.value = page.total; grandTotal.value = count; timeline.value = activity
    offset.value = Math.max(0, page.rows.length - PAGE)
    error.value = ''
    const index: NameIndex = {}
    await hydrateNames(page.rows, index)
    names.value = index
    if (layout.value === 'board') await loadBoard()
  } catch (cause) {
    // A failed background read leaves the rows the reader already has.
    if (!options.background) error.value = errMsg(cause, `${props.object.label} could not load.`)
  }
  finally { if (!options.background) loading.value = false }
}
async function loadMore() {
  if (loadingMore.value || !hasMore.value) return
  loadingMore.value = true
  try {
    offset.value += PAGE
    const page = await listRecords(props.crmId, props.object.type, { filters: activeFilters.value, sort: activeSort.value ?? undefined, search: search.value, limit: PAGE, offset: offset.value, lastActivity: needsActivity.value })
    records.value = [...records.value, ...page.rows]; total.value = page.total
    const index = { ...names.value }
    await hydrateNames(page.rows, index)
    names.value = index
  } catch (cause) { host.toast({ severity: 'error', summary: 'Could not load more', detail: errMsg(cause, 'CRM query failed.') }) }
  finally { loadingMore.value = false }
}
async function loadBoard() {
  if (!pipeline.value) { boardLanes.value = {}; return }
  const board = await getBoard(props.crmId, pipeline.value.collection_id, { limit: LANE_PAGE, offset: 0 })
  const ids = Object.values(board).flatMap((lane) => lane.records.map((entry) => entry.record_id))
  const hydrated = ids.length ? await recordsByIds(props.crmId, ids) : []
  const byId = Object.fromEntries(hydrated.map((record) => [record.record_id, record]))
  const lanes: Record<string, { rows: CrmRecord[]; total: number }> = {}
  for (const stage of stages(pipeline.value)) {
    const lane = board[stage.stage_id] || { records: [], total: 0 }
    lanes[stage.stage_id] = { rows: lane.records.map((entry) => byId[entry.record_id]).filter(Boolean), total: lane.total }
  }
  const index: NameIndex = { ...names.value }
  await hydrateNames(hydrated, index)
  boardLanes.value = lanes; names.value = index
}
async function loadMoreInLane(stage: PipelineStage) {
  const lane = boardLanes.value[stage.stage_id]
  if (!pipeline.value || !lane || lane.rows.length >= lane.total) return
  const board = await getBoard(props.crmId, pipeline.value.collection_id, { limit: LANE_PAGE, offset: lane.rows.length })
  const ids = (board[stage.stage_id]?.records || []).map((entry) => entry.record_id)
  const rows = ids.length ? await recordsByIds(props.crmId, ids) : []
  const byId = Object.fromEntries(rows.map((record) => [record.record_id, record]))
  const ordered = ids.map((id) => byId[id]).filter(Boolean)
  const index = { ...names.value }
  await hydrateNames(ordered, index)
  boardLanes.value = { ...boardLanes.value, [stage.stage_id]: { rows: [...lane.rows, ...ordered], total: board[stage.stage_id]?.total || lane.total } }
  names.value = index
}
function changeSort(attr: string) {
  const next = { attr, dir: activeSort.value?.attr === attr && activeSort.value.dir === 'asc' ? 'desc' as const : 'asc' as const }
  if (searching.value) { searchSort.value = next; void load(); return }
  sort.value = next
  void persistStateWithNotice({ sort: sort.value })
  void load()
}
function sortByMatch() { searchSort.value = null; void load() }
async function create(values: Record<string, CrmValue>) {
  saving.value = true
  const id = recordId(props.object.type)
  try {
    await applyCommands(props.crmId, createRecordCommands(id, props.object.type, fields.value, values))
    host.toast({ severity: 'success', summary: `${objectName(props.object)} created`, detail: recordLabel({ record_id: id, values }, fields.value) })
    createOpen.value = false; await load(); emit('navigate', recordRoute(props.object.type, id))
  } catch (cause) { host.toast({ severity: 'error', summary: 'Could not create record', detail: errMsg(cause, 'CRM write failed.') }) }
  finally { saving.value = false }
}
async function move(record: CrmRecord, stage: PipelineStage) {
  if (!pipeline.value) return
  const fromStage = Object.entries(boardLanes.value).find(([, lane]) => lane.rows.some((row) => row.record_id === record.record_id))?.[0]
  if (fromStage === stage.stage_id) return
  try {
    await applyCommands(props.crmId, [{ type: CRM_EVENTS.membershipSet, body: { collection_id: pipeline.value.collection_id, record_id: record.record_id, stage_id: stage.stage_id, position: (boardLanes.value[stage.stage_id]?.total || 0) + 1, ...(fromStage ? { from_stage_id: fromStage } : {}) } }])
    host.toast({ severity: 'success', summary: 'Stage updated', detail: rowName(record) })
    await load()
  } catch (cause) { host.toast({ severity: 'error', summary: 'Could not move record', detail: errMsg(cause, 'CRM write failed.') }) }
}
function activityName(activity: CrmActivity) { return String(activity.payload?.title || activity.activity_type || 'Activity') }

function applyView(view: CrmView) {
  activeViewId.value = view.view_id
  command.value = ''; tokenFilters.value = []; search.value = ''; searchSort.value = null
  conditions.value = view.layout === 'board' ? [] : deserializeFilters(view.spec?.filters, fields.value)
  const cols = Array.isArray(view.spec?.columns) ? view.spec.columns.filter((column) => validColumns.value.has(column)) : []
  if (cols.length) { chosen.value = cols.slice(); void persistState({ columns: cols }) }
  if (view.spec?.sort?.attr) sort.value = { attr: view.spec.sort.attr, dir: view.spec.sort.dir === 'desc' ? 'desc' : 'asc' }
  if (view.layout === 'board' && pipeline.value) layout.value = 'board'
  else if (view.layout === 'timeline') layout.value = 'timeline'
  else layout.value = 'table'
  void load()
}
// The default "All" tab: clear every scope back to the unfiltered object.
function resetView() {
  activeViewId.value = ''; conditions.value = []; command.value = ''; tokenFilters.value = []; search.value = ''; searchSort.value = null
  void load()
}
function confirmSaveView() {
  const name = viewNameDraft.value.trim()
  if (!name) return
  void onSaveView(name)
  viewNameDraft.value = ''; saveViewOpen.value = false
}
async function onSaveView(name: string) {
  const view_id = `private:${props.object.type}:${apiName(name) || 'view'}`
  const spec: CrmView['spec'] = layout.value === 'board'
    ? { columns: columns.value, sort: sort.value }
    : { filters: activeFilters.value, columns: columns.value, sort: sort.value }
  const body: CrmView = { view_id, object_type: props.object.type, name, layout: layout.value, spec }
  if (layout.value === 'board' && pipeline.value) body.collection_id = pipeline.value.collection_id
  try {
    const views = [...privateViews.value.filter((view) => view.view_id !== view_id), body]
    privateViews.value = views
    await persistState({ views })
    host.toast({ severity: 'success', summary: 'View saved', detail: name })
  } catch (cause) { host.toast({ severity: 'error', summary: 'Could not save view', detail: errMsg(cause, 'CRM write failed.') }) }
}

async function loadProfile() {
  try { profileState = await readListViews() }
  catch (cause) {
    profileState = {}
    host.toast({ severity: 'error', summary: 'Could not load view preferences', detail: errMsg(cause, 'Profile read failed.') })
  }
  const state = stateFor()
  privateViews.value = Array.isArray(state.views)
    ? state.views.filter((view) => view && view.object_type === props.object.type && view.view_id.startsWith(`private:${props.object.type}:`))
    : []
  if (Array.isArray(state.columns) && state.columns.length) chosen.value = state.columns.slice()
  // The reader's own choice first, then what the schema declares for this object,
  // then the record's name. The declared view's columns already lead the page;
  // its sort is read the same way rather than being silently replaced by A-Z.
  const declaredSort = defaultView.value?.spec?.sort
  if (state.sort?.attr) sort.value = { attr: state.sort.attr, dir: state.sort.dir === 'desc' ? 'desc' : 'asc' }
  else if (declaredSort?.attr && (validAttrs.value.has(declaredSort.attr) || SORTABLE_SYSTEM_ATTRS.includes(declaredSort.attr))) {
    sort.value = { attr: declaredSort.attr, dir: declaredSort.dir === 'desc' ? 'desc' : 'asc' }
  }
  else sort.value = { attr: title.value?.attr || '', dir: 'asc' }
}

// Parse the command bar into its two honest halves: typed scope tokens become real filters,
// the remainder is the full-text search. Both feed the same load.
function parseCommand() {
  const { filters, text } = parseScopeTokens(command.value, fields.value)
  tokenFilters.value = filters
  if (!text.trim()) searchSort.value = null
  search.value = text
}
function applyCommand() { parseCommand(); void load() }

watch(() => layout.value, (next) => { if (next === 'board') void loadBoard() })
watch(() => props.object.type, async () => {
  layout.value = 'table'; command.value = ''; search.value = ''; searchSort.value = null; tokenFilters.value = []; columnsOpen.value = false; conditions.value = []; chosen.value = null; activeViewId.value = ''
  await loadProfile(); await load()
})
watch(() => JSON.stringify(activeFilters.value), () => load())
// Last activity is read only for a list that shows it.
watch(needsActivity, (needed) => { if (needed && !loading.value) void load({ background: true }) })
// The surface has already coalesced a burst of read-model advances into one
// revision bump, so this refetches exactly this object's current query, once.
watch(() => props.revision, () => { void load({ background: true }) })
let searchTimer: ReturnType<typeof setTimeout> | undefined
watch(command, () => {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(applyCommand, 250)
})
onBeforeUnmount(() => { if (searchTimer) clearTimeout(searchTimer) })
onMounted(async () => { await loadProfile(); await load() })
</script>

<template>
  <section class="crm-page">
    <header class="crm-page-head">
      <div class="crm-page-title"><span class="crm-eyebrow">Records</span><h1>{{ object.label }}</h1></div>
      <div class="crm-page-tools">
        <label v-if="layout !== 'board'" class="crm-search crm-command"><Icon icon="tabler:search" /><input v-model="command" type="search" :placeholder="`Search ${object.label.toLowerCase()} · attr:value…`" aria-label="Search and scope" /><kbd v-if="tokenFilters.length" class="crm-command-scoped" title="Typed scope tokens are applied as filters">{{ tokenFilters.length }} scoped</kbd></label>
        <CrmFilterBar v-if="layout !== 'board'" v-model="conditions" :crm-id="crmId" :fields="fields" />
        <button v-if="!showViewsBar" type="button" class="crm-icon-button" title="Save view" aria-label="Save view" @click="saveViewOpen = true"><Icon icon="tabler:bookmark-plus" /></button>
        <div v-if="layout === 'table'" class="crm-colpicker" @focusout="columnsFocusOut">
          <button class="crm-icon-button" :class="{ active: columnsOpen }" title="Columns" aria-label="Columns" :aria-expanded="columnsOpen" :aria-controls="columnsMenuId" @click="columnsOpen = !columnsOpen"><Icon icon="tabler:columns-3" /></button>
          <div v-if="columnsOpen" :id="columnsMenuId" class="crm-colmenu" role="group" aria-label="Visible columns">
            <span class="crm-colmenu-label">Columns</span>
            <label v-for="option in columnOptions" :key="option.key" class="crm-colopt"><input type="checkbox" :checked="columns.includes(option.key)" :disabled="option.key === title?.attr" @change="toggleColumn(option.key)" /><span>{{ option.label }}</span></label>
          </div>
        </div>
        <div class="crm-segment" aria-label="View layout">
          <button :class="{ active: layout === 'table' }" aria-label="Table view" :aria-pressed="layout === 'table'" @click="layout = 'table'"><Icon icon="tabler:table" /></button>
          <button v-if="pipeline" :class="{ active: layout === 'board' }" aria-label="Board view" :aria-pressed="layout === 'board'" @click="layout = 'board'"><Icon icon="tabler:layout-kanban" /></button>
          <button :class="{ active: layout === 'timeline' }" aria-label="Timeline view" :aria-pressed="layout === 'timeline'" @click="layout = 'timeline'"><Icon icon="tabler:timeline-event" /></button>
        </div>
      </div>
      <div class="crm-page-primary">
        <span class="crm-count" :title="countLabel">{{ countLabel }}</span>
        <button v-if="canWrite" class="crm-button primary" @click="createOpen = true"><Icon icon="tabler:plus" />New {{ objectName(object) }}</button>
      </div>
    </header>
    <div v-if="showViewsBar" class="crm-viewsbar" role="tablist" aria-label="Saved views">
      <button class="crm-vtab" :class="{ active: !activeViewId }" role="tab" :aria-selected="!activeViewId" @click="resetView">All {{ object.label.toLowerCase() }}</button>
      <button v-for="view in objectViews" :key="view.view_id" class="crm-vtab" :class="{ active: activeViewId === view.view_id }" role="tab" :aria-selected="activeViewId === view.view_id" @click="applyView(view)">{{ view.name }}</button>
      <div class="crm-vtab-save">
        <button v-if="!saveViewOpen" class="crm-vtab add" @click="saveViewOpen = true"><Icon icon="tabler:plus" />Save view</button>
        <template v-else>
          <input v-model="viewNameDraft" class="crm-input" placeholder="Name this view" aria-label="View name" @keyup.enter="confirmSaveView" @keyup.esc="saveViewOpen = false" />
          <button class="crm-button primary small" :disabled="!viewNameDraft.trim()" @click="confirmSaveView"><Icon icon="tabler:device-floppy" />Save</button>
          <button class="crm-button small" @click="saveViewOpen = false">Cancel</button>
        </template>
      </div>
    </div>
    <div v-if="loading" class="crm-state"><Icon icon="tabler:loader-2" class="spin" /> Loading {{ object.label.toLowerCase() }}…</div>
    <div v-else-if="error" class="crm-state error" role="alert"><Icon icon="tabler:alert-circle" /><div><strong>{{ object.label }} could not load</strong><span>{{ error }}</span></div><button class="crm-button" @click="load()">Try again</button></div>
    <template v-else-if="layout === 'table'">
      <div class="crm-table-wrap">
        <table class="crm-table">
          <thead><tr>
            <th v-for="column in columns" :key="column" :aria-sort="activeSort && sortAttr(column) === activeSort.attr ? (activeSort.dir === 'asc' ? 'ascending' : 'descending') : undefined">
              <button v-if="sortAttr(column)" @click="changeSort(sortAttr(column))">{{ columnLabel(column, fields) }}<Icon v-if="activeSort?.attr === sortAttr(column)" :icon="activeSort.dir === 'asc' ? 'tabler:chevron-up' : 'tabler:chevron-down'" /></button>
              <template v-else>{{ columnLabel(column, fields) }}</template>
            </th>
            <th aria-label="Open" />
          </tr></thead>
          <tbody><tr v-for="record in records" :key="record.record_id">
            <td v-for="column in columns" :key="column">
              <button v-if="column === title?.attr" type="button" class="crm-name-cell crm-row-link" @click="emit('navigate', recordRoute(object.type, record.record_id))">
                <span class="crm-avatar">{{ initials(rowName(record)) }}</span>
                <span class="crm-name-text"><strong>{{ rowName(record) }}</strong><small v-if="matchNote(record)" class="crm-match" data-test="match-note">Found in {{ matchNote(record)!.field }}: {{ matchNote(record)!.text }}</small></span>
              </button>
              <span v-else-if="column === AGE_COLUMN || column === LAST_ACTIVITY_COLUMN" class="crm-cell crm-when">
                <time v-if="column === AGE_COLUMN" :datetime="started(record)" :title="formatTimestamp(started(record))">{{ ageWords(started(record)) || '—' }}</time>
                <time v-else-if="record.last_activity_at" :datetime="record.last_activity_at" :title="formatTimestamp(record.last_activity_at)">{{ agoWords(record.last_activity_at) }}</time>
                <span v-else class="crm-muted">None yet</span>
                <span v-if="column === staleColumn && staleIds.has(record.record_id)" class="crm-pill tone-medium" :title="staleNote" data-test="stale">Stale</span>
              </span>
              <span v-else class="crm-cell"><ValueDisplay :value="record.values[column]" :attribute="fieldMap[column]" :names="names" compact @navigate="emit('navigate', $event)" /></span>
            </td>
            <td><button type="button" class="crm-row-open" :aria-label="`Open ${rowName(record)}`" @click="emit('navigate', recordRoute(object.type, record.record_id))"><Icon icon="tabler:chevron-right" class="crm-row-arrow" /></button></td>
          </tr></tbody>
        </table>
        <div v-if="!records.length" class="crm-empty"><span class="crm-empty-icon"><Icon icon="tabler:address-book-off" /></span><h2>{{ isNarrowed ? 'No matching records' : `No ${object.label.toLowerCase()} yet` }}</h2><p>{{ isNarrowed ? 'Try a different search or clear the filters.' : `Create the first ${objectName(object).toLowerCase()} to get started.` }}</p><button v-if="!isNarrowed && canWrite" class="crm-button primary" @click="createOpen = true"><Icon icon="tabler:plus" />New {{ objectName(object) }}</button></div>
      </div>
      <footer v-if="records.length" class="crm-gridfoot">
        <span class="crm-mono">{{ rangeLabel }}</span>
        <button v-if="hasMore" class="crm-button" :disabled="loadingMore" @click="loadMore"><Icon v-if="loadingMore" icon="tabler:loader-2" class="spin" />Load {{ Math.min(PAGE, total - shown) }} more</button>
        <span class="crm-grow" />
        <span v-if="staleIds.size" class="crm-foot-meta" data-test="stale-note"><b>Stale</b>: {{ staleNote.toLowerCase() }}</span>
        <button v-if="searching && searchSort" class="crm-button" @click="sortByMatch">Sort by best match</button>
        <span class="crm-foot-meta" data-test="sort-label">Sorted by {{ sortLabel }}</span>
      </footer>
    </template>
    <div v-else-if="layout === 'board' && pipeline" class="crm-board">
      <section v-for="stage in stages(pipeline)" :key="stage.stage_id" class="crm-board-column" @dragover.prevent @drop="canWrite && ($event.dataTransfer?.getData('text/plain') && recordMap[$event.dataTransfer.getData('text/plain')]) && move(recordMap[$event.dataTransfer.getData('text/plain')], stage)">
        <header><span>{{ stage.label }}</span><b>{{ (boardLanes[stage.stage_id]?.total ?? 0) }}</b></header>
        <div class="crm-board-cards"><button v-for="record in boardLanes[stage.stage_id]?.rows || []" :key="record.record_id" class="crm-board-card" :draggable="canWrite" @dragstart="canWrite && $event.dataTransfer?.setData('text/plain', record.record_id)" @click="emit('navigate', recordRoute(object.type, record.record_id))"><span class="crm-avatar">{{ initials(rowName(record)) }}</span><span><strong>{{ rowName(record) }}</strong><small v-if="subtitle(record)">{{ subtitle(record) }}</small></span></button>
          <p v-if="!(boardLanes[stage.stage_id]?.rows || []).length">No records in {{ stage.label }}</p>
          <button v-else-if="(boardLanes[stage.stage_id]?.total ?? 0) > (boardLanes[stage.stage_id]?.rows.length ?? 0)" class="crm-button ghost small crm-lane-more" @click="loadMoreInLane(stage)">Load {{ Math.min(LANE_PAGE, (boardLanes[stage.stage_id]?.total ?? 0) - (boardLanes[stage.stage_id]?.rows.length ?? 0)) }} more</button>
        </div>
      </section>
    </div>
    <div v-else class="crm-feed">
      <article v-for="activity in timeline" :key="activity.activity_id" class="crm-feed-item"><span class="crm-activity-icon"><Icon :icon="activity.activity_type === 'call' ? 'tabler:phone' : activity.activity_type === 'email' ? 'tabler:mail' : activity.activity_type === 'meeting' ? 'tabler:calendar' : 'tabler:note'" /></span><div><strong>{{ activityName(activity) }}</strong><p><button v-if="activity.record_id && recordMap[activity.record_id]" @click="emit('navigate', recordRoute(object.type, activity.record_id))">{{ rowName(recordMap[activity.record_id], activity.record_id) }}</button><span>{{ activity.activity_type }}</span></p></div><time :datetime="activity.occurred_at">{{ formatTimestamp(activity.occurred_at) }}</time></article>
      <div v-if="!timeline.length" class="crm-empty"><span class="crm-empty-icon"><Icon icon="tabler:timeline-event" /></span><h2>No activity yet</h2><p>Calls, emails, meetings, and notes will appear here.</p></div>
    </div>
    <RecordEditor v-if="createOpen" :crm-id="crmId" :title="`New ${objectName(object)}`" :attributes="fields" :schema="attributes" :saving="saving" @close="createOpen = false" @save="create" />
  </section>
</template>

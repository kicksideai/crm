import { u as pa, a as ha, P as ga } from "./wc-runtime-Be-ICKk2.js";
import { defineComponent as ie, openBlock as n, createElementBlock as o, createElementVNode as a, normalizeClass as J, createVNode as I, unref as h, toDisplayString as d, renderSlot as ka, createTextVNode as K, createCommentVNode as A, createBlock as te, createSlots as $a, withCtx as lt, ref as T, computed as S, watch as me, onMounted as De, Fragment as D, renderList as W, withDirectives as Ue, vModelSelect as _a, withKeys as Xe, withModifiers as He, vModelText as et, useId as Et, reactive as wa, onBeforeUnmount as Ot, resolveDynamicComponent as Dt, normalizeStyle as Ca } from "vue";
import { host as ae, loadByTagName as ja, api as wt, on as Ct } from "@wippy-fe/proxy";
import { c as Ft, m as Bt, r as rt, h as se, a as Sa, d as Ne, o as Ve, f as Le, g as ot, i as st, j as Pt, s as qt, k as Ia, l as Wt, n as Ra, t as it, p as xa, q as Ma, u as Va, v as pe, w as _e, x as Ee, y as jt, z as Aa, A as St, B as tt, e as oe, C as It, D as Me, E as Ta, F as ze, G as Na, H as La, I as Ke, J as Ea, K as Oa, L as Rt, M as Da, N as Fa, O as Ba, P as Ut, Q as ct, R as Pa, S as qa, T as Wa, U as Ua, V as za, W as Ka, b as xt, X as Mt, Y as Ya, Z as Ha } from "./crm-model-BzTJ-kfP.js";
import { Icon as M } from "@iconify/vue";
import { s as Ga, a as Qa, _ as Ja } from "./CrmSettings.vue_vue_type_script_setup_true_lang-mA-fJUhp.js";
import { _ as Za } from "./RecordPickerControl.vue_vue_type_script_setup_true_lang-Cp2ZB_p5.js";
import { c as Xa, a as en, r as tn } from "./model-COKQFUj6.js";
import { _ as an } from "./CrmCreate.vue_vue_type_script_setup_true_lang-DwR5ZdoX.js";
function Te(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function nn(e, s) {
  return e;
}
function ln(e, s, t) {
  if (s !== void 0 && !s) return null;
  const l = Te(e) ? e : {}, r = [
    l,
    Te(l.data) ? l.data : null,
    Te(l.payload) ? l.payload : null,
    Te(l.detail) ? l.detail : null
  ].filter(Boolean);
  for (const i of r) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const p = String(i.component_id || ""), $ = String(l.topic || i.topic || "");
    if (s === void 0) {
      if (!p && (!$.startsWith("component.") || $ === "component.")) continue;
    } else if (p && p !== s || !p && $ !== `component.${s}`) continue;
    const N = p || s || $.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: N, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: N } : {
      event: "component.meta.changed",
      component_id: N,
      meta: nn(Te(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function rn(e, s) {
  const t = ln(e, s);
  return t && t.event !== "component.meta.changed" ? t : null;
}
const on = ["role"], sn = { class: "kx-empty-title" }, cn = {
  key: 0,
  class: "kx-empty-sub"
}, un = /* @__PURE__ */ ie({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (s, t) => (n(), o("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      a("div", {
        class: J(["kx-empty-ico", e.tone])
      }, [
        I(h(M), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      a("div", sn, d(e.title), 1),
      e.hint || s.$slots.hint ? (n(), o("p", cn, [
        ka(s.$slots, "hint", {}, () => [
          K(d(e.hint), 1)
        ])
      ])) : A("", !0),
      e.cta ? (n(), te(h(Ga), {
        key: 1,
        label: e.cta,
        onClick: t[0] || (t[0] = (l) => s.$emit("cta"))
      }, $a({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: lt(({ class: l }) => [
            I(h(M), {
              icon: e.ctaIcon,
              class: J(l),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : A("", !0)
    ], 8, on));
  }
});
function dn(e, s) {
  let t, l = 0;
  function r() {
    t = void 0, l = 0, e();
  }
  return {
    signal() {
      const i = Date.now();
      t ? clearTimeout(t) : l = i + s.maxWaitMs, t = setTimeout(r, Math.max(0, Math.min(s.quietMs, l - i)));
    },
    cancel() {
      t && clearTimeout(t), t = void 0, l = 0;
    }
  };
}
const vn = { class: "crm-rail" }, mn = { class: "crm-brand" }, fn = { class: "crm-brand-mark" }, bn = { class: "crm-rail-scope" }, yn = {
  class: "crm-rail-nav",
  "aria-label": "CRM objects"
}, pn = ["onClick"], hn = {
  key: 0,
  class: "crm-rail-count"
}, gn = {
  class: "crm-rail-nav",
  "aria-label": "CRM queues"
}, kn = {
  key: 0,
  class: "crm-rail-badge"
}, $n = {
  class: "crm-rail-nav",
  "aria-label": "CRM data model"
}, _n = /* @__PURE__ */ ie({
  __name: "CrmSidebar",
  props: {
    crmId: {},
    objects: {},
    activeObject: {},
    activeSurface: {},
    workspaceLabel: {},
    canWrite: { type: Boolean },
    revision: {}
  },
  emits: ["navigate"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = T({}), i = T(0), p = S(() => t.activeSurface || "records");
    function $(g) {
      return g >= 1e3 ? `${(g / 1e3).toFixed(g >= 1e4 ? 0 : 1)}k` : String(g);
    }
    async function N() {
      const g = await Promise.all(t.objects.map(async (y) => {
        try {
          return [y.type, await Ft(t.crmId, y.type)];
        } catch {
          return null;
        }
      })), m = {};
      for (const y of g) y && (m[y[0]] = y[1]);
      r.value = m;
    }
    async function w() {
      try {
        i.value = (await Bt(t.crmId, { limit: 1 })).total;
      } catch {
        i.value = 0;
      }
    }
    function _() {
      N(), w();
    }
    return me(() => [t.crmId, t.objects, t.revision], _), De(_), (g, m) => (n(), o("aside", vn, [
      a("div", mn, [
        a("span", fn, [
          I(h(M), {
            icon: "tabler:address-book",
            "aria-hidden": "true"
          })
        ]),
        m[3] || (m[3] = a("div", { class: "crm-brand-text" }, [
          a("strong", null, "CRM"),
          a("small", null, "Workbench")
        ], -1))
      ]),
      a("div", bn, [
        a("span", null, [
          m[4] || (m[4] = K("Workspace ", -1)),
          a("strong", null, d(e.workspaceLabel || "CRM"), 1)
        ])
      ]),
      m[8] || (m[8] = a("div", { class: "crm-rail-label" }, "Objects", -1)),
      a("nav", yn, [
        (n(!0), o(D, null, W(e.objects, (y) => (n(), o("button", {
          key: y.type,
          class: J({ active: p.value === "records" && e.activeObject === y.type }),
          onClick: (b) => l("navigate", y.type)
        }, [
          I(h(M), {
            icon: y.icon || "tabler:category",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          a("span", null, d(y.label || y.type), 1),
          r.value[y.type] !== void 0 ? (n(), o("b", hn, d($(r.value[y.type])), 1)) : A("", !0)
        ], 10, pn))), 128)),
        e.canWrite ? (n(), o("button", {
          key: 0,
          class: "crm-rail-add",
          onClick: m[0] || (m[0] = (y) => l("navigate", "model"))
        }, [
          I(h(M), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          m[5] || (m[5] = a("span", null, "New object", -1))
        ])) : A("", !0)
      ]),
      m[9] || (m[9] = a("div", { class: "crm-rail-label" }, "Queues", -1)),
      a("nav", gn, [
        a("button", {
          class: J({ active: p.value === "review" }),
          onClick: m[1] || (m[1] = (y) => l("navigate", "review"))
        }, [
          I(h(M), {
            icon: "tabler:git-merge",
            "aria-hidden": "true"
          }),
          m[6] || (m[6] = a("span", null, "Needs review", -1)),
          i.value ? (n(), o("b", kn, d(i.value), 1)) : A("", !0)
        ], 2)
      ]),
      m[10] || (m[10] = a("div", { class: "crm-rail-label" }, "Model", -1)),
      a("nav", $n, [
        a("button", {
          class: J({ active: p.value === "model" }),
          onClick: m[2] || (m[2] = (y) => l("navigate", "model"))
        }, [
          I(h(M), {
            icon: "tabler:table-options",
            "aria-hidden": "true"
          }),
          m[7] || (m[7] = a("span", null, "Objects & fields", -1))
        ], 2)
      ])
    ]));
  }
}), we = {
  recordCreated: "kickside.crm.events:record.created",
  recordUpdated: "kickside.crm.events:record.updated",
  recordDeleted: "kickside.crm.events:record.deleted",
  relationLinked: "kickside.crm.events:relation.linked",
  relationUnlinked: "kickside.crm.events:relation.unlinked",
  membershipSet: "kickside.crm.events:membership.set",
  activityLogged: "kickside.crm.events:activity.logged"
};
function qe(e) {
  return `${e.kind}\0${e.type}\0${e.id}`;
}
function wn(e) {
  return { kind: e.kind, type: e.type, id: e.id };
}
function at(e, s, t, l, r) {
  return {
    type: e,
    body: {
      record_id: s,
      object_type: t,
      attr: l.attr,
      reference: wn(r),
      ...l.config?.relation ? { relation: l.config.relation } : {}
    }
  };
}
function nt(e, s) {
  const t = /* @__PURE__ */ new Map(), l = new Set(e.filter((i) => i.data_type === "relation").map((i) => i.attr)), r = {};
  for (const [i, p] of Object.entries(s))
    l.has(i) ? t.set(i, rt(p)) : r[i] = p;
  for (const i of l) t.has(i) || t.set(i, []);
  return { scalars: r, relations: t };
}
function Cn(e, s, t, l) {
  const r = nt(t, l), i = [{ type: we.recordCreated, body: { record_id: e, object_type: s, values: r.scalars } }];
  for (const p of t)
    if (p.data_type === "relation")
      for (const $ of r.relations.get(p.attr) || [])
        i.push(at(we.relationLinked, e, s, p, $));
  return i;
}
function jn(e, s, t, l, r) {
  const i = nt(t, l), p = nt(t, r), $ = {}, N = [], w = /* @__PURE__ */ new Set([...Object.keys(i.scalars), ...Object.keys(p.scalars)]);
  for (const g of w)
    JSON.stringify(i.scalars[g]) !== JSON.stringify(p.scalars[g]) && (p.scalars[g] === void 0 ? N.push(g) : $[g] = p.scalars[g]);
  const _ = [];
  (Object.keys($).length || N.length) && _.push({
    type: we.recordUpdated,
    body: { record_id: e, object_type: s, ...Object.keys($).length ? { set: $ } : {}, ...N.length ? { unset: N } : {} }
  });
  for (const g of t) {
    if (g.data_type !== "relation") continue;
    const m = i.relations.get(g.attr) || [], y = p.relations.get(g.attr) || [], b = new Set(m.map(qe)), u = new Set(y.map(qe));
    for (const k of m)
      u.has(qe(k)) || _.push(at(we.relationUnlinked, e, s, g, k));
    for (const k of y)
      b.has(qe(k)) || _.push(at(we.relationLinked, e, s, g, k));
  }
  return _;
}
const he = {
  eq: { label: "is", arity: "one" },
  neq: { label: "is not", arity: "one" },
  contains: { label: "contains", arity: "one" },
  any_of: { label: "is any of", arity: "list" },
  gt: { label: "greater than", arity: "one" },
  gte: { label: "at least", arity: "one" },
  lt: { label: "less than", arity: "one" },
  lte: { label: "at most", arity: "one" },
  between: { label: "between", arity: "two" },
  before: { label: "before", arity: "one" },
  after: { label: "after", arity: "one" },
  is_empty: { label: "is empty", arity: "none" },
  is_set: { label: "is set", arity: "none" }
};
function Sn(e) {
  return !0;
}
function zt(e) {
  return e.filter(Sn);
}
const $e = ["is_set", "is_empty"];
function Kt(e) {
  switch (e) {
    case "number":
    case "currency":
      return ["eq", "neq", "gt", "gte", "lt", "lte", "between", ...$e];
    case "date":
      return ["before", "after", "between", ...$e];
    case "boolean":
      return ["eq", ...$e];
    case "select":
      return ["eq", "any_of", "neq", ...$e];
    case "multi_select":
      return ["any_of", "eq", ...$e];
    case "relation":
      return ["eq", ...$e];
    default:
      return ["contains", "eq", "neq", ...$e];
  }
}
function In(e) {
  return Kt(e)[0];
}
function Ye(e, s) {
  return e.find((t) => t.attr === s);
}
let Vt = 0;
function Yt() {
  return Vt += 1, `fc_${Vt}_${Math.random().toString(36).slice(2, 8)}`;
}
function ut(e, s) {
  return he[s].arity === "list" ? [] : e === "boolean" ? !0 : "";
}
function At(e) {
  const s = In(e.data_type);
  return { id: Yt(), attr: e.attr, op: s, value: ut(e.data_type, s) };
}
function Rn(e, s, t) {
  const l = t?.data_type || "text";
  return { ...e, op: s, value: ut(l, s), value2: void 0 };
}
function Qe(e) {
  return e == null ? !1 : typeof e == "string" ? e.trim() !== "" : Array.isArray(e) ? e.length > 0 : !0;
}
function Ht(e) {
  const s = he[e.op]?.arity;
  return !e.attr || !s ? !1 : s === "none" ? !0 : s === "list" ? Array.isArray(e.value) && e.value.length > 0 : s === "two" ? Qe(e.value) && Qe(e.value2) : Qe(e.value);
}
function fe(e, s) {
  if (e == null) return "";
  if (s === "number" || s === "currency") {
    const t = typeof e == "number" ? e : Number(String(e));
    return Number.isFinite(t) ? t : "";
  }
  return s === "boolean" ? typeof e == "boolean" ? e : String(e) === "true" : e;
}
function xn(e) {
  return e === null || ["string", "number", "boolean"].includes(typeof e);
}
function Mn(e, s) {
  const t = [];
  for (const l of e) {
    if (!Ht(l)) continue;
    const r = Ye(s, l.attr)?.data_type || "text", i = he[l.op].arity;
    if (i === "none") {
      t.push({ attr: l.attr, op: l.op, value: null });
      continue;
    }
    if (i === "two") {
      t.push({ attr: l.attr, op: l.op, value: [fe(l.value, r), fe(l.value2, r)] });
      continue;
    }
    if (i === "list") {
      const p = Array.isArray(l.value) ? l.value : [l.value];
      t.push({ attr: l.attr, op: l.op, value: p.map(($) => fe($, r)) });
      continue;
    }
    t.push({ attr: l.attr, op: l.op, value: fe(l.value, r) });
  }
  return t;
}
function Vn(e, s) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const l of e) {
    if (!l || typeof l.attr != "string" || typeof l.op != "string") throw new Error("Invalid saved-view filter");
    const r = l.op;
    if (!he[r]) throw new Error("Unknown saved-view filter operator: " + l.op);
    const i = Ye(s, l.attr)?.data_type || "text", p = he[r].arity, $ = { id: Yt(), attr: l.attr, op: r, value: ut(i, r) };
    if (p === "two" && Array.isArray(l.value))
      $.value = fe(l.value[0], i), $.value2 = fe(l.value[1], i);
    else if (p === "list") {
      if (!Array.isArray(l.value)) throw new Error("Saved-view list filter requires an array");
      const N = l.value;
      $.value = N.map((w) => fe(w, i)).filter(xn);
    } else p === "one" && ($.value = fe(l.value, i));
    t.push($);
  }
  return t;
}
function An(e, s) {
  const t = e.toLowerCase();
  return zt(s).find(
    (l) => l.attr.toLowerCase() === t || (l.label || "").toLowerCase() === t || se(l.attr).toLowerCase() === t
  );
}
function Tn(e, s) {
  const t = [], l = [];
  for (const r of String(e || "").split(/\s+/)) {
    if (!r) continue;
    const i = /^([A-Za-z][\w]*):(.+)$/.exec(r), p = i ? An(i[1], s) : void 0;
    i && p ? t.push({ attr: p.attr, op: "eq", value: fe(i[2], p.data_type) }) : l.push(r);
  }
  return { filters: t, text: l.join(" ") };
}
function We(e, s) {
  return e == null || e === "" ? "" : typeof e == "boolean" ? e ? "Yes" : "No" : s?.data_type === "relation" ? Sa(String(e)) : String(e);
}
function Nn(e, s) {
  const t = he[e.op], l = s?.label || se(e.attr);
  return t ? t.arity === "none" ? { field: l, op: t.label, value: "" } : t.arity === "two" ? { field: l, op: t.label, value: `${We(e.value, s)} – ${We(e.value2, s)}` } : t.arity === "list" ? { field: l, op: t.label, value: (Array.isArray(e.value) ? e.value : []).map((r) => We(r, s)).join(", ") } : { field: l, op: t.label, value: We(e.value, s) } : { field: l, op: e.op, value: "" };
}
const Ln = { class: "crm-reference-input" }, En = {
  key: 0,
  class: "crm-reference-values",
  "aria-label": "Selected references"
}, On = ["aria-label", "onClick"], Dn = {
  key: 2,
  class: "crm-reference-compose"
}, Fn = ["disabled"], Bn = ["value"], Pn = ["disabled", "placeholder", "aria-label", "onKeyup"], qn = ["disabled"], Gt = /* @__PURE__ */ ie({
  __name: "ReferenceInput",
  props: {
    crmId: {},
    target: {},
    cardinality: {},
    modelValue: { type: [String, Number, Boolean, null, Array, Object] },
    attributes: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = S(() => rt(t.modelValue)), i = T(""), p = T(""), $ = S(() => t.target.kind === "principal" ? t.target.kinds || [] : []), N = S(() => t.target.kind === "component" ? String(t.target.class || "") : ""), w = S(() => N.value || p.value || $.value[0] || "");
    function _(b) {
      if (t.cardinality === "many") {
        const u = r.value.filter((k) => !(k.kind === b.kind && k.type === b.type && k.id === b.id));
        l("update:modelValue", [...u, b]);
      } else l("update:modelValue", b);
    }
    function g(b) {
      if (!b) {
        t.cardinality === "one" && l("update:modelValue", void 0);
        return;
      }
      const u = String(t.target.object_type || b.object_type);
      _({ kind: "record", type: u, id: b.record_id, label: Ne(b, Ve(t.attributes || [], u)) });
    }
    function m() {
      const b = i.value.trim(), u = w.value.trim();
      !b || !u || t.target.kind === "record" || (_({ kind: t.target.kind, type: u, id: b }), i.value = "");
    }
    function y(b) {
      const u = r.value.filter((k, O) => O !== b);
      l("update:modelValue", t.cardinality === "many" ? u : void 0);
    }
    return (b, u) => (n(), o("div", Ln, [
      r.value.length ? (n(), o("div", En, [
        (n(!0), o(D, null, W(r.value, (k, O) => (n(), o("span", {
          key: `${k.kind}:${k.type}:${k.id}`,
          class: "crm-reference-chip"
        }, [
          a("span", null, d(k.label || h(se)(k.id)), 1),
          a("small", null, d(h(se)(k.type)), 1),
          e.disabled ? A("", !0) : (n(), o("button", {
            key: 0,
            type: "button",
            "aria-label": `Remove ${k.label || k.id}`,
            onClick: (E) => y(O)
          }, [
            I(h(M), { icon: "tabler:x" })
          ], 8, On))
        ]))), 128))
      ])) : A("", !0),
      e.target.kind === "record" && (e.cardinality === "many" || !r.value.length) ? (n(), te(Za, {
        key: 1,
        "crm-id": e.crmId,
        "object-type": e.target.object_type,
        attributes: e.attributes,
        disabled: e.disabled,
        "model-value": e.cardinality === "one" ? r.value[0]?.id : "",
        placeholder: `Search ${h(se)(e.target.object_type || "records")}…`,
        onSelect: g
      }, null, 8, ["crm-id", "object-type", "attributes", "disabled", "model-value", "placeholder"])) : e.target.kind !== "record" && (e.cardinality === "many" || !r.value.length) ? (n(), o("div", Dn, [
        e.target.kind === "principal" && $.value.length > 1 ? Ue((n(), o("select", {
          key: 0,
          "onUpdate:modelValue": u[0] || (u[0] = (k) => p.value = k),
          class: "crm-input",
          disabled: e.disabled,
          "aria-label": "Principal type"
        }, [
          u[2] || (u[2] = a("option", { value: "" }, "Choose type…", -1)),
          (n(!0), o(D, null, W($.value, (k) => (n(), o("option", {
            key: k,
            value: k
          }, d(h(se)(k)), 9, Bn))), 128))
        ], 8, Fn)), [
          [_a, p.value]
        ]) : A("", !0),
        Ue(a("input", {
          "onUpdate:modelValue": u[1] || (u[1] = (k) => i.value = k),
          class: "crm-input",
          disabled: e.disabled,
          placeholder: e.target.kind === "component" ? "Component ID" : "Directory ID",
          "aria-label": e.target.kind === "component" ? "Component ID" : "Directory ID",
          onKeyup: Xe(He(m, ["prevent"]), ["enter"])
        }, null, 40, Pn), [
          [et, i.value]
        ]),
        a("button", {
          type: "button",
          class: "crm-button",
          disabled: e.disabled || !i.value.trim() || !w.value,
          onClick: m
        }, [
          I(h(M), { icon: "tabler:plus" }),
          u[3] || (u[3] = K("Add", -1))
        ], 8, qn)
      ])) : A("", !0)
    ]));
  }
}), Wn = { class: "crm-filterbar" }, Un = ["aria-expanded", "aria-controls"], zn = {
  key: 0,
  class: "crm-filter-count"
}, Kn = ["id"], Yn = {
  key: 0,
  class: "crm-filter-empty"
}, Hn = ["value", "onChange"], Gn = ["value"], Qn = ["value", "onChange"], Jn = ["value"], Zn = {
  key: 0,
  class: "crm-filter-novalue"
}, Xn = ["value", "onChange"], el = ["value", "onChange"], tl = ["value"], al = ["onChange"], nl = ["value", "selected"], ll = ["type", "value", "onInput"], rl = ["type", "value", "onInput"], ol = ["type", "value", "onInput"], sl = ["onClick"], il = { class: "crm-filter-actions" }, cl = { class: "crm-filter-chips" }, ul = ["onClick"], dl = { class: "crm-filter-chip-field" }, vl = { class: "crm-filter-chip-op" }, ml = {
  key: 0,
  class: "crm-filter-chip-value"
}, fl = /* @__PURE__ */ ie({
  __name: "CrmFilterBar",
  props: {
    crmId: {},
    fields: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = T(!1), i = Et(), p = S(() => zt(t.fields)), $ = S(() => t.modelValue.filter(Ht)), N = S(() => $.value.length);
    function w(V) {
      return Ye(t.fields, V.attr);
    }
    function _(V) {
      return Kt(w(V)?.data_type || "text");
    }
    function g(V) {
      return w(V)?.config?.choices || [];
    }
    function m(V) {
      return Array.isArray(V) ? V.map(String) : [];
    }
    function y(V) {
      return Nn(V, w(V));
    }
    function b(V) {
      const x = w(V)?.data_type || "text", C = he[V.op].arity;
      return C === "none" ? "none" : x === "boolean" ? "bool" : x === "select" || x === "multi_select" ? C === "list" ? "choices-multi" : "choices-single" : x === "relation" ? "relation" : x === "number" || x === "currency" ? C === "two" ? "number-range" : "number" : x === "date" ? C === "two" ? "date-range" : "date" : "text";
    }
    function u(V) {
      l("update:modelValue", V);
    }
    function k(V, x) {
      u(t.modelValue.map((C) => C.id === V ? { ...C, ...x } : C));
    }
    function O(V, x) {
      const C = Ye(t.fields, x);
      if (!C) return;
      const L = At(C);
      u(t.modelValue.map((q) => q.id === V ? { ...L, id: V } : q));
    }
    function E(V, x) {
      const C = t.modelValue.find((L) => L.id === V);
      C && k(V, Rn(C, x, w(C)));
    }
    function F(V, x) {
      k(V, { value: x });
    }
    function H(V, x) {
      k(V, { value2: x });
    }
    function Z(V, x) {
      const C = x.target;
      k(V, { value: [...C.selectedOptions].map((L) => L.value) });
    }
    function ne() {
      const V = p.value[0];
      V && (u([...t.modelValue, At(V)]), r.value = !0);
    }
    function Y(V) {
      u(t.modelValue.filter((x) => x.id !== V));
    }
    function X() {
      u([]);
    }
    function z(V, x) {
      V.currentTarget.contains(V.relatedTarget) || x();
    }
    return (V, x) => (n(), o("div", Wn, [
      a("div", {
        class: "crm-filter-add",
        onFocusout: x[1] || (x[1] = (C) => z(C, () => r.value = !1))
      }, [
        a("button", {
          class: J(["crm-button", { active: r.value || N.value > 0 }]),
          "aria-expanded": r.value,
          "aria-controls": h(i),
          onClick: x[0] || (x[0] = (C) => r.value = !r.value)
        }, [
          I(h(M), { icon: "tabler:filter" }),
          x[2] || (x[2] = K("Filter", -1)),
          N.value ? (n(), o("b", zn, d(N.value), 1)) : A("", !0)
        ], 10, Un),
        r.value ? (n(), o("div", {
          key: 0,
          id: h(i),
          class: "crm-filter-menu",
          role: "group",
          "aria-label": "Filter conditions"
        }, [
          e.modelValue.length ? A("", !0) : (n(), o("div", Yn, "No conditions yet.")),
          (n(!0), o(D, null, W(e.modelValue, (C) => (n(), o("div", {
            key: C.id,
            class: "crm-filter-row"
          }, [
            a("select", {
              class: "crm-input",
              value: C.attr,
              "aria-label": "Filter field",
              onChange: (L) => O(C.id, L.target.value)
            }, [
              (n(!0), o(D, null, W(p.value, (L) => (n(), o("option", {
                key: L.attr,
                value: L.attr
              }, d(L.label || h(se)(L.attr)), 9, Gn))), 128))
            ], 40, Hn),
            a("select", {
              class: "crm-input",
              value: C.op,
              "aria-label": "Filter operator",
              onChange: (L) => E(C.id, L.target.value)
            }, [
              (n(!0), o(D, null, W(_(C), (L) => (n(), o("option", {
                key: L,
                value: L
              }, d(h(he)[L].label), 9, Jn))), 128))
            ], 40, Qn),
            b(C) === "none" ? (n(), o("span", Zn)) : b(C) === "bool" ? (n(), o("select", {
              key: 1,
              class: "crm-input",
              value: String(C.value === !0),
              "aria-label": "Filter value",
              onChange: (L) => F(C.id, L.target.value === "true")
            }, [...x[3] || (x[3] = [
              a("option", { value: "true" }, "Yes", -1),
              a("option", { value: "false" }, "No", -1)
            ])], 40, Xn)) : b(C) === "choices-single" ? (n(), o("select", {
              key: 2,
              class: "crm-input",
              value: String(C.value ?? ""),
              "aria-label": "Filter value",
              onChange: (L) => F(C.id, L.target.value)
            }, [
              x[4] || (x[4] = a("option", {
                value: "",
                disabled: ""
              }, "Select…", -1)),
              (n(!0), o(D, null, W(g(C), (L) => (n(), o("option", {
                key: L,
                value: L
              }, d(L), 9, tl))), 128))
            ], 40, el)) : b(C) === "choices-multi" ? (n(), o("select", {
              key: 3,
              class: "crm-input crm-multi",
              multiple: "",
              "aria-label": "Filter values",
              onChange: (L) => Z(C.id, L)
            }, [
              (n(!0), o(D, null, W(g(C), (L) => (n(), o("option", {
                key: L,
                value: L,
                selected: m(C.value).includes(L)
              }, d(L), 9, nl))), 128))
            ], 40, al)) : b(C) === "relation" && h(Le)(w(C)) ? (n(), te(Gt, {
              key: 4,
              class: "crm-filter-relation",
              "crm-id": e.crmId,
              target: h(Le)(w(C)),
              cardinality: "one",
              "model-value": C.value,
              attributes: e.fields,
              "onUpdate:modelValue": (L) => F(C.id, L ?? "")
            }, null, 8, ["crm-id", "target", "model-value", "attributes", "onUpdate:modelValue"])) : b(C) === "number-range" || b(C) === "date-range" ? (n(), o(D, { key: 5 }, [
              a("input", {
                class: "crm-input",
                type: b(C) === "date-range" ? "date" : "number",
                value: C.value ?? "",
                "aria-label": "Filter range start",
                onInput: (L) => F(C.id, L.target.value)
              }, null, 40, ll),
              x[5] || (x[5] = a("span", { class: "crm-filter-dash" }, "–", -1)),
              a("input", {
                class: "crm-input",
                type: b(C) === "date-range" ? "date" : "number",
                value: C.value2 ?? "",
                "aria-label": "Filter range end",
                onInput: (L) => H(C.id, L.target.value)
              }, null, 40, rl)
            ], 64)) : (n(), o("input", {
              key: 6,
              class: "crm-input",
              type: b(C) === "number" ? "number" : b(C) === "date" ? "date" : "text",
              value: C.value ?? "",
              placeholder: "Value",
              "aria-label": "Filter value",
              onInput: (L) => F(C.id, L.target.value)
            }, null, 40, ol)),
            a("button", {
              class: "crm-icon-button danger",
              title: "Remove condition",
              "aria-label": "Remove condition",
              onClick: (L) => Y(C.id)
            }, [
              I(h(M), { icon: "tabler:x" })
            ], 8, sl)
          ]))), 128)),
          a("div", il, [
            a("button", {
              class: "crm-button",
              onClick: ne
            }, [
              I(h(M), { icon: "tabler:plus" }),
              x[6] || (x[6] = K("Add condition", -1))
            ]),
            e.modelValue.length ? (n(), o("button", {
              key: 0,
              class: "crm-button danger-text",
              onClick: X
            }, "Clear all")) : A("", !0)
          ])
        ], 8, Kn)) : A("", !0)
      ], 32),
      a("div", cl, [
        (n(!0), o(D, null, W($.value, (C) => (n(), o("button", {
          key: C.id,
          class: "crm-filter-chip",
          onClick: (L) => Y(C.id)
        }, [
          a("span", dl, d(y(C).field), 1),
          a("span", vl, d(y(C).op), 1),
          y(C).value ? (n(), o("span", ml, d(y(C).value), 1)) : A("", !0),
          I(h(M), { icon: "tabler:x" })
        ], 8, ul))), 128))
      ])
    ]));
  }
}), bl = {
  key: 0,
  class: "crm-rels"
}, yl = ["href"], pl = ["onClick"], hl = {
  key: 2,
  class: "crm-rel plain"
}, gl = {
  key: 1,
  class: "crm-muted"
}, kl = {
  key: 1,
  class: "crm-muted",
  "aria-hidden": "true"
}, $l = {
  key: 2,
  class: "crm-struct"
}, _l = { class: "crm-struct-grid" }, wl = {
  key: 0,
  class: "crm-flag"
}, Cl = {
  key: 1,
  class: "crm-flag-blank",
  "aria-hidden": "true"
}, jl = {
  key: 4,
  class: "crm-chips"
}, Sl = ["href"], Il = ["href"], Oe = /* @__PURE__ */ ie({
  __name: "ValueDisplay",
  props: {
    value: { type: [String, Number, Boolean, null, Array, Object], default: void 0 },
    attribute: { default: void 0 },
    compact: { type: Boolean },
    names: { default: void 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = S(() => t.attribute?.data_type === "relation"), i = S(() => r.value ? ot(t.value, t.names, Le(t.attribute)) : []), p = S(() => t.attribute?.data_type === "boolean"), $ = S(() => st(t.value, t.attribute)), N = S(() => Array.isArray(t.value) && t.value.every((y) => y === null || typeof y != "object")), w = S(() => Pt(t.value, t.attribute)), _ = S(() => w.value ? qt(t.value) : []), g = S(() => {
      const y = `${_.value.length} field${_.value.length === 1 ? "" : "s"}`, b = t.attribute?.label?.trim();
      return b ? `${b} — ${y}` : y;
    }), m = S(() => (!r.value && N.value ? t.value : t.attribute?.data_type === "select" && t.value ? [t.value] : []).map((b) => ({ key: String(b), label: Ia(b) })));
    return (y, b) => r.value ? (n(), o("span", bl, [
      i.value.length ? (n(!0), o(D, { key: 0 }, W(i.value, (u) => (n(), o(D, {
        key: `${u.kind}:${u.type}:${u.id}`
      }, [
        u.href ? (n(), o("a", {
          key: 0,
          class: "crm-rel",
          href: u.href,
          target: "_blank",
          rel: "noopener"
        }, d(u.label), 9, yl)) : u.route ? (n(), o("button", {
          key: 1,
          type: "button",
          class: "crm-rel",
          onClick: He((k) => l("navigate", u.route), ["stop"])
        }, d(u.label), 9, pl)) : (n(), o("span", hl, d(u.label), 1))
      ], 64))), 128)) : (n(), o("span", gl, "—"))
    ])) : w.value && e.compact ? (n(), o("span", kl, "—")) : w.value ? (n(), o("details", $l, [
      a("summary", null, d(g.value), 1),
      a("dl", _l, [
        (n(!0), o(D, null, W(_.value, (u) => (n(), o("div", {
          key: u.label
        }, [
          a("dt", null, d(u.label), 1),
          a("dd", null, d(u.text), 1)
        ]))), 128))
      ])
    ])) : p.value && e.compact ? (n(), o(D, { key: 3 }, [
      e.value === !0 ? (n(), o("span", wl, d(e.attribute?.label || "Yes"), 1)) : (n(), o("span", Cl))
    ], 64)) : m.value.length ? (n(), o("span", jl, [
      (n(!0), o(D, null, W(m.value, (u) => (n(), o("span", {
        key: u.key,
        class: "crm-chip"
      }, d(u.label), 1))), 128))
    ])) : e.attribute?.data_type === "email" && e.value ? (n(), o("a", {
      key: 5,
      class: "crm-link",
      href: `mailto:${e.value}`
    }, d($.value), 9, Sl)) : e.attribute?.data_type === "url" && e.value ? (n(), o("a", {
      key: 6,
      class: "crm-link",
      href: String(e.value),
      target: "_blank",
      rel: "noopener"
    }, d($.value), 9, Il)) : p.value && typeof e.value == "boolean" ? (n(), o("span", {
      key: 7,
      class: J(["crm-boolean", { on: e.value === !0 }])
    }, [
      b[0] || (b[0] = a("span", null, null, -1)),
      K(d($.value), 1)
    ], 2)) : (n(), o("span", {
      key: 8,
      class: J({ "crm-muted": $.value === "—", "crm-value-compact": e.compact })
    }, d($.value), 3));
  }
}), Rl = { class: "crm-field" }, xl = { class: "crm-field-label" }, Ml = {
  key: 0,
  "aria-label": "required"
}, Vl = {
  key: 0,
  class: "crm-field-help"
}, Al = ["value", "disabled"], Tl = ["value"], Nl = ["value", "disabled"], Ll = ["value"], El = {
  key: 3,
  class: "crm-switch"
}, Ol = ["checked", "disabled"], Dl = {
  key: 5,
  class: "crm-inline-error",
  role: "alert"
}, Fl = ["type", "value", "required", "min", "max", "minlength", "maxlength", "pattern", "disabled"], Bl = /* @__PURE__ */ ie({
  __name: "FieldInput",
  props: {
    crmId: {},
    attribute: {},
    attributes: {},
    modelValue: { type: [String, Number, Boolean, null, Array, Object] },
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = S(() => t.attribute.config || {});
    function i(_) {
      const g = _.target;
      t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? l("update:modelValue", g.value === "" ? void 0 : Number(g.value)) : t.attribute.data_type === "datetime" ? l("update:modelValue", g.value === "" ? void 0 : `${g.value}:00`) : l("update:modelValue", g.value);
    }
    function p(_) {
      const g = _.target;
      l("update:modelValue", [...g.selectedOptions].map((m) => m.value));
    }
    const $ = S(() => Le(t.attribute)), N = S(() => t.attribute.data_type === "email" ? "email" : t.attribute.data_type === "url" ? "url" : t.attribute.data_type === "date" ? "date" : t.attribute.data_type === "time" ? "time" : t.attribute.data_type === "datetime" ? "datetime-local" : t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? "number" : "text"), w = S(() => t.attribute.data_type === "datetime" && typeof t.modelValue == "string" ? t.modelValue.slice(0, 16) : t.modelValue ?? "");
    return (_, g) => (n(), o("label", Rl, [
      a("span", xl, [
        K(d(e.attribute.label || e.attribute.attr), 1),
        r.value.required ? (n(), o("b", Ml, "*")) : A("", !0)
      ]),
      r.value.help || r.value.description ? (n(), o("span", Vl, d(r.value.help || r.value.description), 1)) : A("", !0),
      e.attribute.data_type === "select" ? (n(), o("select", {
        key: 1,
        class: "crm-input",
        value: e.modelValue ?? "",
        disabled: e.disabled,
        onChange: i
      }, [
        g[2] || (g[2] = a("option", { value: "" }, "Select…", -1)),
        (n(!0), o(D, null, W(r.value.choices || [], (m) => (n(), o("option", {
          key: m,
          value: m
        }, d(m), 9, Tl))), 128))
      ], 40, Al)) : e.attribute.data_type === "multi_select" ? (n(), o("select", {
        key: 2,
        class: "crm-input crm-multi",
        multiple: "",
        value: Array.isArray(e.modelValue) ? e.modelValue : [],
        disabled: e.disabled,
        onChange: p
      }, [
        (n(!0), o(D, null, W(r.value.choices || [], (m) => (n(), o("option", {
          key: m,
          value: m
        }, d(m), 9, Ll))), 128))
      ], 40, Nl)) : e.attribute.data_type === "boolean" ? (n(), o("label", El, [
        a("input", {
          type: "checkbox",
          checked: e.modelValue === !0,
          disabled: e.disabled,
          onChange: g[0] || (g[0] = (m) => l("update:modelValue", m.target.checked))
        }, null, 40, Ol),
        g[3] || (g[3] = a("span", null, null, -1)),
        a("em", null, d(e.modelValue === !0 ? "Yes" : "No"), 1)
      ])) : e.attribute.data_type === "relation" && $.value ? (n(), te(Gt, {
        key: 4,
        "crm-id": e.crmId,
        target: $.value,
        cardinality: r.value.cardinality === "many" ? "many" : "one",
        "model-value": e.modelValue,
        attributes: e.attributes,
        disabled: e.disabled,
        "onUpdate:modelValue": g[1] || (g[1] = (m) => l("update:modelValue", m))
      }, null, 8, ["crm-id", "target", "cardinality", "model-value", "attributes", "disabled"])) : e.attribute.data_type === "relation" ? (n(), o("span", Dl, "This relation has no typed target.")) : (n(), o("input", {
        key: 6,
        class: "crm-input",
        type: N.value,
        value: w.value,
        placeholder: "",
        required: r.value.required,
        min: r.value.min,
        max: r.value.max,
        minlength: r.value.min_length,
        maxlength: r.value.max_length,
        pattern: r.value.pattern,
        disabled: e.disabled,
        onInput: i
      }, null, 40, Fl))
    ]));
  }
}), Pl = { class: "crm-dialog-head" }, ql = {
  key: 0,
  class: "crm-inline-error",
  role: "alert"
}, Wl = { class: "crm-dialog-foot" }, Ul = ["disabled"], zl = ["disabled"], Qt = /* @__PURE__ */ ie({
  __name: "RecordEditor",
  props: {
    crmId: {},
    title: {},
    attributes: {},
    schema: {},
    record: {},
    saving: { type: Boolean }
  },
  emits: ["close", "save"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = wa({ ...t.record?.values || {} }), i = T(""), p = () => l("close"), $ = { content: { class: "crm-dialog-content" } }, N = S(() => t.attributes.filter((g) => Wt(g).form !== !1));
    function w(g, m) {
      m === void 0 || m === "" ? delete r[g] : r[g] = m;
    }
    function _() {
      const g = N.value.find((m) => m.config?.required && (r[m.attr] === void 0 || r[m.attr] === ""));
      if (g) {
        i.value = `${g.label || g.attr} is required.`;
        return;
      }
      i.value = "", l("save", { ...r });
    }
    return (g, m) => (n(), te(h(Qa), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: $,
      "aria-label": e.title,
      "onUpdate:visible": m[0] || (m[0] = (y) => {
        y || p();
      })
    }, {
      default: lt(() => [
        a("header", Pl, [
          a("div", null, [
            a("h2", null, d(e.title), 1),
            m[1] || (m[1] = a("p", null, "Fields follow this object’s CRM schema.", -1))
          ]),
          a("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: p
          }, [
            I(h(M), { icon: "tabler:x" })
          ])
        ]),
        a("form", {
          class: "crm-dialog-body crm-form-grid crm-record-form",
          onSubmit: He(_, ["prevent"])
        }, [
          (n(!0), o(D, null, W(N.value, (y) => (n(), te(Bl, {
            key: y.attr,
            class: J(`crm-field-span-${h(Ra)(y)}`),
            "crm-id": e.crmId,
            attribute: y,
            attributes: e.schema,
            "model-value": r[y.attr],
            "onUpdate:modelValue": (b) => w(y.attr, b)
          }, null, 8, ["class", "crm-id", "attribute", "attributes", "model-value", "onUpdate:modelValue"]))), 128))
        ], 32),
        i.value ? (n(), o("div", ql, d(i.value), 1)) : A("", !0),
        a("footer", Wl, [
          a("button", {
            type: "button",
            class: "crm-button",
            disabled: e.saving,
            onClick: p
          }, "Cancel", 8, Ul),
          a("button", {
            type: "button",
            class: "crm-button primary",
            disabled: e.saving,
            onClick: _
          }, [
            I(h(M), {
              icon: e.saving ? "tabler:loader-2" : "tabler:check",
              class: J({ spin: e.saving })
            }, null, 8, ["icon", "class"]),
            K(d(e.saving ? "Saving…" : "Save"), 1)
          ], 8, zl)
        ])
      ]),
      _: 1
    }, 8, ["aria-label"]));
  }
}), Kl = { class: "crm-page" }, Yl = { class: "crm-page-head" }, Hl = { class: "crm-page-title" }, Gl = { class: "crm-page-tools" }, Ql = {
  key: 0,
  class: "crm-search crm-command"
}, Jl = ["placeholder"], Zl = {
  key: 0,
  class: "crm-command-scoped",
  title: "Typed scope tokens are applied as filters"
}, Xl = ["aria-expanded", "aria-controls"], er = ["id"], tr = ["checked", "disabled", "onChange"], ar = {
  class: "crm-segment",
  "aria-label": "View layout"
}, nr = ["aria-pressed"], lr = ["aria-pressed"], rr = ["aria-pressed"], or = { class: "crm-page-primary" }, sr = ["title"], ir = {
  key: 0,
  class: "crm-viewsbar",
  role: "tablist",
  "aria-label": "Saved views"
}, cr = ["aria-selected"], ur = ["aria-selected", "onClick"], dr = { class: "crm-vtab-save" }, vr = ["disabled"], mr = {
  key: 1,
  class: "crm-state"
}, fr = {
  key: 2,
  class: "crm-state error",
  role: "alert"
}, br = { class: "crm-table-wrap" }, yr = { class: "crm-table" }, pr = ["onClick"], hr = ["onClick"], gr = { class: "crm-avatar" }, kr = {
  key: 1,
  class: "crm-cell"
}, $r = ["aria-label", "onClick"], _r = {
  key: 0,
  class: "crm-empty"
}, wr = { class: "crm-empty-icon" }, Cr = {
  key: 0,
  class: "crm-gridfoot"
}, jr = { class: "crm-mono" }, Sr = ["disabled"], Ir = {
  key: 1,
  class: "crm-foot-meta"
}, Rr = { class: "crm-mono" }, xr = {
  key: 4,
  class: "crm-board"
}, Mr = ["onDrop"], Vr = { class: "crm-board-cards" }, Ar = ["draggable", "onDragstart", "onClick"], Tr = { class: "crm-avatar" }, Nr = { key: 0 }, Lr = { key: 0 }, Er = ["onClick"], Or = {
  key: 5,
  class: "crm-feed"
}, Dr = { class: "crm-activity-icon" }, Fr = ["onClick"], Br = ["datetime"], Pr = {
  key: 0,
  class: "crm-empty"
}, qr = { class: "crm-empty-icon" }, xe = 50, Je = 30, Wr = /* @__PURE__ */ ie({
  __name: "RecordsView",
  props: {
    crmId: {},
    object: {},
    objects: {},
    attributes: {},
    pipelines: {},
    views: {},
    canWrite: { type: Boolean, default: !0 },
    revision: { default: 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: s }) {
    const t = ["updated_at", "created_at", "record_id"], l = {
      updated_at: "Updated",
      created_at: "Created",
      record_id: "Record ID"
    }, r = e, i = s, p = T([]), $ = T({}), N = T([]), w = T({}), _ = T("table"), g = T(""), m = T(""), y = T([]), b = T(!0), u = T(!1), k = T(""), O = T(!1), E = T(!1), F = T(!1), H = Et(), Z = T(!1), ne = T(""), Y = T(""), X = T([]), z = T({ attr: "", dir: "asc" }), V = T([]), x = T(0), C = T(0), L = T(0);
    let q = {};
    const j = S(() => Ve(r.attributes, r.object.type)), P = S(() => it(j.value)), ve = S(() => xa(j.value)), Ce = S(() => [...r.views.filter((v) => v.object_type === r.object.type), ...X.value]), re = S(() => [...Mn(V.value, j.value), ...y.value]), ee = S(() => Ma(r.pipelines, r.object)), je = S(() => Object.fromEntries(j.value.map((v) => [v.attr, v]))), Se = S(() => new Set(j.value.map((v) => v.attr))), Be = S(() => r.views.find((v) => v.object_type === r.object.type && (v.layout === "table" || !v.layout) && Array.isArray(v.spec?.columns) && (v.spec?.columns?.length || 0) > 0)), U = S(() => {
      const v = Be.value?.spec?.columns?.filter((c) => Se.value.has(c));
      return v && v.length ? v : Va(j.value);
    }), R = T(null), Q = S(() => {
      const v = R.value ? R.value.filter((c) => Se.value.has(c)) : [];
      return v.length ? v : U.value;
    }), be = S(() => Object.fromEntries(p.value.map((v) => [v.record_id, v]))), Ie = S(() => re.value.length > 0 || m.value.trim() !== ""), Re = S(() => p.value.length), mt = S(() => Re.value < x.value), aa = S(() => Object.values(w.value).reduce((v, c) => v + c.total, 0)), ft = S(() => {
      const v = (c) => c === 1 ? pe(r.object).toLowerCase() : r.object.label.toLowerCase();
      return _.value === "board" ? `${aa.value} in ${ee.value?.label || "pipeline"}` : Ie.value ? `${x.value} of ${C.value} ${v(x.value)}` : `${C.value} ${v(C.value)}`;
    }), na = S(() => `${Re.value ? 1 : 0}–${Re.value} of ${x.value}`), bt = S(() => {
      const v = z.value.attr;
      return v ? je.value[v]?.label || l[v] || v : "";
    }), yt = S(() => Ce.value.length > 0 || Z.value);
    function pt() {
      const c = (q[r.crmId] || {})[r.object.type];
      return c && typeof c == "object" ? c : {};
    }
    async function Ge(v) {
      const c = { ...q[r.crmId] || {} };
      c[r.object.type] = { ...pt(), ...v }, q = { ...q, [r.crmId]: c }, await Oa(q);
    }
    async function ht(v) {
      try {
        await Ge(v);
      } catch (c) {
        ae.toast({ severity: "error", summary: "Could not save view preferences", detail: oe(c, "Profile write failed.") });
      }
    }
    function la(v) {
      if (v === P.value?.attr) return;
      const c = R.value ? [...R.value] : [...Q.value], f = c.indexOf(v);
      f >= 0 ? c.splice(f, 1) : c.push(v), R.value = c, ht({ columns: c });
    }
    function ra(v) {
      v.currentTarget.contains(v.relatedTarget) || (F.value = !1);
    }
    function gt(v) {
      if (!v) return "";
      for (const c of ve.value) {
        const f = v.values[c.attr];
        if (!(f == null || f === "")) {
          if (c.data_type === "relation") {
            const B = ot(f, $.value, c.config?.target);
            if (B.length) return B.map((G) => G.label).join(", ");
          }
          return st(f, c);
        }
      }
      return "";
    }
    function ge(v, c = "") {
      return v ? Ne(v, j.value) : c;
    }
    async function Pe(v, c) {
      Ke(v, r.object.type, c, r.attributes);
      const f = j.value.filter((G) => G.data_type === "relation"), B = /* @__PURE__ */ new Set();
      for (const G of v) for (const de of f) for (const ce of Ea(G.values[de.attr])) c[ce] || B.add(ce);
      B.size && Ke(await Me(r.crmId, [...B]), "", c, r.attributes);
    }
    async function ue(v = {}) {
      const c = v.background ? Math.max(xe, p.value.length) : xe;
      v.background || (b.value = !0, k.value = "", L.value = 0);
      try {
        const [f, B, G] = await Promise.all([
          St(r.crmId, r.object.type, { filters: re.value, sort: z.value.attr ? z.value : void 0, search: m.value, limit: c, offset: 0 }),
          Ft(r.crmId, r.object.type),
          tt(r.crmId, void 0, 100)
        ]);
        p.value = f.rows, x.value = f.total, C.value = B, N.value = G, L.value = Math.max(0, f.rows.length - xe), k.value = "";
        const de = {};
        await Pe(f.rows, de), $.value = de, _.value === "board" && await kt();
      } catch (f) {
        v.background || (k.value = oe(f, `${r.object.label} could not load.`));
      } finally {
        v.background || (b.value = !1);
      }
    }
    async function oa() {
      if (!(u.value || !mt.value)) {
        u.value = !0;
        try {
          L.value += xe;
          const v = await St(r.crmId, r.object.type, { filters: re.value, sort: z.value.attr ? z.value : void 0, search: m.value, limit: xe, offset: L.value });
          p.value = [...p.value, ...v.rows], x.value = v.total;
          const c = { ...$.value };
          await Pe(v.rows, c), $.value = c;
        } catch (v) {
          ae.toast({ severity: "error", summary: "Could not load more", detail: oe(v, "CRM query failed.") });
        } finally {
          u.value = !1;
        }
      }
    }
    async function kt() {
      if (!ee.value) {
        w.value = {};
        return;
      }
      const v = await It(r.crmId, ee.value.collection_id, { limit: Je, offset: 0 }), c = Object.values(v).flatMap((ce) => ce.records.map((ke) => ke.record_id)), f = c.length ? await Me(r.crmId, c) : [], B = Object.fromEntries(f.map((ce) => [ce.record_id, ce])), G = {};
      for (const ce of jt(ee.value)) {
        const ke = v[ce.stage_id] || { records: [], total: 0 };
        G[ce.stage_id] = { rows: ke.records.map((ye) => B[ye.record_id]).filter(Boolean), total: ke.total };
      }
      const de = { ...$.value };
      await Pe(f, de), w.value = G, $.value = de;
    }
    async function sa(v) {
      const c = w.value[v.stage_id];
      if (!ee.value || !c || c.rows.length >= c.total) return;
      const f = await It(r.crmId, ee.value.collection_id, { limit: Je, offset: c.rows.length }), B = (f[v.stage_id]?.records || []).map((ye) => ye.record_id), G = B.length ? await Me(r.crmId, B) : [], de = Object.fromEntries(G.map((ye) => [ye.record_id, ye])), ce = B.map((ye) => de[ye]).filter(Boolean), ke = { ...$.value };
      await Pe(ce, ke), w.value = { ...w.value, [v.stage_id]: { rows: [...c.rows, ...ce], total: f[v.stage_id]?.total || c.total } }, $.value = ke;
    }
    function ia(v) {
      z.value = { attr: v, dir: z.value.attr === v && z.value.dir === "asc" ? "desc" : "asc" }, ht({ sort: z.value }), ue();
    }
    async function ca(v) {
      E.value = !0;
      const c = Ta(r.object.type);
      try {
        await ze(r.crmId, Cn(c, r.object.type, j.value, v)), ae.toast({ severity: "success", summary: `${pe(r.object)} created`, detail: Ne({ record_id: c, values: v }, j.value) }), O.value = !1, await ue(), i("navigate", _e(r.object.type, c));
      } catch (f) {
        ae.toast({ severity: "error", summary: "Could not create record", detail: oe(f, "CRM write failed.") });
      } finally {
        E.value = !1;
      }
    }
    async function ua(v, c) {
      if (!ee.value) return;
      const f = Object.entries(w.value).find(([, B]) => B.rows.some((G) => G.record_id === v.record_id))?.[0];
      if (f !== c.stage_id)
        try {
          await ze(r.crmId, [{ type: we.membershipSet, body: { collection_id: ee.value.collection_id, record_id: v.record_id, stage_id: c.stage_id, position: (w.value[c.stage_id]?.total || 0) + 1, ...f ? { from_stage_id: f } : {} } }]), ae.toast({ severity: "success", summary: "Stage updated", detail: ge(v) }), await ue();
        } catch (B) {
          ae.toast({ severity: "error", summary: "Could not move record", detail: oe(B, "CRM write failed.") });
        }
    }
    function da(v) {
      return String(v.payload?.title || v.activity_type || "Activity");
    }
    function va(v) {
      Y.value = v.view_id, g.value = "", y.value = [], m.value = "", V.value = v.layout === "board" ? [] : Vn(v.spec?.filters, j.value);
      const c = Array.isArray(v.spec?.columns) ? v.spec.columns.filter((f) => Se.value.has(f)) : [];
      c.length && (R.value = c.slice(), Ge({ columns: c })), v.spec?.sort?.attr && (z.value = { attr: v.spec.sort.attr, dir: v.spec.sort.dir === "desc" ? "desc" : "asc" }), v.layout === "board" && ee.value ? _.value = "board" : v.layout === "timeline" ? _.value = "timeline" : _.value = "table", ue();
    }
    function ma() {
      Y.value = "", V.value = [], g.value = "", y.value = [], m.value = "", ue();
    }
    function $t() {
      const v = ne.value.trim();
      v && (fa(v), ne.value = "", Z.value = !1);
    }
    async function fa(v) {
      const c = `private:${r.object.type}:${Na(v) || "view"}`, f = _.value === "board" ? { columns: Q.value, sort: z.value } : { filters: re.value, columns: Q.value, sort: z.value }, B = { view_id: c, object_type: r.object.type, name: v, layout: _.value, spec: f };
      _.value === "board" && ee.value && (B.collection_id = ee.value.collection_id);
      try {
        const G = [...X.value.filter((de) => de.view_id !== c), B];
        X.value = G, await Ge({ views: G }), ae.toast({ severity: "success", summary: "View saved", detail: v });
      } catch (G) {
        ae.toast({ severity: "error", summary: "Could not save view", detail: oe(G, "CRM write failed.") });
      }
    }
    async function _t() {
      try {
        q = await La();
      } catch (f) {
        q = {}, ae.toast({ severity: "error", summary: "Could not load view preferences", detail: oe(f, "Profile read failed.") });
      }
      const v = pt();
      X.value = Array.isArray(v.views) ? v.views.filter((f) => f && f.object_type === r.object.type && f.view_id.startsWith(`private:${r.object.type}:`)) : [], Array.isArray(v.columns) && v.columns.length && (R.value = v.columns.slice());
      const c = Be.value?.spec?.sort;
      v.sort?.attr ? z.value = { attr: v.sort.attr, dir: v.sort.dir === "desc" ? "desc" : "asc" } : c?.attr && (Se.value.has(c.attr) || t.includes(c.attr)) ? z.value = { attr: c.attr, dir: c.dir === "desc" ? "desc" : "asc" } : z.value = { attr: P.value?.attr || "", dir: "asc" };
    }
    function ba() {
      const { filters: v, text: c } = Tn(g.value, j.value);
      y.value = v, m.value = c;
    }
    function ya() {
      ba(), ue();
    }
    me(() => _.value, (v) => {
      v === "board" && kt();
    }), me(() => r.object.type, async () => {
      _.value = "table", g.value = "", m.value = "", y.value = [], F.value = !1, V.value = [], R.value = null, Y.value = "", await _t(), await ue();
    }), me(() => JSON.stringify(re.value), () => ue()), me(() => r.revision, () => {
      ue({ background: !0 });
    });
    let Ae;
    return me(g, () => {
      Ae && clearTimeout(Ae), Ae = setTimeout(ya, 250);
    }), Ot(() => {
      Ae && clearTimeout(Ae);
    }), De(async () => {
      await _t(), await ue();
    }), (v, c) => (n(), o("section", Kl, [
      a("header", Yl, [
        a("div", Hl, [
          c[17] || (c[17] = a("span", { class: "crm-eyebrow" }, "Records", -1)),
          a("h1", null, d(e.object.label), 1)
        ]),
        a("div", Gl, [
          _.value !== "board" ? (n(), o("label", Ql, [
            I(h(M), { icon: "tabler:search" }),
            Ue(a("input", {
              "onUpdate:modelValue": c[0] || (c[0] = (f) => g.value = f),
              type: "search",
              placeholder: `Search ${e.object.label.toLowerCase()} · attr:value…`,
              "aria-label": "Search and scope"
            }, null, 8, Jl), [
              [et, g.value]
            ]),
            y.value.length ? (n(), o("kbd", Zl, d(y.value.length) + " scoped", 1)) : A("", !0)
          ])) : A("", !0),
          _.value !== "board" ? (n(), te(fl, {
            key: 1,
            modelValue: V.value,
            "onUpdate:modelValue": c[1] || (c[1] = (f) => V.value = f),
            "crm-id": e.crmId,
            fields: j.value
          }, null, 8, ["modelValue", "crm-id", "fields"])) : A("", !0),
          yt.value ? A("", !0) : (n(), o("button", {
            key: 2,
            type: "button",
            class: "crm-icon-button",
            title: "Save view",
            "aria-label": "Save view",
            onClick: c[2] || (c[2] = (f) => Z.value = !0)
          }, [
            I(h(M), { icon: "tabler:bookmark-plus" })
          ])),
          _.value === "table" ? (n(), o("div", {
            key: 3,
            class: "crm-colpicker",
            onFocusout: ra
          }, [
            a("button", {
              class: J(["crm-icon-button", { active: F.value }]),
              title: "Columns",
              "aria-label": "Columns",
              "aria-expanded": F.value,
              "aria-controls": h(H),
              onClick: c[3] || (c[3] = (f) => F.value = !F.value)
            }, [
              I(h(M), { icon: "tabler:columns-3" })
            ], 10, Xl),
            F.value ? (n(), o("div", {
              key: 0,
              id: h(H),
              class: "crm-colmenu",
              role: "group",
              "aria-label": "Visible columns"
            }, [
              c[18] || (c[18] = a("span", { class: "crm-colmenu-label" }, "Columns", -1)),
              (n(!0), o(D, null, W(j.value, (f) => (n(), o("label", {
                key: f.attr,
                class: "crm-colopt"
              }, [
                a("input", {
                  type: "checkbox",
                  checked: Q.value.includes(f.attr),
                  disabled: f.attr === P.value?.attr,
                  onChange: (B) => la(f.attr)
                }, null, 40, tr),
                a("span", null, d(f.label || f.attr), 1)
              ]))), 128))
            ], 8, er)) : A("", !0)
          ], 32)) : A("", !0),
          a("div", ar, [
            a("button", {
              class: J({ active: _.value === "table" }),
              "aria-label": "Table view",
              "aria-pressed": _.value === "table",
              onClick: c[4] || (c[4] = (f) => _.value = "table")
            }, [
              I(h(M), { icon: "tabler:table" })
            ], 10, nr),
            ee.value ? (n(), o("button", {
              key: 0,
              class: J({ active: _.value === "board" }),
              "aria-label": "Board view",
              "aria-pressed": _.value === "board",
              onClick: c[5] || (c[5] = (f) => _.value = "board")
            }, [
              I(h(M), { icon: "tabler:layout-kanban" })
            ], 10, lr)) : A("", !0),
            a("button", {
              class: J({ active: _.value === "timeline" }),
              "aria-label": "Timeline view",
              "aria-pressed": _.value === "timeline",
              onClick: c[6] || (c[6] = (f) => _.value = "timeline")
            }, [
              I(h(M), { icon: "tabler:timeline-event" })
            ], 10, rr)
          ])
        ]),
        a("div", or, [
          a("span", {
            class: "crm-count",
            title: ft.value
          }, d(ft.value), 9, sr),
          e.canWrite ? (n(), o("button", {
            key: 0,
            class: "crm-button primary",
            onClick: c[7] || (c[7] = (f) => O.value = !0)
          }, [
            I(h(M), { icon: "tabler:plus" }),
            K("New " + d(h(pe)(e.object)), 1)
          ])) : A("", !0)
        ])
      ]),
      yt.value ? (n(), o("div", ir, [
        a("button", {
          class: J(["crm-vtab", { active: !Y.value }]),
          role: "tab",
          "aria-selected": !Y.value,
          onClick: ma
        }, "All " + d(e.object.label.toLowerCase()), 11, cr),
        (n(!0), o(D, null, W(Ce.value, (f) => (n(), o("button", {
          key: f.view_id,
          class: J(["crm-vtab", { active: Y.value === f.view_id }]),
          role: "tab",
          "aria-selected": Y.value === f.view_id,
          onClick: (B) => va(f)
        }, d(f.name), 11, ur))), 128)),
        a("div", dr, [
          Z.value ? (n(), o(D, { key: 1 }, [
            Ue(a("input", {
              "onUpdate:modelValue": c[9] || (c[9] = (f) => ne.value = f),
              class: "crm-input",
              placeholder: "Name this view",
              "aria-label": "View name",
              onKeyup: [
                Xe($t, ["enter"]),
                c[10] || (c[10] = Xe((f) => Z.value = !1, ["esc"]))
              ]
            }, null, 544), [
              [et, ne.value]
            ]),
            a("button", {
              class: "crm-button primary small",
              disabled: !ne.value.trim(),
              onClick: $t
            }, [
              I(h(M), { icon: "tabler:device-floppy" }),
              c[20] || (c[20] = K("Save", -1))
            ], 8, vr),
            a("button", {
              class: "crm-button small",
              onClick: c[11] || (c[11] = (f) => Z.value = !1)
            }, "Cancel")
          ], 64)) : (n(), o("button", {
            key: 0,
            class: "crm-vtab add",
            onClick: c[8] || (c[8] = (f) => Z.value = !0)
          }, [
            I(h(M), { icon: "tabler:plus" }),
            c[19] || (c[19] = K("Save view", -1))
          ]))
        ])
      ])) : A("", !0),
      b.value ? (n(), o("div", mr, [
        I(h(M), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        K(" Loading " + d(e.object.label.toLowerCase()) + "…", 1)
      ])) : k.value ? (n(), o("div", fr, [
        I(h(M), { icon: "tabler:alert-circle" }),
        a("div", null, [
          a("strong", null, d(e.object.label) + " could not load", 1),
          a("span", null, d(k.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: c[12] || (c[12] = (f) => ue())
        }, "Try again")
      ])) : _.value === "table" ? (n(), o(D, { key: 3 }, [
        a("div", br, [
          a("table", yr, [
            a("thead", null, [
              a("tr", null, [
                (n(!0), o(D, null, W(Q.value, (f) => (n(), o("th", { key: f }, [
                  a("button", {
                    onClick: (B) => ia(f)
                  }, [
                    K(d(je.value[f]?.label || f), 1),
                    z.value.attr === f ? (n(), te(h(M), {
                      key: 0,
                      icon: z.value.dir === "asc" ? "tabler:chevron-up" : "tabler:chevron-down"
                    }, null, 8, ["icon"])) : A("", !0)
                  ], 8, pr)
                ]))), 128)),
                c[21] || (c[21] = a("th", { "aria-label": "Open" }, null, -1))
              ])
            ]),
            a("tbody", null, [
              (n(!0), o(D, null, W(p.value, (f) => (n(), o("tr", {
                key: f.record_id
              }, [
                (n(!0), o(D, null, W(Q.value, (B) => (n(), o("td", { key: B }, [
                  B === P.value?.attr ? (n(), o("button", {
                    key: 0,
                    type: "button",
                    class: "crm-name-cell crm-row-link",
                    onClick: (G) => i("navigate", h(_e)(e.object.type, f.record_id))
                  }, [
                    a("span", gr, d(h(Ee)(ge(f))), 1),
                    a("strong", null, d(ge(f)), 1)
                  ], 8, hr)) : (n(), o("span", kr, [
                    I(Oe, {
                      value: f.values[B],
                      attribute: je.value[B],
                      names: $.value,
                      compact: "",
                      onNavigate: c[13] || (c[13] = (G) => i("navigate", G))
                    }, null, 8, ["value", "attribute", "names"])
                  ]))
                ]))), 128)),
                a("td", null, [
                  a("button", {
                    type: "button",
                    class: "crm-row-open",
                    "aria-label": `Open ${ge(f)}`,
                    onClick: (B) => i("navigate", h(_e)(e.object.type, f.record_id))
                  }, [
                    I(h(M), {
                      icon: "tabler:chevron-right",
                      class: "crm-row-arrow"
                    })
                  ], 8, $r)
                ])
              ]))), 128))
            ])
          ]),
          p.value.length ? A("", !0) : (n(), o("div", _r, [
            a("span", wr, [
              I(h(M), { icon: "tabler:address-book-off" })
            ]),
            a("h2", null, d(Ie.value ? "No matching records" : `No ${e.object.label.toLowerCase()} yet`), 1),
            a("p", null, d(Ie.value ? "Try a different search or clear the filters." : `Create the first ${h(pe)(e.object).toLowerCase()} to get started.`), 1),
            !Ie.value && e.canWrite ? (n(), o("button", {
              key: 0,
              class: "crm-button primary",
              onClick: c[14] || (c[14] = (f) => O.value = !0)
            }, [
              I(h(M), { icon: "tabler:plus" }),
              K("New " + d(h(pe)(e.object)), 1)
            ])) : A("", !0)
          ]))
        ]),
        p.value.length ? (n(), o("footer", Cr, [
          a("span", jr, d(na.value), 1),
          mt.value ? (n(), o("button", {
            key: 0,
            class: "crm-button",
            disabled: u.value,
            onClick: oa
          }, [
            u.value ? (n(), te(h(M), {
              key: 0,
              icon: "tabler:loader-2",
              class: "spin"
            })) : A("", !0),
            K("Load " + d(Math.min(xe, x.value - Re.value)) + " more", 1)
          ], 8, Sr)) : A("", !0),
          c[23] || (c[23] = a("span", { class: "crm-grow" }, null, -1)),
          bt.value ? (n(), o("span", Ir, [
            c[22] || (c[22] = K("sorted by ", -1)),
            a("span", Rr, d(bt.value) + " " + d(z.value.dir), 1)
          ])) : A("", !0)
        ])) : A("", !0)
      ], 64)) : _.value === "board" && ee.value ? (n(), o("div", xr, [
        (n(!0), o(D, null, W(h(jt)(ee.value), (f) => (n(), o("section", {
          key: f.stage_id,
          class: "crm-board-column",
          onDragover: c[15] || (c[15] = He(() => {
          }, ["prevent"])),
          onDrop: (B) => e.canWrite && B.dataTransfer?.getData("text/plain") && be.value[B.dataTransfer.getData("text/plain")] && ua(be.value[B.dataTransfer.getData("text/plain")], f)
        }, [
          a("header", null, [
            a("span", null, d(f.label), 1),
            a("b", null, d(w.value[f.stage_id]?.total ?? 0), 1)
          ]),
          a("div", Vr, [
            (n(!0), o(D, null, W(w.value[f.stage_id]?.rows || [], (B) => (n(), o("button", {
              key: B.record_id,
              class: "crm-board-card",
              draggable: e.canWrite,
              onDragstart: (G) => e.canWrite && G.dataTransfer?.setData("text/plain", B.record_id),
              onClick: (G) => i("navigate", h(_e)(e.object.type, B.record_id))
            }, [
              a("span", Tr, d(h(Ee)(ge(B))), 1),
              a("span", null, [
                a("strong", null, d(ge(B)), 1),
                gt(B) ? (n(), o("small", Nr, d(gt(B)), 1)) : A("", !0)
              ])
            ], 40, Ar))), 128)),
            (w.value[f.stage_id]?.rows || []).length ? (w.value[f.stage_id]?.total ?? 0) > (w.value[f.stage_id]?.rows.length ?? 0) ? (n(), o("button", {
              key: 1,
              class: "crm-button ghost small crm-lane-more",
              onClick: (B) => sa(f)
            }, "Load " + d(Math.min(Je, (w.value[f.stage_id]?.total ?? 0) - (w.value[f.stage_id]?.rows.length ?? 0))) + " more", 9, Er)) : A("", !0) : (n(), o("p", Lr, "No records in " + d(f.label), 1))
          ])
        ], 40, Mr))), 128))
      ])) : (n(), o("div", Or, [
        (n(!0), o(D, null, W(N.value, (f) => (n(), o("article", {
          key: f.activity_id,
          class: "crm-feed-item"
        }, [
          a("span", Dr, [
            I(h(M), {
              icon: f.activity_type === "call" ? "tabler:phone" : f.activity_type === "email" ? "tabler:mail" : f.activity_type === "meeting" ? "tabler:calendar" : "tabler:note"
            }, null, 8, ["icon"])
          ]),
          a("div", null, [
            a("strong", null, d(da(f)), 1),
            a("p", null, [
              f.record_id && be.value[f.record_id] ? (n(), o("button", {
                key: 0,
                onClick: (B) => i("navigate", h(_e)(e.object.type, f.record_id))
              }, d(ge(be.value[f.record_id], f.record_id)), 9, Fr)) : A("", !0),
              a("span", null, d(f.activity_type), 1)
            ])
          ]),
          a("time", {
            datetime: f.occurred_at
          }, d(h(Aa)(f.occurred_at)), 9, Br)
        ]))), 128)),
        N.value.length ? A("", !0) : (n(), o("div", Pr, [
          a("span", qr, [
            I(h(M), { icon: "tabler:timeline-event" })
          ]),
          c[24] || (c[24] = a("h2", null, "No activity yet", -1)),
          c[25] || (c[25] = a("p", null, "Calls, emails, meetings, and notes will appear here.", -1))
        ]))
      ])),
      O.value ? (n(), te(Qt, {
        key: 6,
        "crm-id": e.crmId,
        title: `New ${h(pe)(e.object)}`,
        attributes: j.value,
        schema: e.attributes,
        saving: E.value,
        onClose: c[16] || (c[16] = (f) => O.value = !1),
        onSave: ca
      }, null, 8, ["crm-id", "title", "attributes", "schema", "saving"])) : A("", !0)
    ]));
  }
}), Ur = 8e3, Tt = /* @__PURE__ */ new Map();
function zr(e) {
  if (customElements.get(e)) return Promise.resolve();
  const s = Tt.get(e);
  if (s) return s;
  const t = Promise.resolve().then(() => ja(e, { timeoutMs: Ur })).then(() => {
  }).catch((l) => {
    console.warn(`CRM record panel <${e}> is unavailable.`, l);
  });
  return Tt.set(e, t), t;
}
const Kr = {
  meeting: "Meeting",
  call: "Call",
  email: "Email",
  note: "Note",
  task: "Task"
}, Yr = {
  meeting: "tabler:calendar-event",
  call: "tabler:phone",
  email: "tabler:mail",
  note: "tabler:note",
  task: "tabler:checkbox"
}, Hr = {
  in: "Inbound",
  inbound: "Inbound",
  out: "Outbound",
  outbound: "Outbound"
}, Gr = {
  scheduled: "Scheduled",
  completed: "Completed",
  rescheduled: "Rescheduled",
  no_show: "No show",
  canceled: "Canceled",
  cancelled: "Canceled"
}, Qr = "meeting";
function le(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Fe(e) {
  return le(e).toLowerCase();
}
function dt(e) {
  return Kr[Fe(e)] || se(le(e)) || "Activity";
}
function Jr(e) {
  return Yr[Fe(e)] || "tabler:point";
}
function Zr(e) {
  const s = Fe(e);
  return s ? Hr[s] || se(s) : "";
}
function Xr(e) {
  const s = Fe(e);
  return s ? Gr[s] || se(s) : "";
}
function eo(e) {
  const s = typeof e == "number" ? e : Number.parseFloat(le(e));
  if (!Number.isFinite(s) || s <= 0) return "";
  const t = Math.round(s / 60);
  if (t < 1) return "Under a minute";
  if (t < 60) return `${t} min`;
  const l = Math.floor(t / 60), r = t % 60;
  return r === 0 ? `${l} hr` : `${l} hr ${r} min`;
}
function to(e) {
  return le(e.payload?.title) || dt(e.activity_type);
}
function ao(e) {
  const t = (le(e).split("@")[0] ?? "").split(/[._+-]+/).filter((l) => l !== "");
  return t.length ? t.map((l) => l.charAt(0).toUpperCase() + l.slice(1)).join(" ") : le(e);
}
function no(e, s = "") {
  const t = e.payload?.attendee_emails, l = Array.isArray(t) ? t : [], r = le(s).toLowerCase(), i = /* @__PURE__ */ new Set(), p = [];
  for (const $ of l) {
    const N = le(typeof $ == "string" ? $ : $?.email), w = N.toLowerCase();
    !N || w === r || i.has(w) || (i.add(w), p.push({ name: ao(N), email: N }));
  }
  return p;
}
function Jt(e) {
  const s = e, t = le(s.external_id);
  if (!t) return "";
  const l = le(s.source);
  return l && t.startsWith(`${l}:`) ? t.slice(l.length + 1) : t;
}
function vt(e) {
  return Fe(e.activity_type) === Qr;
}
function lo(e) {
  const s = [];
  for (const t of e) {
    if (!vt(t)) continue;
    const l = Jt(t);
    l && !s.includes(l) && s.push(l);
  }
  return s;
}
function ro(e, s) {
  const t = Math.max(1, Math.floor(s)), l = [];
  for (let r = 0; r < e.length; r += t) l.push(e.slice(r, r + t));
  return l;
}
function oo(e) {
  const s = {};
  if (!Array.isArray(e)) return s;
  for (const t of e) {
    const l = t ?? {}, r = le(l.meeting_id);
    if (!r) continue;
    const i = Array.isArray(l.refs) ? l.refs : [];
    for (const p of i) {
      const $ = le(p?.external_id);
      $ && (s[$] = r);
    }
  }
  return s;
}
function so(e) {
  const s = le(e);
  return s ? `/meetings/${encodeURIComponent(s)}` : "";
}
function io(e, s) {
  if (!vt(e)) return "";
  const t = Jt(e);
  return t ? so(s[t] || "") : "";
}
function co(e) {
  const s = e, t = [{ key: "type", label: dt(e.activity_type) }], l = eo(s.duration_sec);
  l && t.push({ key: "duration", label: l, icon: "tabler:clock" });
  const r = Zr(s.direction);
  r && t.push({ key: "direction", label: r, icon: "tabler:arrows-left-right" });
  const i = Xr(s.outcome);
  return i && t.push({ key: "outcome", label: i, icon: "tabler:flag" }), s.has_transcript === !0 && t.push({ key: "transcript", label: "Transcript", icon: "tabler:file-text" }), e.due_at && e.done !== !0 && t.push({ key: "due", label: "Open", icon: "tabler:hourglass" }), t;
}
function uo(e) {
  const s = le(e.source);
  return s ? se(s.toLowerCase()) : "";
}
const vo = ["title", "attendee_emails"];
function mo(e) {
  const s = e.payload;
  if (!Rt(s)) return [];
  const t = {};
  for (const [l, r] of Object.entries(s))
    vo.includes(l) || r == null || r === "" || Array.isArray(r) && r.length === 0 || Rt(r) && Object.keys(r).length === 0 || (t[l] = r);
  return Object.keys(t).length ? qt(t).filter((l) => l.text !== "" && l.text !== "—") : [];
}
function Zt(e, s) {
  const t = le(e.record_id);
  return t && t !== le(s) ? t : "";
}
function fo(e) {
  for (const s of e) {
    const t = le(s.occurred_at);
    if (t) return t;
  }
  return "";
}
function Ze(e, s, t) {
  if (!t.id || !t.type) return;
  const l = `${t.direction}|${t.attr}|${t.id}`;
  s.has(l) || (s.add(l), e.push(t));
}
function Xt(e, s = []) {
  if (!e) return [];
  const t = [], l = /* @__PURE__ */ new Set();
  for (const r of e.associations?.outgoing || [])
    Ze(t, l, { id: r.target.id, type: r.target.type, attr: r.attr, direction: "outgoing" });
  for (const r of s)
    if (r.data_type === "relation")
      for (const i of rt(e.values[r.attr]))
        i.kind === "record" && Ze(t, l, { id: i.id, type: i.type, attr: r.attr, direction: "outgoing" });
  for (const r of e.associations?.incoming || [])
    Ze(t, l, { id: r.source.id, type: r.source.type, attr: r.attr, direction: "incoming" });
  return t;
}
function bo(e, s, t) {
  const l = e.direction === "outgoing" ? t : e.type;
  return Ve(s, l).find((i) => i.attr === e.attr)?.label?.trim() || se(e.attr);
}
function ea(e, s) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const p = t.get(i.type);
    p ? p.push(i) : t.set(i.type, [i]);
  }
  const l = s.map((i) => i.type).filter((i) => t.has(i)), r = [...t.keys()].filter((i) => !l.includes(i));
  return [...l, ...r].map((i) => ({
    type: i,
    label: s.find((p) => p.type === i)?.label || se(i),
    rows: t.get(i) || []
  }));
}
const ta = 5;
function yo(e, s, t = ta) {
  const l = [];
  for (const r of ea(e, s))
    for (const i of r.rows.slice(0, t)) l.includes(i.id) || l.push(i.id);
  return l;
}
const po = {
  key: 0,
  class: "crm-card crm-fields-card"
}, ho = { class: "crm-fields-kind" }, go = { class: "crm-fields" }, ko = {
  key: 1,
  class: "crm-card crm-more-card"
}, $o = { class: "crm-more-summary" }, _o = { class: "crm-fields" }, wo = /* @__PURE__ */ ie({
  __name: "RecordFields",
  props: {
    record: {},
    fields: {},
    names: {},
    stated: { default: () => [] }
  },
  emits: ["navigate"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = S(() => Da(t.fields)), i = S(() => Fa(r.value.reading, t.record.values, t.stated)), p = S(() => Ba(r.value.reading, r.value.system, t.record.values));
    function $(N) {
      return Pt(t.record.values[N.attr], N);
    }
    return (N, w) => (n(), o(D, null, [
      i.value.length ? (n(), o("section", po, [
        (n(!0), o(D, null, W(i.value, (_) => (n(), o("div", {
          key: _.key,
          class: "crm-fields-group"
        }, [
          a("p", ho, d(_.label), 1),
          a("dl", go, [
            (n(!0), o(D, null, W(_.fields, (g) => (n(), o("div", {
              key: g.attr,
              class: J({ stacked: $(g) })
            }, [
              a("dt", null, d(g.label || g.attr), 1),
              a("dd", null, [
                I(Oe, {
                  value: e.record.values[g.attr],
                  attribute: g,
                  names: e.names,
                  onNavigate: w[0] || (w[0] = (m) => l("navigate", m))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ]))), 128))
      ])) : A("", !0),
      p.value.length ? (n(), o("section", ko, [
        a("details", null, [
          a("summary", $o, [
            I(h(M), {
              icon: "tabler:chevron-right",
              class: "crm-more-caret",
              "aria-hidden": "true"
            }),
            w[2] || (w[2] = a("span", null, "More fields", -1)),
            a("small", null, d(p.value.length), 1)
          ]),
          a("dl", _o, [
            (n(!0), o(D, null, W(p.value, (_) => (n(), o("div", {
              key: _.attr,
              class: J({ stacked: $(_) })
            }, [
              a("dt", null, d(_.label || _.attr), 1),
              a("dd", null, [
                I(Oe, {
                  value: e.record.values[_.attr],
                  attribute: _,
                  names: e.names,
                  onNavigate: w[1] || (w[1] = (g) => l("navigate", g))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ])
      ])) : A("", !0)
    ], 64));
  }
}), Co = { class: "crm-card crm-timeline-card" }, jo = { class: "crm-card-head" }, So = { key: 0 }, Io = {
  key: 0,
  class: "crm-inline-error",
  role: "status",
  "data-test": "link-error"
}, Ro = {
  key: 1,
  class: "crm-timeline"
}, xo = { class: "crm-activity-icon" }, Mo = { class: "crm-timeline-body" }, Vo = { class: "crm-timeline-head" }, Ao = ["datetime"], To = { class: "crm-timeline-facts" }, No = {
  key: 0,
  class: "crm-fact",
  "data-test": "activity-source"
}, Lo = {
  key: 0,
  class: "crm-timeline-people"
}, Eo = ["title"], Oo = {
  key: 0,
  class: "crm-muted"
}, Do = {
  key: 0,
  class: "crm-timeline-anchor",
  "data-test": "activity-anchor"
}, Fo = ["onClick"], Bo = { key: 1 }, Po = {
  key: 1,
  class: "crm-timeline-details",
  "data-test": "activity-details"
}, qo = {
  key: 2,
  class: "crm-empty-copy"
}, Wo = ["disabled"], Uo = 100, Nt = 3, zo = /* @__PURE__ */ ie({
  __name: "RecordActivity",
  props: {
    activities: {},
    selfEmail: { default: "" },
    hasMore: { type: Boolean, default: !1 },
    loadingMore: { type: Boolean, default: !1 },
    recordId: { default: "" },
    names: { default: () => ({}) }
  },
  emits: ["more", "navigate"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = T({}), i = T("");
    let p = 0;
    function $(y) {
      const b = Zt(y, t.recordId);
      if (!b) return { name: "", route: "" };
      const u = t.names[b];
      return { name: u?.name || ct(b), route: u?.type ? _e(u.type, b) : "" };
    }
    const N = S(() => t.activities.map((y) => {
      const b = no(y, t.selfEmail), u = $(y);
      return {
        id: y.activity_id,
        title: to(y),
        icon: Jr(y.activity_type),
        occurredAt: y.occurred_at || "",
        when: Ut(y.occurred_at) || "Date unavailable",
        facts: co(y),
        people: b.slice(0, Nt),
        hidden: Math.max(0, b.length - Nt),
        href: io(y, r.value),
        source: uo(y),
        details: mo(y),
        anchorName: u.name,
        anchorRoute: u.route
      };
    })), w = S(() => {
      const y = t.activities.length;
      if (!y) return "";
      const b = new Set(t.activities.map((k) => k.activity_type)), u = b.size === 1 ? dt([...b][0]).toLowerCase() : "activity";
      return u === "activity" ? `${y} ${y === 1 ? "entry" : "entries"}` : `${y} ${u}${y === 1 ? "" : "s"}`;
    });
    function _(y) {
      const b = y;
      return b?.response?.status === 404 || b?.status === 404;
    }
    async function g(y) {
      const b = ++p;
      i.value = "";
      const u = lo(y);
      if (!u.length || !wt) {
        r.value = {};
        return;
      }
      try {
        const k = {};
        for (const O of ro(u, Uo)) {
          const E = await wt.get(`/api/v1/meetings?limit=${O.length}&external_ids=${encodeURIComponent(O.join(","))}`), F = E?.data;
          if (E?.status === 404 || F?.success === !1 && F?.status === 404) {
            if (b !== p) return;
            r.value = {}, i.value = "";
            return;
          }
          if (F?.success !== !0) throw new Error(typeof F?.error == "string" && F.error ? F.error : "The meetings behind these calls could not be read.");
          Object.assign(k, oo(F.items));
        }
        if (b !== p) return;
        r.value = k;
      } catch (k) {
        if (b !== p) return;
        if (_(k)) {
          r.value = {}, i.value = "";
          return;
        }
        r.value = {}, i.value = k instanceof Error && k.message ? k.message : "The meetings behind these calls could not be read.";
      }
    }
    me(() => t.activities, (y) => {
      y.some(vt) ? g(y) : (p++, r.value = {}, i.value = "");
    }, { immediate: !0 });
    function m(y, b) {
      if (!(b.button !== 0 || b.metaKey || b.ctrlKey || b.shiftKey || b.altKey))
        try {
          ae.navigate(y), b.preventDefault();
        } catch {
        }
    }
    return (y, b) => (n(), o("section", Co, [
      a("header", jo, [
        a("div", null, [
          b[1] || (b[1] = a("h2", null, "Activity", -1)),
          w.value ? (n(), o("p", So, d(w.value), 1)) : A("", !0)
        ])
      ]),
      i.value ? (n(), o("p", Io, d(i.value) + " The history below is the CRM's own record, without the links that open each call. ", 1)) : A("", !0),
      N.value.length ? (n(), o("ol", Ro, [
        (n(!0), o(D, null, W(N.value, (u) => (n(), o("li", {
          key: u.id
        }, [
          (n(), te(Dt(u.href ? "a" : "div"), {
            class: J(["crm-timeline-row", { open: !!u.href }]),
            href: u.href || void 0,
            onClick: (k) => u.href && m(u.href, k)
          }, {
            default: lt(() => [
              a("span", xo, [
                I(h(M), {
                  icon: u.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              a("span", Mo, [
                a("span", Vo, [
                  a("strong", null, d(u.title), 1),
                  a("time", {
                    datetime: u.occurredAt
                  }, d(u.when), 9, Ao)
                ]),
                a("span", To, [
                  (n(!0), o(D, null, W(u.facts, (k) => (n(), o("span", {
                    key: k.key,
                    class: "crm-fact"
                  }, [
                    k.icon ? (n(), te(h(M), {
                      key: 0,
                      icon: k.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : A("", !0),
                    K(d(k.label), 1)
                  ]))), 128)),
                  u.source ? (n(), o("span", No, [
                    I(h(M), {
                      icon: "tabler:plug-connected",
                      "aria-hidden": "true"
                    }),
                    K(d(u.source), 1)
                  ])) : A("", !0)
                ]),
                u.people.length ? (n(), o("span", Lo, [
                  (n(!0), o(D, null, W(u.people, (k) => (n(), o("span", {
                    key: k.email,
                    title: k.email
                  }, d(k.name), 9, Eo))), 128)),
                  u.hidden ? (n(), o("span", Oo, "+" + d(u.hidden) + " more", 1)) : A("", !0)
                ])) : A("", !0)
              ]),
              u.href ? (n(), te(h(M), {
                key: 0,
                icon: "tabler:arrow-up-right",
                class: "crm-timeline-go",
                "aria-hidden": "true"
              })) : A("", !0)
            ]),
            _: 2
          }, 1032, ["class", "href", "onClick"])),
          u.anchorName ? (n(), o("p", Do, [
            I(h(M), {
              icon: "tabler:corner-down-right",
              "aria-hidden": "true"
            }),
            u.anchorRoute ? (n(), o("button", {
              key: 0,
              type: "button",
              onClick: (k) => l("navigate", u.anchorRoute)
            }, d(u.anchorName), 9, Fo)) : (n(), o("span", Bo, d(u.anchorName), 1))
          ])) : A("", !0),
          u.details.length ? (n(), o("details", Po, [
            a("summary", null, [
              I(h(M), {
                icon: "tabler:chevron-right",
                class: "crm-more-caret",
                "aria-hidden": "true"
              }),
              b[2] || (b[2] = a("span", null, "Details", -1))
            ]),
            a("dl", null, [
              (n(!0), o(D, null, W(u.details, (k) => (n(), o("div", {
                key: k.label
              }, [
                a("dt", null, d(k.label), 1),
                a("dd", null, d(k.text), 1)
              ]))), 128))
            ])
          ])) : A("", !0)
        ]))), 128))
      ])) : (n(), o("p", qo, "Nothing has been logged against this record yet.")),
      e.hasMore ? (n(), o("button", {
        key: 3,
        class: "crm-button crm-timeline-more",
        type: "button",
        disabled: e.loadingMore,
        onClick: b[0] || (b[0] = (u) => l("more"))
      }, d(e.loadingMore ? "Loading…" : "Show earlier activity"), 9, Wo)) : A("", !0)
    ]));
  }
}), Ko = {
  key: 0,
  class: "crm-card crm-related-card"
}, Yo = { class: "crm-card-head" }, Ho = { class: "crm-related-kind" }, Go = ["onClick"], Qo = { class: "crm-avatar" }, Jo = ["onClick"], Zo = /* @__PURE__ */ ie({
  __name: "RecordRelated",
  props: {
    record: {},
    fields: {},
    attributes: {},
    objects: {},
    names: {},
    objectType: {}
  },
  emits: ["navigate", "hydrate"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = ta, i = T(/* @__PURE__ */ new Set()), p = S(() => ea(Xt(t.record, t.fields), t.objects).map((m) => ({
      ...m,
      visible: i.value.has(m.type) ? m.rows : m.rows.slice(0, r),
      hidden: i.value.has(m.type) ? 0 : Math.max(0, m.rows.length - r)
    }))), $ = S(() => p.value.reduce((m, y) => m + y.rows.length, 0));
    function N(m) {
      return t.objects.find((y) => y.type === m)?.label || se(m);
    }
    function w(m) {
      return t.names[m.id]?.name || N(m.type);
    }
    function _(m) {
      return bo(m, t.attributes, t.objectType);
    }
    function g(m) {
      i.value = new Set(i.value).add(m);
      const y = p.value.find((b) => b.type === m);
      y && l("hydrate", y.rows.map((b) => b.id));
    }
    return (m, y) => $.value ? (n(), o("section", Ko, [
      a("header", Yo, [
        a("div", null, [
          y[0] || (y[0] = a("h2", null, "Related", -1)),
          a("p", null, d($.value) + " connected record" + d($.value === 1 ? "" : "s"), 1)
        ])
      ]),
      (n(!0), o(D, null, W(p.value, (b) => (n(), o("div", {
        key: b.type,
        class: "crm-related-group"
      }, [
        a("p", Ho, [
          K(d(b.label), 1),
          a("span", null, d(b.rows.length), 1)
        ]),
        (n(!0), o(D, null, W(b.visible, (u) => (n(), o("button", {
          key: `${u.direction}:${u.attr}:${u.id}`,
          class: "crm-related",
          type: "button",
          onClick: (k) => l("navigate", h(_e)(u.type, u.id))
        }, [
          a("span", Qo, d(h(Ee)(w(u))), 1),
          a("span", null, [
            a("strong", null, d(w(u)), 1),
            a("small", null, d(_(u)), 1)
          ]),
          I(h(M), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, Go))), 128)),
        b.hidden ? (n(), o("button", {
          key: 0,
          class: "crm-related-more",
          type: "button",
          onClick: (u) => g(b.type)
        }, " Show " + d(b.hidden) + " more ", 9, Jo)) : A("", !0)
      ]))), 128))
    ])) : A("", !0);
  }
}), Xo = {
  key: 0,
  class: "crm-state"
}, es = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, ts = {
  key: 2,
  class: "crm-state"
}, as = {
  key: 3,
  class: "crm-record"
}, ns = { class: "crm-record-hero" }, ls = { class: "crm-avatar large" }, rs = { class: "crm-record-title" }, os = { class: "crm-eyebrow" }, ss = { class: "crm-hero-facts" }, is = {
  key: 0,
  class: "crm-hero-fact"
}, cs = {
  key: 1,
  class: "crm-hero-fact"
}, us = {
  key: 2,
  class: "crm-hero-fact"
}, ds = { class: "crm-record-actions" }, vs = {
  key: 1,
  class: "crm-pill"
}, ms = { class: "crm-record-layout" }, fs = { class: "crm-record-main" }, bs = { class: "crm-card-head" }, ys = { class: "crm-record-side" }, Lt = 50, ps = /* @__PURE__ */ ie({
  __name: "RecordDetail",
  props: {
    crmId: {},
    recordId: {},
    object: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean, default: !0 },
    revision: { default: 0 }
  },
  emits: ["back", "navigate"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = T(null), i = T([]), p = T(Lt), $ = T(!1), N = T([]), w = T({}), _ = T(!0), g = T(!1), m = T(!1), y = T(""), b = S(() => Ve(t.attributes, t.object.type)), u = S(() => r.value ? Ne(r.value, b.value) : ct(t.recordId)), k = S(() => r.value ? Pa(b.value, r.value.values) : {}), O = S(() => Ut(fo(i.value))), E = S(() => [it(b.value)?.attr, k.value.status?.attr].filter((q) => !!q)), F = S(() => i.value.length >= p.value), H = S(() => {
      const q = r.value?.values || {}, j = b.value.find((P) => P.data_type === "email" && qa(q[P.attr]));
      return j ? String(q[j.attr] ?? "") : "";
    }), Z = T(/* @__PURE__ */ new Set()), ne = S(() => N.value.filter((q) => Z.value.has(q.tag)));
    async function Y(q) {
      await Promise.all(q.map(async (j) => {
        await zr(j.tag), customElements.get(j.tag) && Z.value.add(j.tag);
      }));
    }
    async function X(q, j) {
      const P = yo(Xt(q, b.value), t.objects);
      for (const Ce of j) {
        const re = Zt(Ce, t.recordId);
        re && !P.includes(re) && P.push(re);
      }
      const ve = {};
      P.length && Ke(await Me(t.crmId, P), t.object.type, ve, t.attributes), w.value = ve;
    }
    async function z(q) {
      const j = q.filter((P) => !w.value[P]);
      if (j.length)
        try {
          const P = { ...w.value };
          Ke(await Me(t.crmId, j), t.object.type, P, t.attributes), w.value = P;
        } catch (P) {
          ae.toast({ severity: "error", summary: "Could not read connected record names", detail: oe(P, "CRM query failed.") });
        }
    }
    async function V(q = {}) {
      q.background || (_.value = !0, y.value = "");
      try {
        const [j, P, ve] = await Promise.all([
          Wa(t.crmId, t.recordId),
          tt(t.crmId, t.recordId, p.value),
          Ua(t.crmId, t.object.type)
        ]);
        r.value = j, i.value = P, N.value = ve, Y(ve), await X(j, P), y.value = "";
      } catch (j) {
        q.background || (y.value = oe(j, "Record could not load."));
      } finally {
        q.background || (_.value = !1);
      }
    }
    async function x() {
      if ($.value) return;
      $.value = !0;
      const q = p.value + Lt;
      try {
        i.value = await tt(t.crmId, t.recordId, q), p.value = q, await X(r.value, i.value);
      } catch (j) {
        ae.toast({ severity: "error", summary: "Could not load earlier activity", detail: oe(j, "CRM query failed.") });
      } finally {
        $.value = !1;
      }
    }
    async function C(q) {
      if (!r.value) return;
      const j = jn(t.recordId, t.object.type, b.value, r.value.values, q);
      if (!j.length) {
        m.value = !1;
        return;
      }
      g.value = !0;
      try {
        await ze(t.crmId, j), ae.toast({ severity: "success", summary: "Record saved", detail: u.value }), m.value = !1, await V();
      } catch (P) {
        ae.toast({ severity: "error", summary: "Could not save record", detail: oe(P, "CRM write failed.") });
      } finally {
        g.value = !1;
      }
    }
    async function L() {
      if (await ae.confirm({ header: `Delete ${pe(t.object).toLowerCase()}`, message: `Delete ${u.value}? This cannot be undone.`, icon: "tabler:trash", acceptLabel: "Delete", rejectLabel: "Cancel", acceptClass: "p-button-danger" }))
        try {
          await ze(t.crmId, [{ type: we.recordDeleted, body: { record_id: t.recordId, object_type: t.object.type } }]), ae.toast({ severity: "success", summary: "Record deleted", detail: u.value }), l("back");
        } catch (j) {
          ae.toast({ severity: "error", summary: "Could not delete record", detail: oe(j, "CRM write failed.") });
        }
    }
    return me(() => t.revision, () => {
      V({ background: !0 });
    }), De(() => V()), (q, j) => _.value ? (n(), o("div", Xo, [
      I(h(M), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      j[9] || (j[9] = K(" Loading record…", -1))
    ])) : y.value ? (n(), o("div", es, [
      I(h(M), { icon: "tabler:alert-circle" }),
      a("div", null, [
        j[10] || (j[10] = a("strong", null, "Record could not load", -1)),
        a("span", null, d(y.value), 1)
      ]),
      a("button", {
        class: "crm-button",
        onClick: j[0] || (j[0] = (P) => V())
      }, "Try again")
    ])) : r.value ? (n(), o("article", as, [
      a("header", ns, [
        a("button", {
          class: "crm-icon-button",
          "aria-label": "Back",
          onClick: j[2] || (j[2] = (P) => l("back"))
        }, [
          I(h(M), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        a("span", ls, d(h(Ee)(u.value)), 1),
        a("div", rs, [
          a("span", os, d(h(pe)(e.object)), 1),
          a("h1", null, d(u.value), 1),
          a("div", ss, [
            k.value.relation ? (n(), o("span", is, [
              a("small", null, d(k.value.relation.label || k.value.relation.attr), 1),
              I(Oe, {
                value: r.value.values[k.value.relation.attr],
                attribute: k.value.relation,
                names: w.value,
                onNavigate: j[3] || (j[3] = (P) => l("navigate", P))
              }, null, 8, ["value", "attribute", "names"])
            ])) : A("", !0),
            k.value.status ? (n(), o("span", cs, [
              a("small", null, d(k.value.status.label || k.value.status.attr), 1),
              I(Oe, {
                value: r.value.values[k.value.status.attr],
                attribute: k.value.status,
                names: w.value
              }, null, 8, ["value", "attribute", "names"])
            ])) : A("", !0),
            O.value ? (n(), o("span", us, [
              j[12] || (j[12] = a("small", null, "Last touch", -1)),
              a("span", null, d(O.value), 1)
            ])) : A("", !0)
          ])
        ]),
        a("div", ds, [
          e.canWrite ? (n(), o(D, { key: 0 }, [
            a("button", {
              class: "crm-button danger-text",
              onClick: L
            }, [
              I(h(M), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              j[13] || (j[13] = K("Delete", -1))
            ]),
            a("button", {
              class: "crm-button primary",
              onClick: j[4] || (j[4] = (P) => m.value = !0)
            }, [
              I(h(M), {
                icon: "tabler:edit",
                "aria-hidden": "true"
              }),
              j[14] || (j[14] = K("Edit", -1))
            ])
          ], 64)) : (n(), o("span", vs, [
            I(h(M), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            j[15] || (j[15] = K("Read-only", -1))
          ]))
        ])
      ]),
      a("div", ms, [
        a("div", fs, [
          I(wo, {
            record: r.value,
            fields: b.value,
            names: w.value,
            stated: E.value,
            onNavigate: j[5] || (j[5] = (P) => l("navigate", P))
          }, null, 8, ["record", "fields", "names", "stated"]),
          I(Zo, {
            record: r.value,
            fields: b.value,
            attributes: e.attributes,
            objects: e.objects,
            names: w.value,
            "object-type": e.object.type,
            onNavigate: j[6] || (j[6] = (P) => l("navigate", P)),
            onHydrate: z
          }, null, 8, ["record", "fields", "attributes", "objects", "names", "object-type"]),
          (n(!0), o(D, null, W(ne.value, (P) => (n(), o("section", {
            key: P.tag,
            class: "crm-card crm-panel-card"
          }, [
            a("header", bs, [
              a("div", null, [
                a("h2", null, d(P.title), 1)
              ])
            ]),
            (n(), te(Dt(P.tag), {
              class: "crm-panel-body",
              "record-id": e.recordId,
              "crm-id": e.crmId,
              "object-type": e.object.type
            }, null, 8, ["record-id", "crm-id", "object-type"]))
          ]))), 128))
        ]),
        a("div", ys, [
          I(zo, {
            activities: i.value,
            "self-email": H.value,
            "record-id": e.recordId,
            names: w.value,
            "has-more": F.value,
            "loading-more": $.value,
            onMore: x,
            onNavigate: j[7] || (j[7] = (P) => l("navigate", P))
          }, null, 8, ["activities", "self-email", "record-id", "names", "has-more", "loading-more"])
        ])
      ]),
      m.value ? (n(), te(Qt, {
        key: 0,
        "crm-id": e.crmId,
        title: `Edit ${u.value}`,
        attributes: b.value,
        schema: e.attributes,
        record: r.value,
        saving: g.value,
        onClose: j[8] || (j[8] = (P) => m.value = !1),
        onSave: C
      }, null, 8, ["crm-id", "title", "attributes", "schema", "record", "saving"])) : A("", !0)
    ])) : (n(), o("div", ts, [
      I(h(M), { icon: "tabler:file-off" }),
      j[11] || (j[11] = a("div", null, [
        a("strong", null, "Record not found"),
        a("span", null, "It may have been removed.")
      ], -1)),
      a("button", {
        class: "crm-button",
        onClick: j[1] || (j[1] = (P) => l("back"))
      }, "Back to " + d(e.object.label), 1)
    ]));
  }
}), hs = { class: "crm-page crm-review" }, gs = { class: "crm-review-bar" }, ks = { class: "crm-chip" }, $s = {
  key: 0,
  class: "crm-state"
}, _s = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, ws = {
  key: 2,
  class: "crm-empty"
}, Cs = { class: "crm-empty-icon" }, js = {
  key: 3,
  class: "crm-review-wrap"
}, Ss = {
  key: 0,
  class: "crm-review-group"
}, Is = { class: "crm-card-head" }, Rs = { class: "crm-merge-grid" }, xs = { class: "crm-merge-who" }, Ms = { class: "crm-avatar small" }, Vs = { class: "crm-flag" }, As = { class: "crm-merge-id" }, Ts = { class: "crm-merge-vals" }, Ns = {
  key: 0,
  class: "crm-muted"
}, Ls = { class: "crm-conf-line" }, Es = ["disabled"], Os = { class: "crm-review-foot" }, Ds = 50, Fs = /* @__PURE__ */ ie({
  __name: "ReviewQueue",
  props: {
    crmId: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean }
  },
  setup(e) {
    const s = e, t = T([]), l = T({}), r = T(!0), i = T(""), p = S(() => Object.fromEntries(s.objects.map((O) => [O.type, O.label]))), $ = S(() => {
      const O = t.value.length;
      return `${O} merge suggestion${O === 1 ? "" : "s"}`;
    }), N = S(() => !t.value.length);
    function w(O) {
      const E = l.value[O];
      return E ? Ne(E, Ve(s.attributes, E.object_type)) : ct(O);
    }
    function _(O) {
      const E = l.value[O];
      if (!E) return [];
      const F = Ve(s.attributes, E.object_type), H = it(F)?.attr, Z = F.filter((Y) => Y.attr !== H && za(Y) === "main" && Wt(Y).list !== !1), ne = [];
      for (const Y of Z) {
        const X = E.values[Y.attr];
        if (X == null || X === "") continue;
        const z = Y.data_type === "relation" ? ot(X, void 0, Le(Y)).map((V) => V.label).join(", ") : st(X, Y);
        if (z && z !== "—" && ne.push({ attr: Y.attr, label: Y.label, value: z }), ne.length === 4) break;
      }
      return ne;
    }
    function g(O) {
      return Xa(O.confidence ?? 0);
    }
    function m(O) {
      return en(O.confidence ?? 0);
    }
    function y(O) {
      return `${m(O)} confidence`;
    }
    function b(O) {
      return tn(O.reason || "");
    }
    async function u() {
      r.value = !0, i.value = "";
      try {
        const O = await Bt(s.crmId, { limit: Ds });
        t.value = O.rows;
        const E = /* @__PURE__ */ new Set();
        for (const H of O.rows)
          E.add(H.left_id), E.add(H.right_id);
        const F = {};
        if (E.size) for (const H of await Me(s.crmId, [...E])) F[H.record_id] = H;
        l.value = F;
      } catch (O) {
        i.value = oe(O, "Review queue could not load.");
      } finally {
        r.value = !1;
      }
    }
    function k() {
      ae.navigate("/inbox");
    }
    return me(() => s.crmId, u), De(u), (O, E) => (n(), o("section", hs, [
      a("header", gs, [
        E[1] || (E[1] = a("div", null, [
          a("span", { class: "crm-eyebrow" }, "Queues"),
          a("h1", null, "Needs review")
        ], -1)),
        a("span", ks, d($.value), 1),
        E[2] || (E[2] = a("span", { class: "crm-grow" }, null, -1)),
        a("button", {
          class: "crm-button",
          onClick: k
        }, [
          I(h(M), { icon: "tabler:inbox" }),
          E[0] || (E[0] = K("Open review inbox", -1))
        ])
      ]),
      r.value ? (n(), o("div", $s, [
        I(h(M), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        E[3] || (E[3] = K(" Loading review queue…", -1))
      ])) : i.value ? (n(), o("div", _s, [
        I(h(M), { icon: "tabler:alert-circle" }),
        a("div", null, [
          E[4] || (E[4] = a("strong", null, "Review queue could not load", -1)),
          a("span", null, d(i.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: u
        }, "Try again")
      ])) : N.value ? (n(), o("div", ws, [
        a("span", Cs, [
          I(h(M), { icon: "tabler:checks" })
        ]),
        E[5] || (E[5] = a("h2", null, "Nothing to review", -1)),
        E[6] || (E[6] = a("p", null, "Possible duplicate records appear here when identity resolution finds a match.", -1))
      ])) : (n(), o("div", js, [
        t.value.length ? (n(), o("section", Ss, [
          E[10] || (E[10] = a("h2", { class: "crm-review-h" }, "Merge suggestions", -1)),
          (n(!0), o(D, null, W(t.value, (F) => (n(), o("article", {
            key: `${F.left_id}:${F.right_id}`,
            class: "crm-card crm-merge"
          }, [
            a("header", Is, [
              a("div", null, [
                E[7] || (E[7] = a("h2", null, "Possible duplicate", -1)),
                a("p", null, d(p.value[F.object_type] || F.object_type), 1)
              ]),
              a("span", {
                class: J(["crm-pill", `tone-${m(F)}`])
              }, d(g(F)) + "% · " + d(b(F)), 3)
            ]),
            a("div", Rs, [
              (n(!0), o(D, null, W([{ id: F.left_id, tag: "Record A" }, { id: F.right_id, tag: "Record B" }], (H) => (n(), o("div", {
                key: H.id,
                class: "crm-merge-col"
              }, [
                a("div", xs, [
                  a("span", Ms, d(h(Ee)(w(H.id))), 1),
                  a("strong", null, d(w(H.id)), 1),
                  a("span", Vs, d(H.tag), 1)
                ]),
                a("code", As, d(H.id), 1),
                a("dl", Ts, [
                  (n(!0), o(D, null, W(_(H.id), (Z) => (n(), o("div", {
                    key: Z.attr
                  }, [
                    a("dt", null, d(Z.label), 1),
                    a("dd", null, d(Z.value), 1)
                  ]))), 128)),
                  _(H.id).length ? A("", !0) : (n(), o("p", Ns, "No hydrated field values."))
                ])
              ]))), 128))
            ]),
            a("div", Ls, [
              a("span", {
                class: J(["crm-meter", `tone-${m(F)}`])
              }, [
                a("i", {
                  style: Ca({ width: g(F) + "%" })
                }, null, 4)
              ], 2),
              a("span", null, d(y(F)), 1),
              E[9] || (E[9] = a("span", { class: "crm-grow" }, null, -1)),
              a("button", {
                class: "crm-button primary",
                disabled: !e.canWrite,
                onClick: k
              }, [
                I(h(M), { icon: "tabler:external-link" }),
                E[8] || (E[8] = K("Resolve in inbox", -1))
              ], 8, Es)
            ])
          ]))), 128))
        ])) : A("", !0),
        a("p", Os, [
          I(h(M), { icon: "tabler:info-circle" }),
          E[11] || (E[11] = K(" Decisions are recorded through the review inbox so the durable Block resumes correctly.", -1))
        ])
      ]))
    ]));
  }
}), Bs = ["data-route", "data-record-id"], Ps = {
  key: 0,
  class: "crm-state full"
}, qs = {
  key: 1,
  class: "crm-chooser full",
  "aria-label": "Create your CRM workspace"
}, Ws = { class: "crm-chooser-card" }, Us = { class: "crm-chooser-mark" }, zs = {
  key: 2,
  class: "crm-chooser full"
}, Ks = {
  key: 3,
  class: "crm-chooser full",
  role: "dialog",
  "aria-label": "Choose a CRM workspace"
}, Ys = { class: "crm-chooser-card" }, Hs = { class: "crm-chooser-mark" }, Gs = { class: "crm-chooser-list" }, Qs = ["onClick"], Js = { class: "crm-object-icon" }, Zs = {
  key: 4,
  class: "crm-state full error",
  role: "alert"
}, Xs = { class: "crm-content" }, ei = {
  key: 2,
  class: "crm-state full",
  "data-test": "unresolved-record"
}, ti = {
  key: 5,
  class: "crm-state full",
  "data-test": "unknown-object"
}, ai = {
  key: 6,
  class: "crm-state full"
}, ni = 300, li = 2e3, ri = 3e4, oi = /* @__PURE__ */ ie({
  __name: "CrmSurface",
  setup(e) {
    const s = pa(), t = ha(), l = T(null), r = T(!0), i = T(""), p = T(!1), $ = T(!1), N = T(!0), w = T(null), _ = T(""), g = T(0);
    let m, y = null, b, u = 0, k = Date.now();
    function O(U) {
      return U ? JSON.stringify([U.crm_id, U.workspace_label, U.can_write, U.objects, U.attributes, U.pipelines, U.views]) : "";
    }
    async function E() {
      const U = u;
      try {
        const R = await xt(ve.value);
        if (U !== u) return;
        if (Mt(R)) {
          p.value = !0, $.value = R.can_create, l.value = null, m?.();
          return;
        }
        if (O(R) === O(l.value)) return;
        l.value = R, N.value = R.can_write;
      } catch {
      }
    }
    async function F() {
      const U = u, R = l.value?.crm_id;
      if (!R) return;
      try {
        await Ha(R);
      } catch {
        return;
      }
      if (U !== u) return;
      g.value++;
      const Q = Date.now();
      Q - k < ri || (k = Q, E());
    }
    const H = dn(() => {
      F();
    }, { quietMs: ni, maxWaitMs: li }), Z = /* @__PURE__ */ new Set(["review", "model"]), ne = T(null);
    me(() => s.value?.route, (U) => {
      const R = String(U ?? "").replace(/^\/+|\/+$/g, "");
      y && R !== y || (ne.value = R, y = null);
    });
    const Y = S(() => {
      const U = String(ne.value ?? s.value?.route ?? "").replace(/^\/+|\/+$/g, "");
      return U === s.value?.entryId ? "" : U;
    }), X = S(() => Y.value.split("/").filter(Boolean)), z = S(() => Z.has(X.value[0]) ? X.value[0] : "records"), V = S(() => z.value === "records" ? X.value[0] ?? "" : ""), x = S(() => {
      const U = l.value?.objects || [];
      return z.value !== "records" || V.value === "" ? U[0] : U.find((R) => R.type === V.value);
    }), C = S(() => V.value !== "" && (l.value?.objects || []).length > 0 && !x.value ? V.value : ""), L = S(() => x.value !== void 0 && x.value.type === V.value ? Ka(X.value) : { kind: "none" }), q = S(() => L.value.kind === "record" ? L.value.recordId : void 0), j = S(() => L.value.kind === "unresolvable" ? L.value.segment : ""), P = S(() => String(s.value?.entryId || "").trim() || String(s.value?.componentId || "").trim()), ve = S(() => _.value || P.value), Ce = S(() => l.value?.workspace_label || "");
    function re(U) {
      const R = U.replace(/^\//, "");
      y = R, s.value?.entryId || t("navigate", { route: R }), ne.value = R, b && clearTimeout(b), b = setTimeout(() => {
        y = null;
      }, 1e3);
    }
    async function ee() {
      const U = ++u;
      r.value = !0, i.value = "", w.value = null, p.value = !1, m?.(), m = void 0;
      try {
        const R = await xt(ve.value);
        if (U !== u) return;
        if (Mt(R)) {
          p.value = !0, $.value = R.can_create, l.value = null;
          return;
        }
        l.value = R, N.value = R.can_write;
        const Q = Ct(`kickside.thread.${R.crm_id}`, () => H.signal()), be = R.crm_id, Ie = Ct(`component.${be}`, (Re) => {
          rn(Re, be)?.event === "component.deleted" && je();
        });
        m = () => {
          Q(), Ie();
        };
      } catch (R) {
        if (U !== u) return;
        R instanceof Ya ? (w.value = R.candidates, l.value = null) : i.value = oe(R, "CRM could not be opened.");
      } finally {
        U === u && (r.value = !1);
      }
    }
    function je() {
      _.value = "", ee();
    }
    function Se(U) {
      _.value = U.id, ee();
    }
    function Be(U) {
      U.crm_id !== l.value?.crm_id && (_.value = U.crm_id, ee());
    }
    return De(ee), Ot(() => {
      u++, m?.(), H.cancel(), b && clearTimeout(b);
    }), (U, R) => (n(), o("main", {
      class: "crm-app",
      "data-route": Y.value,
      "data-record-id": q.value || ""
    }, [
      r.value ? (n(), o("div", Ps, [
        I(h(M), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        R[4] || (R[4] = K(" Opening CRM…", -1))
      ])) : p.value && $.value ? (n(), o("section", qs, [
        a("div", Ws, [
          a("span", Us, [
            I(h(M), {
              icon: "tabler:address-book",
              "aria-hidden": "true"
            })
          ]),
          R[5] || (R[5] = a("h1", null, "Create your CRM", -1)),
          R[6] || (R[6] = a("p", null, "Start with one workspace. Its objects, fields, and pipelines stay configuration-driven.", -1)),
          I(an, {
            mode: "initial",
            onCreated: Se
          })
        ])
      ])) : p.value ? (n(), o("section", zs, [
        I(un, {
          icon: "tabler:address-book",
          title: "No CRM workspace is available",
          hint: "An administrator can create a CRM workspace and share it with you."
        })
      ])) : w.value ? (n(), o("section", Ks, [
        a("div", Ys, [
          a("span", Hs, [
            I(h(M), {
              icon: "tabler:versions",
              "aria-hidden": "true"
            })
          ]),
          R[7] || (R[7] = a("h1", null, "Choose a workspace", -1)),
          R[8] || (R[8] = a("p", null, "You can reach more than one CRM. Pick which one to open.", -1)),
          a("div", Gs, [
            (n(!0), o(D, null, W(w.value, (Q) => (n(), o("button", {
              key: Q.crm_id,
              onClick: (be) => Be(Q)
            }, [
              a("span", Js, [
                I(h(M), {
                  icon: "tabler:address-book",
                  "aria-hidden": "true"
                })
              ]),
              a("span", null, [
                a("strong", null, d(Q.label), 1),
                a("small", null, d(Q.component_id), 1)
              ]),
              I(h(M), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ], 8, Qs))), 128))
          ])
        ])
      ])) : i.value || !l.value ? (n(), o("div", Zs, [
        I(h(M), { icon: "tabler:alert-circle" }),
        a("div", null, [
          R[9] || (R[9] = a("strong", null, "CRM could not open", -1)),
          a("span", null, d(i.value || "No CRM data was returned."), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: ee
        }, "Try again")
      ])) : (n(), o(D, { key: 5 }, [
        I(_n, {
          "crm-id": l.value.crm_id,
          objects: l.value.objects,
          "active-object": x.value?.type,
          "active-surface": z.value,
          "workspace-label": Ce.value,
          "can-write": N.value,
          revision: g.value,
          onNavigate: re
        }, null, 8, ["crm-id", "objects", "active-object", "active-surface", "workspace-label", "can-write", "revision"]),
        a("section", Xs, [
          z.value === "review" ? (n(), te(Fs, {
            key: 0,
            "crm-id": l.value.crm_id,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": N.value
          }, null, 8, ["crm-id", "objects", "attributes", "can-write"])) : z.value === "model" ? (n(), te(Ja, {
            key: 1,
            "crm-id": l.value.crm_id,
            initial: l.value,
            "can-write": N.value,
            "can-delete": l.value.can_delete === !0,
            onChanged: R[0] || (R[0] = (Q) => l.value = Q),
            onDeleted: je
          }, null, 8, ["crm-id", "initial", "can-write", "can-delete"])) : x.value && j.value ? (n(), o("div", ei, [
            I(h(M), { icon: "tabler:file-off" }),
            a("div", null, [
              R[10] || (R[10] = a("strong", null, "Record not found", -1)),
              a("span", null, "This address does not name a record in " + d(x.value.label) + ".", 1)
            ]),
            a("button", {
              class: "crm-button",
              onClick: R[1] || (R[1] = (Q) => re(x.value.type))
            }, "Back to " + d(x.value.label), 1)
          ])) : x.value && q.value ? (n(), te(ps, {
            key: q.value,
            "crm-id": l.value.crm_id,
            "record-id": q.value,
            object: x.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": N.value,
            revision: g.value,
            onBack: R[2] || (R[2] = (Q) => re(x.value.type)),
            onNavigate: re
          }, null, 8, ["crm-id", "record-id", "object", "objects", "attributes", "can-write", "revision"])) : x.value ? (n(), te(Wr, {
            key: x.value.type,
            "crm-id": l.value.crm_id,
            object: x.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            pipelines: l.value.pipelines,
            views: l.value.views,
            "can-write": N.value,
            revision: g.value,
            onNavigate: re
          }, null, 8, ["crm-id", "object", "objects", "attributes", "pipelines", "views", "can-write", "revision"])) : C.value ? (n(), o("div", ti, [
            I(h(M), { icon: "tabler:category-off" }),
            a("div", null, [
              R[11] || (R[11] = a("strong", null, "Not found", -1)),
              a("span", null, "This CRM has nothing called “" + d(C.value) + "”.", 1)
            ]),
            l.value.objects[0] ? (n(), o("button", {
              key: 0,
              class: "crm-button",
              onClick: R[3] || (R[3] = (Q) => re(l.value.objects[0].type))
            }, "Back to " + d(l.value.objects[0].label), 1)) : A("", !0)
          ])) : (n(), o("div", ai, [
            I(h(M), { icon: "tabler:category-off" }),
            R[12] || (R[12] = a("div", null, [
              a("strong", null, "No CRM objects"),
              a("span", null, "Define objects in System settings under CRM to begin.")
            ], -1))
          ]))
        ])
      ], 64))
    ], 8, Bs));
  }
}), yi = {
  rootComponent: oi,
  plugins: [ga]
};
export {
  yi as mountConfig
};
//# sourceMappingURL=surface-mount-DeT2OQbv.js.map

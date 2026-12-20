import { u as fa, a as ba, P as ya } from "./wc-runtime-Be-ICKk2.js";
import { defineComponent as ie, ref as N, computed as w, watch as ve, onMounted as Oe, openBlock as l, createElementBlock as r, createElementVNode as n, createVNode as j, unref as h, createTextVNode as Y, toDisplayString as d, Fragment as F, renderList as W, normalizeClass as ee, createCommentVNode as L, createBlock as ne, withDirectives as We, vModelSelect as pa, withKeys as Xe, withModifiers as Ye, vModelText as et, useId as At, reactive as ha, withCtx as Tt, onBeforeUnmount as Nt, resolveDynamicComponent as Lt, normalizeStyle as ga } from "vue";
import { host as ae, loadByTagName as ka, api as gt, on as kt } from "@wippy-fe/proxy";
import { c as Ot, m as Et, r as lt, h as oe, a as _a, d as Ae, o as xe, f as Te, g as rt, i as ot, j as Dt, s as Ft, k as $a, l as Bt, n as wa, t as st, p as Ca, q as ja, u as Sa, v as he, w as Ce, x as Ne, y as _t, z as Ia, A as $t, B as tt, e as re, C as wt, D as Re, E as Ra, F as Ue, G as xa, H as Ma, I as ze, J as Va, K as Aa, L as Ct, M as Ta, N as Na, O as La, P as Pt, Q as it, R as Oa, S as Ea, T as Da, U as Fa, V as Ba, W as Pa, b as jt, X as St, Y as qa, Z as Wa } from "./crm-model-BzTJ-kfP.js";
import { Icon as V } from "@iconify/vue";
import { _ as Ua } from "./RecordPickerControl.vue_vue_type_script_setup_true_lang-Cp2ZB_p5.js";
import { s as za, _ as Ka } from "./CrmSettings.vue_vue_type_script_setup_true_lang-Ybf9ydDD.js";
import { c as Ya, a as Ha, r as Ga } from "./model-COKQFUj6.js";
import { _ as Qa } from "./CrmCreate.vue_vue_type_script_setup_true_lang-DwR5ZdoX.js";
function Ve(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ja(e, s) {
  return e;
}
function Za(e, s, t) {
  if (s !== void 0 && !s) return null;
  const a = Ve(e) ? e : {}, o = [
    a,
    Ve(a.data) ? a.data : null,
    Ve(a.payload) ? a.payload : null,
    Ve(a.detail) ? a.detail : null
  ].filter(Boolean);
  for (const i of o) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const p = String(i.component_id || ""), $ = String(a.topic || i.topic || "");
    if (s === void 0) {
      if (!p && (!$.startsWith("component.") || $ === "component.")) continue;
    } else if (p && p !== s || !p && $ !== `component.${s}`) continue;
    const C = p || s || $.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: C, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: C } : {
      event: "component.meta.changed",
      component_id: C,
      meta: Ja(Ve(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function Xa(e, s) {
  const t = Za(e, s);
  return t && t.event !== "component.meta.changed" ? t : null;
}
function en(e, s) {
  let t, a = 0;
  function o() {
    t = void 0, a = 0, e();
  }
  return {
    signal() {
      const i = Date.now();
      t ? clearTimeout(t) : a = i + s.maxWaitMs, t = setTimeout(o, Math.max(0, Math.min(s.quietMs, a - i)));
    },
    cancel() {
      t && clearTimeout(t), t = void 0, a = 0;
    }
  };
}
const tn = { class: "crm-rail" }, an = { class: "crm-brand" }, nn = { class: "crm-brand-mark" }, ln = { class: "crm-rail-scope" }, rn = {
  class: "crm-rail-nav",
  "aria-label": "CRM objects"
}, on = ["onClick"], sn = {
  key: 0,
  class: "crm-rail-count"
}, cn = {
  class: "crm-rail-nav",
  "aria-label": "CRM queues"
}, un = {
  key: 0,
  class: "crm-rail-badge"
}, dn = {
  class: "crm-rail-nav",
  "aria-label": "CRM data model"
}, vn = /* @__PURE__ */ ie({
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
    const t = e, a = s, o = N({}), i = N(0), p = w(() => t.activeSurface || "records");
    function $(g) {
      return g >= 1e3 ? `${(g / 1e3).toFixed(g >= 1e4 ? 0 : 1)}k` : String(g);
    }
    async function C() {
      const g = await Promise.all(t.objects.map(async (y) => {
        try {
          return [y.type, await Ot(t.crmId, y.type)];
        } catch {
          return null;
        }
      })), c = {};
      for (const y of g) y && (c[y[0]] = y[1]);
      o.value = c;
    }
    async function k() {
      try {
        i.value = (await Et(t.crmId, { limit: 1 })).total;
      } catch {
        i.value = 0;
      }
    }
    function A() {
      C(), k();
    }
    return ve(() => [t.crmId, t.objects, t.revision], A), Oe(A), (g, c) => (l(), r("aside", tn, [
      n("div", an, [
        n("span", nn, [
          j(h(V), {
            icon: "tabler:address-book",
            "aria-hidden": "true"
          })
        ]),
        c[3] || (c[3] = n("div", { class: "crm-brand-text" }, [
          n("strong", null, "CRM"),
          n("small", null, "Workbench")
        ], -1))
      ]),
      n("div", ln, [
        n("span", null, [
          c[4] || (c[4] = Y("Workspace ", -1)),
          n("strong", null, d(e.workspaceLabel || "CRM"), 1)
        ])
      ]),
      c[8] || (c[8] = n("div", { class: "crm-rail-label" }, "Objects", -1)),
      n("nav", rn, [
        (l(!0), r(F, null, W(e.objects, (y) => (l(), r("button", {
          key: y.type,
          class: ee({ active: p.value === "records" && e.activeObject === y.type }),
          onClick: (v) => a("navigate", y.type)
        }, [
          j(h(V), {
            icon: y.icon || "tabler:category",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          n("span", null, d(y.label || y.type), 1),
          o.value[y.type] !== void 0 ? (l(), r("b", sn, d($(o.value[y.type])), 1)) : L("", !0)
        ], 10, on))), 128)),
        e.canWrite ? (l(), r("button", {
          key: 0,
          class: "crm-rail-add",
          onClick: c[0] || (c[0] = (y) => a("navigate", "model"))
        }, [
          j(h(V), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          c[5] || (c[5] = n("span", null, "New object", -1))
        ])) : L("", !0)
      ]),
      c[9] || (c[9] = n("div", { class: "crm-rail-label" }, "Queues", -1)),
      n("nav", cn, [
        n("button", {
          class: ee({ active: p.value === "review" }),
          onClick: c[1] || (c[1] = (y) => a("navigate", "review"))
        }, [
          j(h(V), {
            icon: "tabler:git-merge",
            "aria-hidden": "true"
          }),
          c[6] || (c[6] = n("span", null, "Needs review", -1)),
          i.value ? (l(), r("b", un, d(i.value), 1)) : L("", !0)
        ], 2)
      ]),
      c[10] || (c[10] = n("div", { class: "crm-rail-label" }, "Model", -1)),
      n("nav", dn, [
        n("button", {
          class: ee({ active: p.value === "model" }),
          onClick: c[2] || (c[2] = (y) => a("navigate", "model"))
        }, [
          j(h(V), {
            icon: "tabler:table-options",
            "aria-hidden": "true"
          }),
          c[7] || (c[7] = n("span", null, "Objects & fields", -1))
        ], 2)
      ])
    ]));
  }
}), je = {
  recordCreated: "kickside.crm.events:record.created",
  recordUpdated: "kickside.crm.events:record.updated",
  recordDeleted: "kickside.crm.events:record.deleted",
  relationLinked: "kickside.crm.events:relation.linked",
  relationUnlinked: "kickside.crm.events:relation.unlinked",
  membershipSet: "kickside.crm.events:membership.set",
  activityLogged: "kickside.crm.events:activity.logged"
};
function Pe(e) {
  return `${e.kind}\0${e.type}\0${e.id}`;
}
function mn(e) {
  return { kind: e.kind, type: e.type, id: e.id };
}
function at(e, s, t, a, o) {
  return {
    type: e,
    body: {
      record_id: s,
      object_type: t,
      attr: a.attr,
      reference: mn(o),
      ...a.config?.relation ? { relation: a.config.relation } : {}
    }
  };
}
function nt(e, s) {
  const t = /* @__PURE__ */ new Map(), a = new Set(e.filter((i) => i.data_type === "relation").map((i) => i.attr)), o = {};
  for (const [i, p] of Object.entries(s))
    a.has(i) ? t.set(i, lt(p)) : o[i] = p;
  for (const i of a) t.has(i) || t.set(i, []);
  return { scalars: o, relations: t };
}
function fn(e, s, t, a) {
  const o = nt(t, a), i = [{ type: je.recordCreated, body: { record_id: e, object_type: s, values: o.scalars } }];
  for (const p of t)
    if (p.data_type === "relation")
      for (const $ of o.relations.get(p.attr) || [])
        i.push(at(je.relationLinked, e, s, p, $));
  return i;
}
function bn(e, s, t, a, o) {
  const i = nt(t, a), p = nt(t, o), $ = {}, C = [], k = /* @__PURE__ */ new Set([...Object.keys(i.scalars), ...Object.keys(p.scalars)]);
  for (const g of k)
    JSON.stringify(i.scalars[g]) !== JSON.stringify(p.scalars[g]) && (p.scalars[g] === void 0 ? C.push(g) : $[g] = p.scalars[g]);
  const A = [];
  (Object.keys($).length || C.length) && A.push({
    type: je.recordUpdated,
    body: { record_id: e, object_type: s, ...Object.keys($).length ? { set: $ } : {}, ...C.length ? { unset: C } : {} }
  });
  for (const g of t) {
    if (g.data_type !== "relation") continue;
    const c = i.relations.get(g.attr) || [], y = p.relations.get(g.attr) || [], v = new Set(c.map(Pe)), b = new Set(y.map(Pe));
    for (const I of c)
      b.has(Pe(I)) || A.push(at(je.relationUnlinked, e, s, g, I));
    for (const I of y)
      v.has(Pe(I)) || A.push(at(je.relationLinked, e, s, g, I));
  }
  return A;
}
const ge = {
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
function yn(e) {
  return !0;
}
function qt(e) {
  return e.filter(yn);
}
const we = ["is_set", "is_empty"];
function Wt(e) {
  switch (e) {
    case "number":
    case "currency":
      return ["eq", "neq", "gt", "gte", "lt", "lte", "between", ...we];
    case "date":
      return ["before", "after", "between", ...we];
    case "boolean":
      return ["eq", ...we];
    case "select":
      return ["eq", "any_of", "neq", ...we];
    case "multi_select":
      return ["any_of", "eq", ...we];
    case "relation":
      return ["eq", ...we];
    default:
      return ["contains", "eq", "neq", ...we];
  }
}
function pn(e) {
  return Wt(e)[0];
}
function Ke(e, s) {
  return e.find((t) => t.attr === s);
}
let It = 0;
function Ut() {
  return It += 1, `fc_${It}_${Math.random().toString(36).slice(2, 8)}`;
}
function ct(e, s) {
  return ge[s].arity === "list" ? [] : e === "boolean" ? !0 : "";
}
function Rt(e) {
  const s = pn(e.data_type);
  return { id: Ut(), attr: e.attr, op: s, value: ct(e.data_type, s) };
}
function hn(e, s, t) {
  const a = t?.data_type || "text";
  return { ...e, op: s, value: ct(a, s), value2: void 0 };
}
function Qe(e) {
  return e == null ? !1 : typeof e == "string" ? e.trim() !== "" : Array.isArray(e) ? e.length > 0 : !0;
}
function zt(e) {
  const s = ge[e.op]?.arity;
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
function gn(e) {
  return e === null || ["string", "number", "boolean"].includes(typeof e);
}
function kn(e, s) {
  const t = [];
  for (const a of e) {
    if (!zt(a)) continue;
    const o = Ke(s, a.attr)?.data_type || "text", i = ge[a.op].arity;
    if (i === "none") {
      t.push({ attr: a.attr, op: a.op, value: null });
      continue;
    }
    if (i === "two") {
      t.push({ attr: a.attr, op: a.op, value: [fe(a.value, o), fe(a.value2, o)] });
      continue;
    }
    if (i === "list") {
      const p = Array.isArray(a.value) ? a.value : [a.value];
      t.push({ attr: a.attr, op: a.op, value: p.map(($) => fe($, o)) });
      continue;
    }
    t.push({ attr: a.attr, op: a.op, value: fe(a.value, o) });
  }
  return t;
}
function _n(e, s) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const a of e) {
    if (!a || typeof a.attr != "string" || typeof a.op != "string") throw new Error("Invalid saved-view filter");
    const o = a.op;
    if (!ge[o]) throw new Error("Unknown saved-view filter operator: " + a.op);
    const i = Ke(s, a.attr)?.data_type || "text", p = ge[o].arity, $ = { id: Ut(), attr: a.attr, op: o, value: ct(i, o) };
    if (p === "two" && Array.isArray(a.value))
      $.value = fe(a.value[0], i), $.value2 = fe(a.value[1], i);
    else if (p === "list") {
      if (!Array.isArray(a.value)) throw new Error("Saved-view list filter requires an array");
      const C = a.value;
      $.value = C.map((k) => fe(k, i)).filter(gn);
    } else p === "one" && ($.value = fe(a.value, i));
    t.push($);
  }
  return t;
}
function $n(e, s) {
  const t = e.toLowerCase();
  return qt(s).find(
    (a) => a.attr.toLowerCase() === t || (a.label || "").toLowerCase() === t || oe(a.attr).toLowerCase() === t
  );
}
function wn(e, s) {
  const t = [], a = [];
  for (const o of String(e || "").split(/\s+/)) {
    if (!o) continue;
    const i = /^([A-Za-z][\w]*):(.+)$/.exec(o), p = i ? $n(i[1], s) : void 0;
    i && p ? t.push({ attr: p.attr, op: "eq", value: fe(i[2], p.data_type) }) : a.push(o);
  }
  return { filters: t, text: a.join(" ") };
}
function qe(e, s) {
  return e == null || e === "" ? "" : typeof e == "boolean" ? e ? "Yes" : "No" : s?.data_type === "relation" ? _a(String(e)) : String(e);
}
function Cn(e, s) {
  const t = ge[e.op], a = s?.label || oe(e.attr);
  return t ? t.arity === "none" ? { field: a, op: t.label, value: "" } : t.arity === "two" ? { field: a, op: t.label, value: `${qe(e.value, s)} – ${qe(e.value2, s)}` } : t.arity === "list" ? { field: a, op: t.label, value: (Array.isArray(e.value) ? e.value : []).map((o) => qe(o, s)).join(", ") } : { field: a, op: t.label, value: qe(e.value, s) } : { field: a, op: e.op, value: "" };
}
const jn = { class: "crm-reference-input" }, Sn = {
  key: 0,
  class: "crm-reference-values",
  "aria-label": "Selected references"
}, In = ["aria-label", "onClick"], Rn = {
  key: 2,
  class: "crm-reference-compose"
}, xn = ["disabled"], Mn = ["value"], Vn = ["disabled", "placeholder", "aria-label", "onKeyup"], An = ["disabled"], Kt = /* @__PURE__ */ ie({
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
    const t = e, a = s, o = w(() => lt(t.modelValue)), i = N(""), p = N(""), $ = w(() => t.target.kind === "principal" ? t.target.kinds || [] : []), C = w(() => t.target.kind === "component" ? String(t.target.class || "") : ""), k = w(() => C.value || p.value || $.value[0] || "");
    function A(v) {
      if (t.cardinality === "many") {
        const b = o.value.filter((I) => !(I.kind === v.kind && I.type === v.type && I.id === v.id));
        a("update:modelValue", [...b, v]);
      } else a("update:modelValue", v);
    }
    function g(v) {
      if (!v) {
        t.cardinality === "one" && a("update:modelValue", void 0);
        return;
      }
      const b = String(t.target.object_type || v.object_type);
      A({ kind: "record", type: b, id: v.record_id, label: Ae(v, xe(t.attributes || [], b)) });
    }
    function c() {
      const v = i.value.trim(), b = k.value.trim();
      !v || !b || t.target.kind === "record" || (A({ kind: t.target.kind, type: b, id: v }), i.value = "");
    }
    function y(v) {
      const b = o.value.filter((I, D) => D !== v);
      a("update:modelValue", t.cardinality === "many" ? b : void 0);
    }
    return (v, b) => (l(), r("div", jn, [
      o.value.length ? (l(), r("div", Sn, [
        (l(!0), r(F, null, W(o.value, (I, D) => (l(), r("span", {
          key: `${I.kind}:${I.type}:${I.id}`,
          class: "crm-reference-chip"
        }, [
          n("span", null, d(I.label || h(oe)(I.id)), 1),
          n("small", null, d(h(oe)(I.type)), 1),
          e.disabled ? L("", !0) : (l(), r("button", {
            key: 0,
            type: "button",
            "aria-label": `Remove ${I.label || I.id}`,
            onClick: (O) => y(D)
          }, [
            j(h(V), { icon: "tabler:x" })
          ], 8, In))
        ]))), 128))
      ])) : L("", !0),
      e.target.kind === "record" && (e.cardinality === "many" || !o.value.length) ? (l(), ne(Ua, {
        key: 1,
        "crm-id": e.crmId,
        "object-type": e.target.object_type,
        attributes: e.attributes,
        disabled: e.disabled,
        "model-value": e.cardinality === "one" ? o.value[0]?.id : "",
        placeholder: `Search ${h(oe)(e.target.object_type || "records")}…`,
        onSelect: g
      }, null, 8, ["crm-id", "object-type", "attributes", "disabled", "model-value", "placeholder"])) : e.target.kind !== "record" && (e.cardinality === "many" || !o.value.length) ? (l(), r("div", Rn, [
        e.target.kind === "principal" && $.value.length > 1 ? We((l(), r("select", {
          key: 0,
          "onUpdate:modelValue": b[0] || (b[0] = (I) => p.value = I),
          class: "crm-input",
          disabled: e.disabled,
          "aria-label": "Principal type"
        }, [
          b[2] || (b[2] = n("option", { value: "" }, "Choose type…", -1)),
          (l(!0), r(F, null, W($.value, (I) => (l(), r("option", {
            key: I,
            value: I
          }, d(h(oe)(I)), 9, Mn))), 128))
        ], 8, xn)), [
          [pa, p.value]
        ]) : L("", !0),
        We(n("input", {
          "onUpdate:modelValue": b[1] || (b[1] = (I) => i.value = I),
          class: "crm-input",
          disabled: e.disabled,
          placeholder: e.target.kind === "component" ? "Component ID" : "Directory ID",
          "aria-label": e.target.kind === "component" ? "Component ID" : "Directory ID",
          onKeyup: Xe(Ye(c, ["prevent"]), ["enter"])
        }, null, 40, Vn), [
          [et, i.value]
        ]),
        n("button", {
          type: "button",
          class: "crm-button",
          disabled: e.disabled || !i.value.trim() || !k.value,
          onClick: c
        }, [
          j(h(V), { icon: "tabler:plus" }),
          b[3] || (b[3] = Y("Add", -1))
        ], 8, An)
      ])) : L("", !0)
    ]));
  }
}), Tn = { class: "crm-filterbar" }, Nn = ["aria-expanded", "aria-controls"], Ln = {
  key: 0,
  class: "crm-filter-count"
}, On = ["id"], En = {
  key: 0,
  class: "crm-filter-empty"
}, Dn = ["value", "onChange"], Fn = ["value"], Bn = ["value", "onChange"], Pn = ["value"], qn = {
  key: 0,
  class: "crm-filter-novalue"
}, Wn = ["value", "onChange"], Un = ["value", "onChange"], zn = ["value"], Kn = ["onChange"], Yn = ["value", "selected"], Hn = ["type", "value", "onInput"], Gn = ["type", "value", "onInput"], Qn = ["type", "value", "onInput"], Jn = ["onClick"], Zn = { class: "crm-filter-actions" }, Xn = { class: "crm-filter-chips" }, el = ["onClick"], tl = { class: "crm-filter-chip-field" }, al = { class: "crm-filter-chip-op" }, nl = {
  key: 0,
  class: "crm-filter-chip-value"
}, ll = /* @__PURE__ */ ie({
  __name: "CrmFilterBar",
  props: {
    crmId: {},
    fields: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: s }) {
    const t = e, a = s, o = N(!1), i = At(), p = w(() => qt(t.fields)), $ = w(() => t.modelValue.filter(zt)), C = w(() => $.value.length);
    function k(R) {
      return Ke(t.fields, R.attr);
    }
    function A(R) {
      return Wt(k(R)?.data_type || "text");
    }
    function g(R) {
      return k(R)?.config?.choices || [];
    }
    function c(R) {
      return Array.isArray(R) ? R.map(String) : [];
    }
    function y(R) {
      return Cn(R, k(R));
    }
    function v(R) {
      const x = k(R)?.data_type || "text", _ = ge[R.op].arity;
      return _ === "none" ? "none" : x === "boolean" ? "bool" : x === "select" || x === "multi_select" ? _ === "list" ? "choices-multi" : "choices-single" : x === "relation" ? "relation" : x === "number" || x === "currency" ? _ === "two" ? "number-range" : "number" : x === "date" ? _ === "two" ? "date-range" : "date" : "text";
    }
    function b(R) {
      a("update:modelValue", R);
    }
    function I(R, x) {
      b(t.modelValue.map((_) => _.id === R ? { ..._, ...x } : _));
    }
    function D(R, x) {
      const _ = Ke(t.fields, x);
      if (!_) return;
      const T = Rt(_);
      b(t.modelValue.map((E) => E.id === R ? { ...T, id: R } : E));
    }
    function O(R, x) {
      const _ = t.modelValue.find((T) => T.id === R);
      _ && I(R, hn(_, x, k(_)));
    }
    function z(R, x) {
      I(R, { value: x });
    }
    function K(R, x) {
      I(R, { value2: x });
    }
    function te(R, x) {
      const _ = x.target;
      I(R, { value: [..._.selectedOptions].map((T) => T.value) });
    }
    function Z() {
      const R = p.value[0];
      R && (b([...t.modelValue, Rt(R)]), o.value = !0);
    }
    function Q(R) {
      b(t.modelValue.filter((x) => x.id !== R));
    }
    function U() {
      b([]);
    }
    function J(R, x) {
      R.currentTarget.contains(R.relatedTarget) || x();
    }
    return (R, x) => (l(), r("div", Tn, [
      n("div", {
        class: "crm-filter-add",
        onFocusout: x[1] || (x[1] = (_) => J(_, () => o.value = !1))
      }, [
        n("button", {
          class: ee(["crm-button", { active: o.value || C.value > 0 }]),
          "aria-expanded": o.value,
          "aria-controls": h(i),
          onClick: x[0] || (x[0] = (_) => o.value = !o.value)
        }, [
          j(h(V), { icon: "tabler:filter" }),
          x[2] || (x[2] = Y("Filter", -1)),
          C.value ? (l(), r("b", Ln, d(C.value), 1)) : L("", !0)
        ], 10, Nn),
        o.value ? (l(), r("div", {
          key: 0,
          id: h(i),
          class: "crm-filter-menu",
          role: "group",
          "aria-label": "Filter conditions"
        }, [
          e.modelValue.length ? L("", !0) : (l(), r("div", En, "No conditions yet.")),
          (l(!0), r(F, null, W(e.modelValue, (_) => (l(), r("div", {
            key: _.id,
            class: "crm-filter-row"
          }, [
            n("select", {
              class: "crm-input",
              value: _.attr,
              "aria-label": "Filter field",
              onChange: (T) => D(_.id, T.target.value)
            }, [
              (l(!0), r(F, null, W(p.value, (T) => (l(), r("option", {
                key: T.attr,
                value: T.attr
              }, d(T.label || h(oe)(T.attr)), 9, Fn))), 128))
            ], 40, Dn),
            n("select", {
              class: "crm-input",
              value: _.op,
              "aria-label": "Filter operator",
              onChange: (T) => O(_.id, T.target.value)
            }, [
              (l(!0), r(F, null, W(A(_), (T) => (l(), r("option", {
                key: T,
                value: T
              }, d(h(ge)[T].label), 9, Pn))), 128))
            ], 40, Bn),
            v(_) === "none" ? (l(), r("span", qn)) : v(_) === "bool" ? (l(), r("select", {
              key: 1,
              class: "crm-input",
              value: String(_.value === !0),
              "aria-label": "Filter value",
              onChange: (T) => z(_.id, T.target.value === "true")
            }, [...x[3] || (x[3] = [
              n("option", { value: "true" }, "Yes", -1),
              n("option", { value: "false" }, "No", -1)
            ])], 40, Wn)) : v(_) === "choices-single" ? (l(), r("select", {
              key: 2,
              class: "crm-input",
              value: String(_.value ?? ""),
              "aria-label": "Filter value",
              onChange: (T) => z(_.id, T.target.value)
            }, [
              x[4] || (x[4] = n("option", {
                value: "",
                disabled: ""
              }, "Select…", -1)),
              (l(!0), r(F, null, W(g(_), (T) => (l(), r("option", {
                key: T,
                value: T
              }, d(T), 9, zn))), 128))
            ], 40, Un)) : v(_) === "choices-multi" ? (l(), r("select", {
              key: 3,
              class: "crm-input crm-multi",
              multiple: "",
              "aria-label": "Filter values",
              onChange: (T) => te(_.id, T)
            }, [
              (l(!0), r(F, null, W(g(_), (T) => (l(), r("option", {
                key: T,
                value: T,
                selected: c(_.value).includes(T)
              }, d(T), 9, Yn))), 128))
            ], 40, Kn)) : v(_) === "relation" && h(Te)(k(_)) ? (l(), ne(Kt, {
              key: 4,
              class: "crm-filter-relation",
              "crm-id": e.crmId,
              target: h(Te)(k(_)),
              cardinality: "one",
              "model-value": _.value,
              attributes: e.fields,
              "onUpdate:modelValue": (T) => z(_.id, T ?? "")
            }, null, 8, ["crm-id", "target", "model-value", "attributes", "onUpdate:modelValue"])) : v(_) === "number-range" || v(_) === "date-range" ? (l(), r(F, { key: 5 }, [
              n("input", {
                class: "crm-input",
                type: v(_) === "date-range" ? "date" : "number",
                value: _.value ?? "",
                "aria-label": "Filter range start",
                onInput: (T) => z(_.id, T.target.value)
              }, null, 40, Hn),
              x[5] || (x[5] = n("span", { class: "crm-filter-dash" }, "–", -1)),
              n("input", {
                class: "crm-input",
                type: v(_) === "date-range" ? "date" : "number",
                value: _.value2 ?? "",
                "aria-label": "Filter range end",
                onInput: (T) => K(_.id, T.target.value)
              }, null, 40, Gn)
            ], 64)) : (l(), r("input", {
              key: 6,
              class: "crm-input",
              type: v(_) === "number" ? "number" : v(_) === "date" ? "date" : "text",
              value: _.value ?? "",
              placeholder: "Value",
              "aria-label": "Filter value",
              onInput: (T) => z(_.id, T.target.value)
            }, null, 40, Qn)),
            n("button", {
              class: "crm-icon-button danger",
              title: "Remove condition",
              "aria-label": "Remove condition",
              onClick: (T) => Q(_.id)
            }, [
              j(h(V), { icon: "tabler:x" })
            ], 8, Jn)
          ]))), 128)),
          n("div", Zn, [
            n("button", {
              class: "crm-button",
              onClick: Z
            }, [
              j(h(V), { icon: "tabler:plus" }),
              x[6] || (x[6] = Y("Add condition", -1))
            ]),
            e.modelValue.length ? (l(), r("button", {
              key: 0,
              class: "crm-button danger-text",
              onClick: U
            }, "Clear all")) : L("", !0)
          ])
        ], 8, On)) : L("", !0)
      ], 32),
      n("div", Xn, [
        (l(!0), r(F, null, W($.value, (_) => (l(), r("button", {
          key: _.id,
          class: "crm-filter-chip",
          onClick: (T) => Q(_.id)
        }, [
          n("span", tl, d(y(_).field), 1),
          n("span", al, d(y(_).op), 1),
          y(_).value ? (l(), r("span", nl, d(y(_).value), 1)) : L("", !0),
          j(h(V), { icon: "tabler:x" })
        ], 8, el))), 128))
      ])
    ]));
  }
}), rl = {
  key: 0,
  class: "crm-rels"
}, ol = ["href"], sl = ["onClick"], il = {
  key: 2,
  class: "crm-rel plain"
}, cl = {
  key: 1,
  class: "crm-muted"
}, ul = {
  key: 1,
  class: "crm-muted",
  "aria-hidden": "true"
}, dl = {
  key: 2,
  class: "crm-struct"
}, vl = { class: "crm-struct-grid" }, ml = {
  key: 0,
  class: "crm-flag"
}, fl = {
  key: 1,
  class: "crm-flag-blank",
  "aria-hidden": "true"
}, bl = {
  key: 4,
  class: "crm-chips"
}, yl = ["href"], pl = ["href"], Le = /* @__PURE__ */ ie({
  __name: "ValueDisplay",
  props: {
    value: { type: [String, Number, Boolean, null, Array, Object], default: void 0 },
    attribute: { default: void 0 },
    compact: { type: Boolean },
    names: { default: void 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: s }) {
    const t = e, a = s, o = w(() => t.attribute?.data_type === "relation"), i = w(() => o.value ? rt(t.value, t.names, Te(t.attribute)) : []), p = w(() => t.attribute?.data_type === "boolean"), $ = w(() => ot(t.value, t.attribute)), C = w(() => Array.isArray(t.value) && t.value.every((y) => y === null || typeof y != "object")), k = w(() => Dt(t.value, t.attribute)), A = w(() => k.value ? Ft(t.value) : []), g = w(() => {
      const y = `${A.value.length} field${A.value.length === 1 ? "" : "s"}`, v = t.attribute?.label?.trim();
      return v ? `${v} — ${y}` : y;
    }), c = w(() => (!o.value && C.value ? t.value : t.attribute?.data_type === "select" && t.value ? [t.value] : []).map((v) => ({ key: String(v), label: $a(v) })));
    return (y, v) => o.value ? (l(), r("span", rl, [
      i.value.length ? (l(!0), r(F, { key: 0 }, W(i.value, (b) => (l(), r(F, {
        key: `${b.kind}:${b.type}:${b.id}`
      }, [
        b.href ? (l(), r("a", {
          key: 0,
          class: "crm-rel",
          href: b.href,
          target: "_blank",
          rel: "noopener"
        }, d(b.label), 9, ol)) : b.route ? (l(), r("button", {
          key: 1,
          type: "button",
          class: "crm-rel",
          onClick: Ye((I) => a("navigate", b.route), ["stop"])
        }, d(b.label), 9, sl)) : (l(), r("span", il, d(b.label), 1))
      ], 64))), 128)) : (l(), r("span", cl, "—"))
    ])) : k.value && e.compact ? (l(), r("span", ul, "—")) : k.value ? (l(), r("details", dl, [
      n("summary", null, d(g.value), 1),
      n("dl", vl, [
        (l(!0), r(F, null, W(A.value, (b) => (l(), r("div", {
          key: b.label
        }, [
          n("dt", null, d(b.label), 1),
          n("dd", null, d(b.text), 1)
        ]))), 128))
      ])
    ])) : p.value && e.compact ? (l(), r(F, { key: 3 }, [
      e.value === !0 ? (l(), r("span", ml, d(e.attribute?.label || "Yes"), 1)) : (l(), r("span", fl))
    ], 64)) : c.value.length ? (l(), r("span", bl, [
      (l(!0), r(F, null, W(c.value, (b) => (l(), r("span", {
        key: b.key,
        class: "crm-chip"
      }, d(b.label), 1))), 128))
    ])) : e.attribute?.data_type === "email" && e.value ? (l(), r("a", {
      key: 5,
      class: "crm-link",
      href: `mailto:${e.value}`
    }, d($.value), 9, yl)) : e.attribute?.data_type === "url" && e.value ? (l(), r("a", {
      key: 6,
      class: "crm-link",
      href: String(e.value),
      target: "_blank",
      rel: "noopener"
    }, d($.value), 9, pl)) : p.value && typeof e.value == "boolean" ? (l(), r("span", {
      key: 7,
      class: ee(["crm-boolean", { on: e.value === !0 }])
    }, [
      v[0] || (v[0] = n("span", null, null, -1)),
      Y(d($.value), 1)
    ], 2)) : (l(), r("span", {
      key: 8,
      class: ee({ "crm-muted": $.value === "—", "crm-value-compact": e.compact })
    }, d($.value), 3));
  }
}), hl = { class: "crm-field" }, gl = { class: "crm-field-label" }, kl = {
  key: 0,
  "aria-label": "required"
}, _l = {
  key: 0,
  class: "crm-field-help"
}, $l = ["value", "disabled"], wl = ["value"], Cl = ["value", "disabled"], jl = ["value"], Sl = {
  key: 3,
  class: "crm-switch"
}, Il = ["checked", "disabled"], Rl = {
  key: 5,
  class: "crm-inline-error",
  role: "alert"
}, xl = ["type", "value", "required", "min", "max", "minlength", "maxlength", "pattern", "disabled"], Ml = /* @__PURE__ */ ie({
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
    const t = e, a = s, o = w(() => t.attribute.config || {});
    function i(A) {
      const g = A.target;
      t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? a("update:modelValue", g.value === "" ? void 0 : Number(g.value)) : t.attribute.data_type === "datetime" ? a("update:modelValue", g.value === "" ? void 0 : `${g.value}:00`) : a("update:modelValue", g.value);
    }
    function p(A) {
      const g = A.target;
      a("update:modelValue", [...g.selectedOptions].map((c) => c.value));
    }
    const $ = w(() => Te(t.attribute)), C = w(() => t.attribute.data_type === "email" ? "email" : t.attribute.data_type === "url" ? "url" : t.attribute.data_type === "date" ? "date" : t.attribute.data_type === "time" ? "time" : t.attribute.data_type === "datetime" ? "datetime-local" : t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? "number" : "text"), k = w(() => t.attribute.data_type === "datetime" && typeof t.modelValue == "string" ? t.modelValue.slice(0, 16) : t.modelValue ?? "");
    return (A, g) => (l(), r("label", hl, [
      n("span", gl, [
        Y(d(e.attribute.label || e.attribute.attr), 1),
        o.value.required ? (l(), r("b", kl, "*")) : L("", !0)
      ]),
      o.value.help || o.value.description ? (l(), r("span", _l, d(o.value.help || o.value.description), 1)) : L("", !0),
      e.attribute.data_type === "select" ? (l(), r("select", {
        key: 1,
        class: "crm-input",
        value: e.modelValue ?? "",
        disabled: e.disabled,
        onChange: i
      }, [
        g[2] || (g[2] = n("option", { value: "" }, "Select…", -1)),
        (l(!0), r(F, null, W(o.value.choices || [], (c) => (l(), r("option", {
          key: c,
          value: c
        }, d(c), 9, wl))), 128))
      ], 40, $l)) : e.attribute.data_type === "multi_select" ? (l(), r("select", {
        key: 2,
        class: "crm-input crm-multi",
        multiple: "",
        value: Array.isArray(e.modelValue) ? e.modelValue : [],
        disabled: e.disabled,
        onChange: p
      }, [
        (l(!0), r(F, null, W(o.value.choices || [], (c) => (l(), r("option", {
          key: c,
          value: c
        }, d(c), 9, jl))), 128))
      ], 40, Cl)) : e.attribute.data_type === "boolean" ? (l(), r("label", Sl, [
        n("input", {
          type: "checkbox",
          checked: e.modelValue === !0,
          disabled: e.disabled,
          onChange: g[0] || (g[0] = (c) => a("update:modelValue", c.target.checked))
        }, null, 40, Il),
        g[3] || (g[3] = n("span", null, null, -1)),
        n("em", null, d(e.modelValue === !0 ? "Yes" : "No"), 1)
      ])) : e.attribute.data_type === "relation" && $.value ? (l(), ne(Kt, {
        key: 4,
        "crm-id": e.crmId,
        target: $.value,
        cardinality: o.value.cardinality === "many" ? "many" : "one",
        "model-value": e.modelValue,
        attributes: e.attributes,
        disabled: e.disabled,
        "onUpdate:modelValue": g[1] || (g[1] = (c) => a("update:modelValue", c))
      }, null, 8, ["crm-id", "target", "cardinality", "model-value", "attributes", "disabled"])) : e.attribute.data_type === "relation" ? (l(), r("span", Rl, "This relation has no typed target.")) : (l(), r("input", {
        key: 6,
        class: "crm-input",
        type: C.value,
        value: k.value,
        placeholder: "",
        required: o.value.required,
        min: o.value.min,
        max: o.value.max,
        minlength: o.value.min_length,
        maxlength: o.value.max_length,
        pattern: o.value.pattern,
        disabled: e.disabled,
        onInput: i
      }, null, 40, xl))
    ]));
  }
}), Vl = { class: "crm-dialog-head" }, Al = {
  key: 0,
  class: "crm-inline-error",
  role: "alert"
}, Tl = { class: "crm-dialog-foot" }, Nl = ["disabled"], Ll = ["disabled"], Yt = /* @__PURE__ */ ie({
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
    const t = e, a = s, o = ha({ ...t.record?.values || {} }), i = N(""), p = () => a("close"), $ = { content: { class: "crm-dialog-content" } }, C = w(() => t.attributes.filter((g) => Bt(g).form !== !1));
    function k(g, c) {
      c === void 0 || c === "" ? delete o[g] : o[g] = c;
    }
    function A() {
      const g = C.value.find((c) => c.config?.required && (o[c.attr] === void 0 || o[c.attr] === ""));
      if (g) {
        i.value = `${g.label || g.attr} is required.`;
        return;
      }
      i.value = "", a("save", { ...o });
    }
    return (g, c) => (l(), ne(h(za), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: $,
      "aria-label": e.title,
      "onUpdate:visible": c[0] || (c[0] = (y) => {
        y || p();
      })
    }, {
      default: Tt(() => [
        n("header", Vl, [
          n("div", null, [
            n("h2", null, d(e.title), 1),
            c[1] || (c[1] = n("p", null, "Fields follow this object’s CRM schema.", -1))
          ]),
          n("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: p
          }, [
            j(h(V), { icon: "tabler:x" })
          ])
        ]),
        n("form", {
          class: "crm-dialog-body crm-form-grid crm-record-form",
          onSubmit: Ye(A, ["prevent"])
        }, [
          (l(!0), r(F, null, W(C.value, (y) => (l(), ne(Ml, {
            key: y.attr,
            class: ee(`crm-field-span-${h(wa)(y)}`),
            "crm-id": e.crmId,
            attribute: y,
            attributes: e.schema,
            "model-value": o[y.attr],
            "onUpdate:modelValue": (v) => k(y.attr, v)
          }, null, 8, ["class", "crm-id", "attribute", "attributes", "model-value", "onUpdate:modelValue"]))), 128))
        ], 32),
        i.value ? (l(), r("div", Al, d(i.value), 1)) : L("", !0),
        n("footer", Tl, [
          n("button", {
            type: "button",
            class: "crm-button",
            disabled: e.saving,
            onClick: p
          }, "Cancel", 8, Nl),
          n("button", {
            type: "button",
            class: "crm-button primary",
            disabled: e.saving,
            onClick: A
          }, [
            j(h(V), {
              icon: e.saving ? "tabler:loader-2" : "tabler:check",
              class: ee({ spin: e.saving })
            }, null, 8, ["icon", "class"]),
            Y(d(e.saving ? "Saving…" : "Save"), 1)
          ], 8, Ll)
        ])
      ]),
      _: 1
    }, 8, ["aria-label"]));
  }
}), Ol = { class: "crm-page" }, El = { class: "crm-page-head" }, Dl = { class: "crm-page-title" }, Fl = { class: "crm-page-actions" }, Bl = {
  key: 0,
  class: "crm-search crm-command"
}, Pl = ["placeholder"], ql = {
  key: 0,
  class: "crm-command-scoped",
  title: "Typed scope tokens are applied as filters"
}, Wl = ["title"], Ul = ["aria-expanded", "aria-controls"], zl = ["id"], Kl = ["checked", "disabled", "onChange"], Yl = {
  class: "crm-segment",
  "aria-label": "View layout"
}, Hl = ["aria-pressed"], Gl = ["aria-pressed"], Ql = ["aria-pressed"], Jl = {
  class: "crm-viewsbar",
  role: "tablist",
  "aria-label": "Saved views"
}, Zl = ["aria-selected"], Xl = ["aria-selected", "onClick"], er = { class: "crm-vtab-save" }, tr = ["disabled"], ar = {
  key: 0,
  class: "crm-state"
}, nr = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, lr = { class: "crm-table-wrap" }, rr = { class: "crm-table" }, or = ["onClick"], sr = ["onClick"], ir = { class: "crm-avatar" }, cr = {
  key: 1,
  class: "crm-cell"
}, ur = ["aria-label", "onClick"], dr = {
  key: 0,
  class: "crm-empty"
}, vr = { class: "crm-empty-icon" }, mr = {
  key: 0,
  class: "crm-gridfoot"
}, fr = { class: "crm-mono" }, br = ["disabled"], yr = { class: "crm-foot-meta" }, pr = { class: "crm-mono" }, hr = {
  key: 3,
  class: "crm-board"
}, gr = ["onDrop"], kr = { class: "crm-board-cards" }, _r = ["draggable", "onDragstart", "onClick"], $r = { class: "crm-avatar" }, wr = { key: 0 }, Cr = { key: 0 }, jr = ["onClick"], Sr = {
  key: 4,
  class: "crm-feed"
}, Ir = { class: "crm-activity-icon" }, Rr = ["onClick"], xr = ["datetime"], Mr = {
  key: 0,
  class: "crm-empty"
}, Vr = { class: "crm-empty-icon" }, Ie = 50, Je = 30, Ar = /* @__PURE__ */ ie({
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
    const t = ["updated_at", "created_at", "record_id"], a = e, o = s, i = N([]), p = N({}), $ = N([]), C = N({}), k = N("table"), A = N(""), g = N(""), c = N([]), y = N(!0), v = N(!1), b = N(""), I = N(!1), D = N(!1), O = N(!1), z = At(), K = N(!1), te = N(""), Z = N(""), Q = N([]), U = N({ attr: "", dir: "asc" }), J = N([]), R = N(0), x = N(0), _ = N(0);
    let T = {};
    const E = w(() => xe(a.attributes, a.object.type)), S = w(() => st(E.value)), q = w(() => Ca(E.value)), de = w(() => [...a.views.filter((m) => m.object_type === a.object.type), ...Q.value]), me = w(() => [...kn(J.value, E.value), ...c.value]), H = w(() => ja(a.pipelines, a.object)), be = w(() => Object.fromEntries(E.value.map((m) => [m.attr, m]))), ke = w(() => new Set(E.value.map((m) => m.attr))), De = w(() => a.views.find((m) => m.object_type === a.object.type && (m.layout === "table" || !m.layout) && Array.isArray(m.spec?.columns) && (m.spec?.columns?.length || 0) > 0)), He = w(() => {
      const m = De.value?.spec?.columns?.filter((u) => ke.value.has(u));
      return m && m.length ? m : Sa(E.value);
    }), P = N(null), M = w(() => {
      const m = P.value ? P.value.filter((u) => ke.value.has(u)) : [];
      return m.length ? m : He.value;
    }), X = w(() => Object.fromEntries(i.value.map((m) => [m.record_id, m]))), ye = w(() => me.value.length > 0 || g.value.trim() !== ""), Se = w(() => i.value.length), Fe = w(() => Se.value < R.value), Xt = w(() => Object.values(C.value).reduce((m, u) => m + u.total, 0)), vt = w(() => {
      const m = (u) => u === 1 ? he(a.object).toLowerCase() : a.object.label.toLowerCase();
      return k.value === "board" ? `${Xt.value} in ${H.value?.label || "pipeline"}` : ye.value ? `${R.value} of ${x.value} ${m(R.value)}` : `${x.value} ${m(x.value)}`;
    }), ea = w(() => `${Se.value ? 1 : 0}–${Se.value} of ${R.value}`);
    function mt() {
      const u = (T[a.crmId] || {})[a.object.type];
      return u && typeof u == "object" ? u : {};
    }
    async function Ge(m) {
      const u = { ...T[a.crmId] || {} };
      u[a.object.type] = { ...mt(), ...m }, T = { ...T, [a.crmId]: u }, await Aa(T);
    }
    async function ft(m) {
      try {
        await Ge(m);
      } catch (u) {
        ae.toast({ severity: "error", summary: "Could not save view preferences", detail: re(u, "Profile write failed.") });
      }
    }
    function ta(m) {
      if (m === S.value?.attr) return;
      const u = P.value ? [...P.value] : [...M.value], f = u.indexOf(m);
      f >= 0 ? u.splice(f, 1) : u.push(m), P.value = u, ft({ columns: u });
    }
    function aa(m) {
      m.currentTarget.contains(m.relatedTarget) || (O.value = !1);
    }
    function bt(m) {
      if (!m) return "";
      for (const u of q.value) {
        const f = m.values[u.attr];
        if (!(f == null || f === "")) {
          if (u.data_type === "relation") {
            const B = rt(f, p.value, u.config?.target);
            if (B.length) return B.map((G) => G.label).join(", ");
          }
          return ot(f, u);
        }
      }
      return "";
    }
    function _e(m, u = "") {
      return m ? Ae(m, E.value) : u;
    }
    async function Be(m, u) {
      ze(m, a.object.type, u, a.attributes);
      const f = E.value.filter((G) => G.data_type === "relation"), B = /* @__PURE__ */ new Set();
      for (const G of m) for (const ue of f) for (const se of Va(G.values[ue.attr])) u[se] || B.add(se);
      B.size && ze(await Re(a.crmId, [...B]), "", u, a.attributes);
    }
    async function ce(m = {}) {
      const u = m.background ? Math.max(Ie, i.value.length) : Ie;
      m.background || (y.value = !0, b.value = "", _.value = 0);
      try {
        const [f, B, G] = await Promise.all([
          $t(a.crmId, a.object.type, { filters: me.value, sort: U.value.attr ? U.value : void 0, search: g.value, limit: u, offset: 0 }),
          Ot(a.crmId, a.object.type),
          tt(a.crmId, void 0, 100)
        ]);
        i.value = f.rows, R.value = f.total, x.value = B, $.value = G, _.value = Math.max(0, f.rows.length - Ie), b.value = "";
        const ue = {};
        await Be(f.rows, ue), p.value = ue, k.value === "board" && await yt();
      } catch (f) {
        m.background || (b.value = re(f, `${a.object.label} could not load.`));
      } finally {
        m.background || (y.value = !1);
      }
    }
    async function na() {
      if (!(v.value || !Fe.value)) {
        v.value = !0;
        try {
          _.value += Ie;
          const m = await $t(a.crmId, a.object.type, { filters: me.value, sort: U.value.attr ? U.value : void 0, search: g.value, limit: Ie, offset: _.value });
          i.value = [...i.value, ...m.rows], R.value = m.total;
          const u = { ...p.value };
          await Be(m.rows, u), p.value = u;
        } catch (m) {
          ae.toast({ severity: "error", summary: "Could not load more", detail: re(m, "CRM query failed.") });
        } finally {
          v.value = !1;
        }
      }
    }
    async function yt() {
      if (!H.value) {
        C.value = {};
        return;
      }
      const m = await wt(a.crmId, H.value.collection_id, { limit: Je, offset: 0 }), u = Object.values(m).flatMap((se) => se.records.map(($e) => $e.record_id)), f = u.length ? await Re(a.crmId, u) : [], B = Object.fromEntries(f.map((se) => [se.record_id, se])), G = {};
      for (const se of _t(H.value)) {
        const $e = m[se.stage_id] || { records: [], total: 0 };
        G[se.stage_id] = { rows: $e.records.map((pe) => B[pe.record_id]).filter(Boolean), total: $e.total };
      }
      const ue = { ...p.value };
      await Be(f, ue), C.value = G, p.value = ue;
    }
    async function la(m) {
      const u = C.value[m.stage_id];
      if (!H.value || !u || u.rows.length >= u.total) return;
      const f = await wt(a.crmId, H.value.collection_id, { limit: Je, offset: u.rows.length }), B = (f[m.stage_id]?.records || []).map((pe) => pe.record_id), G = B.length ? await Re(a.crmId, B) : [], ue = Object.fromEntries(G.map((pe) => [pe.record_id, pe])), se = B.map((pe) => ue[pe]).filter(Boolean), $e = { ...p.value };
      await Be(se, $e), C.value = { ...C.value, [m.stage_id]: { rows: [...u.rows, ...se], total: f[m.stage_id]?.total || u.total } }, p.value = $e;
    }
    function ra(m) {
      U.value = { attr: m, dir: U.value.attr === m && U.value.dir === "asc" ? "desc" : "asc" }, ft({ sort: U.value }), ce();
    }
    async function oa(m) {
      D.value = !0;
      const u = Ra(a.object.type);
      try {
        await Ue(a.crmId, fn(u, a.object.type, E.value, m)), ae.toast({ severity: "success", summary: `${he(a.object)} created`, detail: Ae({ record_id: u, values: m }, E.value) }), I.value = !1, await ce(), o("navigate", Ce(a.object.type, u));
      } catch (f) {
        ae.toast({ severity: "error", summary: "Could not create record", detail: re(f, "CRM write failed.") });
      } finally {
        D.value = !1;
      }
    }
    async function sa(m, u) {
      if (!H.value) return;
      const f = Object.entries(C.value).find(([, B]) => B.rows.some((G) => G.record_id === m.record_id))?.[0];
      if (f !== u.stage_id)
        try {
          await Ue(a.crmId, [{ type: je.membershipSet, body: { collection_id: H.value.collection_id, record_id: m.record_id, stage_id: u.stage_id, position: (C.value[u.stage_id]?.total || 0) + 1, ...f ? { from_stage_id: f } : {} } }]), ae.toast({ severity: "success", summary: "Stage updated", detail: _e(m) }), await ce();
        } catch (B) {
          ae.toast({ severity: "error", summary: "Could not move record", detail: re(B, "CRM write failed.") });
        }
    }
    function ia(m) {
      return String(m.payload?.title || m.activity_type || "Activity");
    }
    function ca(m) {
      Z.value = m.view_id, A.value = "", c.value = [], g.value = "", J.value = m.layout === "board" ? [] : _n(m.spec?.filters, E.value);
      const u = Array.isArray(m.spec?.columns) ? m.spec.columns.filter((f) => ke.value.has(f)) : [];
      u.length && (P.value = u.slice(), Ge({ columns: u })), m.spec?.sort?.attr && (U.value = { attr: m.spec.sort.attr, dir: m.spec.sort.dir === "desc" ? "desc" : "asc" }), m.layout === "board" && H.value ? k.value = "board" : m.layout === "timeline" ? k.value = "timeline" : k.value = "table", ce();
    }
    function ua() {
      Z.value = "", J.value = [], A.value = "", c.value = [], g.value = "", ce();
    }
    function pt() {
      const m = te.value.trim();
      m && (da(m), te.value = "", K.value = !1);
    }
    async function da(m) {
      const u = `private:${a.object.type}:${xa(m) || "view"}`, f = k.value === "board" ? { columns: M.value, sort: U.value } : { filters: me.value, columns: M.value, sort: U.value }, B = { view_id: u, object_type: a.object.type, name: m, layout: k.value, spec: f };
      k.value === "board" && H.value && (B.collection_id = H.value.collection_id);
      try {
        const G = [...Q.value.filter((ue) => ue.view_id !== u), B];
        Q.value = G, await Ge({ views: G }), ae.toast({ severity: "success", summary: "View saved", detail: m });
      } catch (G) {
        ae.toast({ severity: "error", summary: "Could not save view", detail: re(G, "CRM write failed.") });
      }
    }
    async function ht() {
      try {
        T = await Ma();
      } catch (f) {
        T = {}, ae.toast({ severity: "error", summary: "Could not load view preferences", detail: re(f, "Profile read failed.") });
      }
      const m = mt();
      Q.value = Array.isArray(m.views) ? m.views.filter((f) => f && f.object_type === a.object.type && f.view_id.startsWith(`private:${a.object.type}:`)) : [], Array.isArray(m.columns) && m.columns.length && (P.value = m.columns.slice());
      const u = De.value?.spec?.sort;
      m.sort?.attr ? U.value = { attr: m.sort.attr, dir: m.sort.dir === "desc" ? "desc" : "asc" } : u?.attr && (ke.value.has(u.attr) || t.includes(u.attr)) ? U.value = { attr: u.attr, dir: u.dir === "desc" ? "desc" : "asc" } : U.value = { attr: S.value?.attr || "", dir: "asc" };
    }
    function va() {
      const { filters: m, text: u } = wn(A.value, E.value);
      c.value = m, g.value = u;
    }
    function ma() {
      va(), ce();
    }
    ve(() => k.value, (m) => {
      m === "board" && yt();
    }), ve(() => a.object.type, async () => {
      k.value = "table", A.value = "", g.value = "", c.value = [], O.value = !1, J.value = [], P.value = null, Z.value = "", await ht(), await ce();
    }), ve(() => JSON.stringify(me.value), () => ce()), ve(() => a.revision, () => {
      ce({ background: !0 });
    });
    let Me;
    return ve(A, () => {
      Me && clearTimeout(Me), Me = setTimeout(ma, 250);
    }), Nt(() => {
      Me && clearTimeout(Me);
    }), Oe(async () => {
      await ht(), await ce();
    }), (m, u) => (l(), r("section", Ol, [
      n("header", El, [
        n("div", Dl, [
          u[16] || (u[16] = n("span", { class: "crm-eyebrow" }, "Records", -1)),
          n("h1", null, d(e.object.label), 1)
        ]),
        n("div", Fl, [
          k.value !== "board" ? (l(), r("label", Bl, [
            j(h(V), { icon: "tabler:search" }),
            We(n("input", {
              "onUpdate:modelValue": u[0] || (u[0] = (f) => A.value = f),
              type: "search",
              placeholder: `Search ${e.object.label.toLowerCase()} · attr:value…`,
              "aria-label": "Search and scope"
            }, null, 8, Pl), [
              [et, A.value]
            ]),
            c.value.length ? (l(), r("kbd", ql, d(c.value.length) + " scoped", 1)) : L("", !0)
          ])) : L("", !0),
          k.value !== "board" ? (l(), ne(ll, {
            key: 1,
            modelValue: J.value,
            "onUpdate:modelValue": u[1] || (u[1] = (f) => J.value = f),
            "crm-id": e.crmId,
            fields: E.value
          }, null, 8, ["modelValue", "crm-id", "fields"])) : L("", !0),
          n("span", {
            class: "crm-count",
            title: vt.value
          }, d(vt.value), 9, Wl),
          k.value === "table" ? (l(), r("div", {
            key: 2,
            class: "crm-colpicker",
            onFocusout: aa
          }, [
            n("button", {
              class: ee(["crm-icon-button", { active: O.value }]),
              title: "Columns",
              "aria-label": "Columns",
              "aria-expanded": O.value,
              "aria-controls": h(z),
              onClick: u[2] || (u[2] = (f) => O.value = !O.value)
            }, [
              j(h(V), { icon: "tabler:columns-3" })
            ], 10, Ul),
            O.value ? (l(), r("div", {
              key: 0,
              id: h(z),
              class: "crm-colmenu",
              role: "group",
              "aria-label": "Visible columns"
            }, [
              u[17] || (u[17] = n("span", { class: "crm-colmenu-label" }, "Columns", -1)),
              (l(!0), r(F, null, W(E.value, (f) => (l(), r("label", {
                key: f.attr,
                class: "crm-colopt"
              }, [
                n("input", {
                  type: "checkbox",
                  checked: M.value.includes(f.attr),
                  disabled: f.attr === S.value?.attr,
                  onChange: (B) => ta(f.attr)
                }, null, 40, Kl),
                n("span", null, d(f.label || f.attr), 1)
              ]))), 128))
            ], 8, zl)) : L("", !0)
          ], 32)) : L("", !0),
          n("div", Yl, [
            n("button", {
              class: ee({ active: k.value === "table" }),
              "aria-label": "Table view",
              "aria-pressed": k.value === "table",
              onClick: u[3] || (u[3] = (f) => k.value = "table")
            }, [
              j(h(V), { icon: "tabler:table" })
            ], 10, Hl),
            H.value ? (l(), r("button", {
              key: 0,
              class: ee({ active: k.value === "board" }),
              "aria-label": "Board view",
              "aria-pressed": k.value === "board",
              onClick: u[4] || (u[4] = (f) => k.value = "board")
            }, [
              j(h(V), { icon: "tabler:layout-kanban" })
            ], 10, Gl)) : L("", !0),
            n("button", {
              class: ee({ active: k.value === "timeline" }),
              "aria-label": "Timeline view",
              "aria-pressed": k.value === "timeline",
              onClick: u[5] || (u[5] = (f) => k.value = "timeline")
            }, [
              j(h(V), { icon: "tabler:timeline-event" })
            ], 10, Ql)
          ]),
          e.canWrite ? (l(), r("button", {
            key: 3,
            class: "crm-button primary",
            onClick: u[6] || (u[6] = (f) => I.value = !0)
          }, [
            j(h(V), { icon: "tabler:plus" }),
            Y("New " + d(h(he)(e.object)), 1)
          ])) : L("", !0)
        ])
      ]),
      n("div", Jl, [
        n("button", {
          class: ee(["crm-vtab", { active: !Z.value }]),
          role: "tab",
          "aria-selected": !Z.value,
          onClick: ua
        }, "All " + d(e.object.label.toLowerCase()), 11, Zl),
        (l(!0), r(F, null, W(de.value, (f) => (l(), r("button", {
          key: f.view_id,
          class: ee(["crm-vtab", { active: Z.value === f.view_id }]),
          role: "tab",
          "aria-selected": Z.value === f.view_id,
          onClick: (B) => ca(f)
        }, d(f.name), 11, Xl))), 128)),
        n("div", er, [
          K.value ? (l(), r(F, { key: 1 }, [
            We(n("input", {
              "onUpdate:modelValue": u[8] || (u[8] = (f) => te.value = f),
              class: "crm-input",
              placeholder: "Name this view",
              "aria-label": "View name",
              onKeyup: [
                Xe(pt, ["enter"]),
                u[9] || (u[9] = Xe((f) => K.value = !1, ["esc"]))
              ]
            }, null, 544), [
              [et, te.value]
            ]),
            n("button", {
              class: "crm-button primary small",
              disabled: !te.value.trim(),
              onClick: pt
            }, [
              j(h(V), { icon: "tabler:device-floppy" }),
              u[19] || (u[19] = Y("Save", -1))
            ], 8, tr),
            n("button", {
              class: "crm-button small",
              onClick: u[10] || (u[10] = (f) => K.value = !1)
            }, "Cancel")
          ], 64)) : (l(), r("button", {
            key: 0,
            class: "crm-vtab add",
            onClick: u[7] || (u[7] = (f) => K.value = !0)
          }, [
            j(h(V), { icon: "tabler:plus" }),
            u[18] || (u[18] = Y("Save view", -1))
          ]))
        ])
      ]),
      y.value ? (l(), r("div", ar, [
        j(h(V), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        Y(" Loading " + d(e.object.label.toLowerCase()) + "…", 1)
      ])) : b.value ? (l(), r("div", nr, [
        j(h(V), { icon: "tabler:alert-circle" }),
        n("div", null, [
          n("strong", null, d(e.object.label) + " could not load", 1),
          n("span", null, d(b.value), 1)
        ]),
        n("button", {
          class: "crm-button",
          onClick: u[11] || (u[11] = (f) => ce())
        }, "Try again")
      ])) : k.value === "table" ? (l(), r(F, { key: 2 }, [
        n("div", lr, [
          n("table", rr, [
            n("thead", null, [
              n("tr", null, [
                (l(!0), r(F, null, W(M.value, (f) => (l(), r("th", { key: f }, [
                  n("button", {
                    onClick: (B) => ra(f)
                  }, [
                    Y(d(be.value[f]?.label || f), 1),
                    U.value.attr === f ? (l(), ne(h(V), {
                      key: 0,
                      icon: U.value.dir === "asc" ? "tabler:chevron-up" : "tabler:chevron-down"
                    }, null, 8, ["icon"])) : L("", !0)
                  ], 8, or)
                ]))), 128)),
                u[20] || (u[20] = n("th", { "aria-label": "Open" }, null, -1))
              ])
            ]),
            n("tbody", null, [
              (l(!0), r(F, null, W(i.value, (f) => (l(), r("tr", {
                key: f.record_id
              }, [
                (l(!0), r(F, null, W(M.value, (B) => (l(), r("td", { key: B }, [
                  B === S.value?.attr ? (l(), r("button", {
                    key: 0,
                    type: "button",
                    class: "crm-name-cell crm-row-link",
                    onClick: (G) => o("navigate", h(Ce)(e.object.type, f.record_id))
                  }, [
                    n("span", ir, d(h(Ne)(_e(f))), 1),
                    n("strong", null, d(_e(f)), 1)
                  ], 8, sr)) : (l(), r("span", cr, [
                    j(Le, {
                      value: f.values[B],
                      attribute: be.value[B],
                      names: p.value,
                      compact: "",
                      onNavigate: u[12] || (u[12] = (G) => o("navigate", G))
                    }, null, 8, ["value", "attribute", "names"])
                  ]))
                ]))), 128)),
                n("td", null, [
                  n("button", {
                    type: "button",
                    class: "crm-row-open",
                    "aria-label": `Open ${_e(f)}`,
                    onClick: (B) => o("navigate", h(Ce)(e.object.type, f.record_id))
                  }, [
                    j(h(V), {
                      icon: "tabler:chevron-right",
                      class: "crm-row-arrow"
                    })
                  ], 8, ur)
                ])
              ]))), 128))
            ])
          ]),
          i.value.length ? L("", !0) : (l(), r("div", dr, [
            n("span", vr, [
              j(h(V), { icon: "tabler:address-book-off" })
            ]),
            n("h2", null, d(ye.value ? "No matching records" : `No ${e.object.label.toLowerCase()} yet`), 1),
            n("p", null, d(ye.value ? "Try a different search or clear the filters." : `Create the first ${h(he)(e.object).toLowerCase()} to get started.`), 1),
            !ye.value && e.canWrite ? (l(), r("button", {
              key: 0,
              class: "crm-button primary",
              onClick: u[13] || (u[13] = (f) => I.value = !0)
            }, [
              j(h(V), { icon: "tabler:plus" }),
              Y("New " + d(h(he)(e.object)), 1)
            ])) : L("", !0)
          ]))
        ]),
        i.value.length ? (l(), r("footer", mr, [
          n("span", fr, d(ea.value), 1),
          Fe.value ? (l(), r("button", {
            key: 0,
            class: "crm-button",
            disabled: v.value,
            onClick: na
          }, [
            v.value ? (l(), ne(h(V), {
              key: 0,
              icon: "tabler:loader-2",
              class: "spin"
            })) : L("", !0),
            Y("Load " + d(Math.min(Ie, R.value - Se.value)) + " more", 1)
          ], 8, br)) : L("", !0),
          u[22] || (u[22] = n("span", { class: "crm-grow" }, null, -1)),
          n("span", yr, [
            u[21] || (u[21] = Y("sorted by ", -1)),
            n("span", pr, d(U.value.attr) + " " + d(U.value.dir), 1)
          ])
        ])) : L("", !0)
      ], 64)) : k.value === "board" && H.value ? (l(), r("div", hr, [
        (l(!0), r(F, null, W(h(_t)(H.value), (f) => (l(), r("section", {
          key: f.stage_id,
          class: "crm-board-column",
          onDragover: u[14] || (u[14] = Ye(() => {
          }, ["prevent"])),
          onDrop: (B) => e.canWrite && B.dataTransfer?.getData("text/plain") && X.value[B.dataTransfer.getData("text/plain")] && sa(X.value[B.dataTransfer.getData("text/plain")], f)
        }, [
          n("header", null, [
            n("span", null, d(f.label), 1),
            n("b", null, d(C.value[f.stage_id]?.total ?? 0), 1)
          ]),
          n("div", kr, [
            (l(!0), r(F, null, W(C.value[f.stage_id]?.rows || [], (B) => (l(), r("button", {
              key: B.record_id,
              class: "crm-board-card",
              draggable: e.canWrite,
              onDragstart: (G) => e.canWrite && G.dataTransfer?.setData("text/plain", B.record_id),
              onClick: (G) => o("navigate", h(Ce)(e.object.type, B.record_id))
            }, [
              n("span", $r, d(h(Ne)(_e(B))), 1),
              n("span", null, [
                n("strong", null, d(_e(B)), 1),
                bt(B) ? (l(), r("small", wr, d(bt(B)), 1)) : L("", !0)
              ])
            ], 40, _r))), 128)),
            (C.value[f.stage_id]?.rows || []).length ? (C.value[f.stage_id]?.total ?? 0) > (C.value[f.stage_id]?.rows.length ?? 0) ? (l(), r("button", {
              key: 1,
              class: "crm-button ghost small crm-lane-more",
              onClick: (B) => la(f)
            }, "Load " + d(Math.min(Je, (C.value[f.stage_id]?.total ?? 0) - (C.value[f.stage_id]?.rows.length ?? 0))) + " more", 9, jr)) : L("", !0) : (l(), r("p", Cr, "No records in " + d(f.label), 1))
          ])
        ], 40, gr))), 128))
      ])) : (l(), r("div", Sr, [
        (l(!0), r(F, null, W($.value, (f) => (l(), r("article", {
          key: f.activity_id,
          class: "crm-feed-item"
        }, [
          n("span", Ir, [
            j(h(V), {
              icon: f.activity_type === "call" ? "tabler:phone" : f.activity_type === "email" ? "tabler:mail" : f.activity_type === "meeting" ? "tabler:calendar" : "tabler:note"
            }, null, 8, ["icon"])
          ]),
          n("div", null, [
            n("strong", null, d(ia(f)), 1),
            n("p", null, [
              f.record_id && X.value[f.record_id] ? (l(), r("button", {
                key: 0,
                onClick: (B) => o("navigate", h(Ce)(e.object.type, f.record_id))
              }, d(_e(X.value[f.record_id], f.record_id)), 9, Rr)) : L("", !0),
              n("span", null, d(f.activity_type), 1)
            ])
          ]),
          n("time", {
            datetime: f.occurred_at
          }, d(h(Ia)(f.occurred_at)), 9, xr)
        ]))), 128)),
        $.value.length ? L("", !0) : (l(), r("div", Mr, [
          n("span", Vr, [
            j(h(V), { icon: "tabler:timeline-event" })
          ]),
          u[23] || (u[23] = n("h2", null, "No activity yet", -1)),
          u[24] || (u[24] = n("p", null, "Calls, emails, meetings, and notes will appear here.", -1))
        ]))
      ])),
      I.value ? (l(), ne(Yt, {
        key: 5,
        "crm-id": e.crmId,
        title: `New ${h(he)(e.object)}`,
        attributes: E.value,
        schema: e.attributes,
        saving: D.value,
        onClose: u[15] || (u[15] = (f) => I.value = !1),
        onSave: oa
      }, null, 8, ["crm-id", "title", "attributes", "schema", "saving"])) : L("", !0)
    ]));
  }
}), Tr = 8e3, xt = /* @__PURE__ */ new Map();
function Nr(e) {
  if (customElements.get(e)) return Promise.resolve();
  const s = xt.get(e);
  if (s) return s;
  const t = Promise.resolve().then(() => ka(e, { timeoutMs: Tr })).then(() => {
  }).catch((a) => {
    console.warn(`CRM record panel <${e}> is unavailable.`, a);
  });
  return xt.set(e, t), t;
}
const Lr = {
  meeting: "Meeting",
  call: "Call",
  email: "Email",
  note: "Note",
  task: "Task"
}, Or = {
  meeting: "tabler:calendar-event",
  call: "tabler:phone",
  email: "tabler:mail",
  note: "tabler:note",
  task: "tabler:checkbox"
}, Er = {
  in: "Inbound",
  inbound: "Inbound",
  out: "Outbound",
  outbound: "Outbound"
}, Dr = {
  scheduled: "Scheduled",
  completed: "Completed",
  rescheduled: "Rescheduled",
  no_show: "No show",
  canceled: "Canceled",
  cancelled: "Canceled"
}, Fr = "meeting";
function le(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Ee(e) {
  return le(e).toLowerCase();
}
function ut(e) {
  return Lr[Ee(e)] || oe(le(e)) || "Activity";
}
function Br(e) {
  return Or[Ee(e)] || "tabler:point";
}
function Pr(e) {
  const s = Ee(e);
  return s ? Er[s] || oe(s) : "";
}
function qr(e) {
  const s = Ee(e);
  return s ? Dr[s] || oe(s) : "";
}
function Wr(e) {
  const s = typeof e == "number" ? e : Number.parseFloat(le(e));
  if (!Number.isFinite(s) || s <= 0) return "";
  const t = Math.round(s / 60);
  if (t < 1) return "Under a minute";
  if (t < 60) return `${t} min`;
  const a = Math.floor(t / 60), o = t % 60;
  return o === 0 ? `${a} hr` : `${a} hr ${o} min`;
}
function Ur(e) {
  return le(e.payload?.title) || ut(e.activity_type);
}
function zr(e) {
  const t = (le(e).split("@")[0] ?? "").split(/[._+-]+/).filter((a) => a !== "");
  return t.length ? t.map((a) => a.charAt(0).toUpperCase() + a.slice(1)).join(" ") : le(e);
}
function Kr(e, s = "") {
  const t = e.payload?.attendee_emails, a = Array.isArray(t) ? t : [], o = le(s).toLowerCase(), i = /* @__PURE__ */ new Set(), p = [];
  for (const $ of a) {
    const C = le(typeof $ == "string" ? $ : $?.email), k = C.toLowerCase();
    !C || k === o || i.has(k) || (i.add(k), p.push({ name: zr(C), email: C }));
  }
  return p;
}
function Ht(e) {
  const s = e, t = le(s.external_id);
  if (!t) return "";
  const a = le(s.source);
  return a && t.startsWith(`${a}:`) ? t.slice(a.length + 1) : t;
}
function dt(e) {
  return Ee(e.activity_type) === Fr;
}
function Yr(e) {
  const s = [];
  for (const t of e) {
    if (!dt(t)) continue;
    const a = Ht(t);
    a && !s.includes(a) && s.push(a);
  }
  return s;
}
function Hr(e, s) {
  const t = Math.max(1, Math.floor(s)), a = [];
  for (let o = 0; o < e.length; o += t) a.push(e.slice(o, o + t));
  return a;
}
function Gr(e) {
  const s = {};
  if (!Array.isArray(e)) return s;
  for (const t of e) {
    const a = t ?? {}, o = le(a.meeting_id);
    if (!o) continue;
    const i = Array.isArray(a.refs) ? a.refs : [];
    for (const p of i) {
      const $ = le(p?.external_id);
      $ && (s[$] = o);
    }
  }
  return s;
}
function Qr(e) {
  const s = le(e);
  return s ? `/meetings/${encodeURIComponent(s)}` : "";
}
function Jr(e, s) {
  if (!dt(e)) return "";
  const t = Ht(e);
  return t ? Qr(s[t] || "") : "";
}
function Zr(e) {
  const s = e, t = [{ key: "type", label: ut(e.activity_type) }], a = Wr(s.duration_sec);
  a && t.push({ key: "duration", label: a, icon: "tabler:clock" });
  const o = Pr(s.direction);
  o && t.push({ key: "direction", label: o, icon: "tabler:arrows-left-right" });
  const i = qr(s.outcome);
  return i && t.push({ key: "outcome", label: i, icon: "tabler:flag" }), s.has_transcript === !0 && t.push({ key: "transcript", label: "Transcript", icon: "tabler:file-text" }), e.due_at && e.done !== !0 && t.push({ key: "due", label: "Open", icon: "tabler:hourglass" }), t;
}
function Xr(e) {
  const s = le(e.source);
  return s ? oe(s.toLowerCase()) : "";
}
const eo = ["title", "attendee_emails"];
function to(e) {
  const s = e.payload;
  if (!Ct(s)) return [];
  const t = {};
  for (const [a, o] of Object.entries(s))
    eo.includes(a) || o == null || o === "" || Array.isArray(o) && o.length === 0 || Ct(o) && Object.keys(o).length === 0 || (t[a] = o);
  return Object.keys(t).length ? Ft(t).filter((a) => a.text !== "" && a.text !== "—") : [];
}
function Gt(e, s) {
  const t = le(e.record_id);
  return t && t !== le(s) ? t : "";
}
function ao(e) {
  for (const s of e) {
    const t = le(s.occurred_at);
    if (t) return t;
  }
  return "";
}
function Ze(e, s, t) {
  if (!t.id || !t.type) return;
  const a = `${t.direction}|${t.attr}|${t.id}`;
  s.has(a) || (s.add(a), e.push(t));
}
function Qt(e, s = []) {
  if (!e) return [];
  const t = [], a = /* @__PURE__ */ new Set();
  for (const o of e.associations?.outgoing || [])
    Ze(t, a, { id: o.target.id, type: o.target.type, attr: o.attr, direction: "outgoing" });
  for (const o of s)
    if (o.data_type === "relation")
      for (const i of lt(e.values[o.attr]))
        i.kind === "record" && Ze(t, a, { id: i.id, type: i.type, attr: o.attr, direction: "outgoing" });
  for (const o of e.associations?.incoming || [])
    Ze(t, a, { id: o.source.id, type: o.source.type, attr: o.attr, direction: "incoming" });
  return t;
}
function no(e, s, t) {
  const a = e.direction === "outgoing" ? t : e.type;
  return xe(s, a).find((i) => i.attr === e.attr)?.label?.trim() || oe(e.attr);
}
function Jt(e, s) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const p = t.get(i.type);
    p ? p.push(i) : t.set(i.type, [i]);
  }
  const a = s.map((i) => i.type).filter((i) => t.has(i)), o = [...t.keys()].filter((i) => !a.includes(i));
  return [...a, ...o].map((i) => ({
    type: i,
    label: s.find((p) => p.type === i)?.label || oe(i),
    rows: t.get(i) || []
  }));
}
const Zt = 5;
function lo(e, s, t = Zt) {
  const a = [];
  for (const o of Jt(e, s))
    for (const i of o.rows.slice(0, t)) a.includes(i.id) || a.push(i.id);
  return a;
}
const ro = {
  key: 0,
  class: "crm-card crm-fields-card"
}, oo = { class: "crm-fields-kind" }, so = { class: "crm-fields" }, io = {
  key: 1,
  class: "crm-card crm-more-card"
}, co = { class: "crm-more-summary" }, uo = { class: "crm-fields" }, vo = /* @__PURE__ */ ie({
  __name: "RecordFields",
  props: {
    record: {},
    fields: {},
    names: {},
    stated: { default: () => [] }
  },
  emits: ["navigate"],
  setup(e, { emit: s }) {
    const t = e, a = s, o = w(() => Ta(t.fields)), i = w(() => Na(o.value.reading, t.record.values, t.stated)), p = w(() => La(o.value.reading, o.value.system, t.record.values));
    function $(C) {
      return Dt(t.record.values[C.attr], C);
    }
    return (C, k) => (l(), r(F, null, [
      i.value.length ? (l(), r("section", ro, [
        (l(!0), r(F, null, W(i.value, (A) => (l(), r("div", {
          key: A.key,
          class: "crm-fields-group"
        }, [
          n("p", oo, d(A.label), 1),
          n("dl", so, [
            (l(!0), r(F, null, W(A.fields, (g) => (l(), r("div", {
              key: g.attr,
              class: ee({ stacked: $(g) })
            }, [
              n("dt", null, d(g.label || g.attr), 1),
              n("dd", null, [
                j(Le, {
                  value: e.record.values[g.attr],
                  attribute: g,
                  names: e.names,
                  onNavigate: k[0] || (k[0] = (c) => a("navigate", c))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ]))), 128))
      ])) : L("", !0),
      p.value.length ? (l(), r("section", io, [
        n("details", null, [
          n("summary", co, [
            j(h(V), {
              icon: "tabler:chevron-right",
              class: "crm-more-caret",
              "aria-hidden": "true"
            }),
            k[2] || (k[2] = n("span", null, "More fields", -1)),
            n("small", null, d(p.value.length), 1)
          ]),
          n("dl", uo, [
            (l(!0), r(F, null, W(p.value, (A) => (l(), r("div", {
              key: A.attr,
              class: ee({ stacked: $(A) })
            }, [
              n("dt", null, d(A.label || A.attr), 1),
              n("dd", null, [
                j(Le, {
                  value: e.record.values[A.attr],
                  attribute: A,
                  names: e.names,
                  onNavigate: k[1] || (k[1] = (g) => a("navigate", g))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ])
      ])) : L("", !0)
    ], 64));
  }
}), mo = { class: "crm-card crm-timeline-card" }, fo = { class: "crm-card-head" }, bo = { key: 0 }, yo = {
  key: 0,
  class: "crm-inline-error",
  role: "status",
  "data-test": "link-error"
}, po = {
  key: 1,
  class: "crm-timeline"
}, ho = { class: "crm-activity-icon" }, go = { class: "crm-timeline-body" }, ko = { class: "crm-timeline-head" }, _o = ["datetime"], $o = { class: "crm-timeline-facts" }, wo = {
  key: 0,
  class: "crm-fact",
  "data-test": "activity-source"
}, Co = {
  key: 0,
  class: "crm-timeline-people"
}, jo = ["title"], So = {
  key: 0,
  class: "crm-muted"
}, Io = {
  key: 0,
  class: "crm-timeline-anchor",
  "data-test": "activity-anchor"
}, Ro = ["onClick"], xo = { key: 1 }, Mo = {
  key: 1,
  class: "crm-timeline-details",
  "data-test": "activity-details"
}, Vo = {
  key: 2,
  class: "crm-empty-copy"
}, Ao = ["disabled"], To = 100, Mt = 3, No = /* @__PURE__ */ ie({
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
    const t = e, a = s, o = N({}), i = N("");
    let p = 0;
    function $(c) {
      const y = Gt(c, t.recordId);
      if (!y) return { name: "", route: "" };
      const v = t.names[y];
      return { name: v?.name || it(y), route: v?.type ? Ce(v.type, y) : "" };
    }
    const C = w(() => t.activities.map((c) => {
      const y = Kr(c, t.selfEmail), v = $(c);
      return {
        id: c.activity_id,
        title: Ur(c),
        icon: Br(c.activity_type),
        occurredAt: c.occurred_at || "",
        when: Pt(c.occurred_at) || "Date unavailable",
        facts: Zr(c),
        people: y.slice(0, Mt),
        hidden: Math.max(0, y.length - Mt),
        href: Jr(c, o.value),
        source: Xr(c),
        details: to(c),
        anchorName: v.name,
        anchorRoute: v.route
      };
    })), k = w(() => {
      const c = t.activities.length;
      if (!c) return "";
      const y = new Set(t.activities.map((b) => b.activity_type)), v = y.size === 1 ? ut([...y][0]).toLowerCase() : "activity";
      return v === "activity" ? `${c} ${c === 1 ? "entry" : "entries"}` : `${c} ${v}${c === 1 ? "" : "s"}`;
    });
    async function A(c) {
      const y = ++p;
      i.value = "";
      const v = Yr(c);
      if (!v.length || !gt) {
        o.value = {};
        return;
      }
      try {
        const b = {};
        for (const I of Hr(v, To)) {
          const { data: D } = await gt.get(`/api/v1/meetings?limit=${I.length}&external_ids=${encodeURIComponent(I.join(","))}`);
          if (D?.success !== !0) throw new Error(typeof D?.error == "string" && D.error ? D.error : "The meetings behind these calls could not be read.");
          Object.assign(b, Gr(D.items));
        }
        if (y !== p) return;
        o.value = b;
      } catch (b) {
        if (y !== p) return;
        o.value = {}, i.value = b instanceof Error && b.message ? b.message : "The meetings behind these calls could not be read.";
      }
    }
    ve(() => t.activities, (c) => {
      c.some(dt) ? A(c) : (p++, o.value = {}, i.value = "");
    }, { immediate: !0 });
    function g(c, y) {
      if (!(y.button !== 0 || y.metaKey || y.ctrlKey || y.shiftKey || y.altKey))
        try {
          ae.navigate(c), y.preventDefault();
        } catch {
        }
    }
    return (c, y) => (l(), r("section", mo, [
      n("header", fo, [
        n("div", null, [
          y[1] || (y[1] = n("h2", null, "Activity", -1)),
          k.value ? (l(), r("p", bo, d(k.value), 1)) : L("", !0)
        ])
      ]),
      i.value ? (l(), r("p", yo, d(i.value) + " The history below is the CRM's own record, without the links that open each call. ", 1)) : L("", !0),
      C.value.length ? (l(), r("ol", po, [
        (l(!0), r(F, null, W(C.value, (v) => (l(), r("li", {
          key: v.id
        }, [
          (l(), ne(Lt(v.href ? "a" : "div"), {
            class: ee(["crm-timeline-row", { open: !!v.href }]),
            href: v.href || void 0,
            onClick: (b) => v.href && g(v.href, b)
          }, {
            default: Tt(() => [
              n("span", ho, [
                j(h(V), {
                  icon: v.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              n("span", go, [
                n("span", ko, [
                  n("strong", null, d(v.title), 1),
                  n("time", {
                    datetime: v.occurredAt
                  }, d(v.when), 9, _o)
                ]),
                n("span", $o, [
                  (l(!0), r(F, null, W(v.facts, (b) => (l(), r("span", {
                    key: b.key,
                    class: "crm-fact"
                  }, [
                    b.icon ? (l(), ne(h(V), {
                      key: 0,
                      icon: b.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : L("", !0),
                    Y(d(b.label), 1)
                  ]))), 128)),
                  v.source ? (l(), r("span", wo, [
                    j(h(V), {
                      icon: "tabler:plug-connected",
                      "aria-hidden": "true"
                    }),
                    Y(d(v.source), 1)
                  ])) : L("", !0)
                ]),
                v.people.length ? (l(), r("span", Co, [
                  (l(!0), r(F, null, W(v.people, (b) => (l(), r("span", {
                    key: b.email,
                    title: b.email
                  }, d(b.name), 9, jo))), 128)),
                  v.hidden ? (l(), r("span", So, "+" + d(v.hidden) + " more", 1)) : L("", !0)
                ])) : L("", !0)
              ]),
              v.href ? (l(), ne(h(V), {
                key: 0,
                icon: "tabler:arrow-up-right",
                class: "crm-timeline-go",
                "aria-hidden": "true"
              })) : L("", !0)
            ]),
            _: 2
          }, 1032, ["class", "href", "onClick"])),
          v.anchorName ? (l(), r("p", Io, [
            j(h(V), {
              icon: "tabler:corner-down-right",
              "aria-hidden": "true"
            }),
            v.anchorRoute ? (l(), r("button", {
              key: 0,
              type: "button",
              onClick: (b) => a("navigate", v.anchorRoute)
            }, d(v.anchorName), 9, Ro)) : (l(), r("span", xo, d(v.anchorName), 1))
          ])) : L("", !0),
          v.details.length ? (l(), r("details", Mo, [
            n("summary", null, [
              j(h(V), {
                icon: "tabler:chevron-right",
                class: "crm-more-caret",
                "aria-hidden": "true"
              }),
              y[2] || (y[2] = n("span", null, "Details", -1))
            ]),
            n("dl", null, [
              (l(!0), r(F, null, W(v.details, (b) => (l(), r("div", {
                key: b.label
              }, [
                n("dt", null, d(b.label), 1),
                n("dd", null, d(b.text), 1)
              ]))), 128))
            ])
          ])) : L("", !0)
        ]))), 128))
      ])) : (l(), r("p", Vo, "Nothing has been logged against this record yet.")),
      e.hasMore ? (l(), r("button", {
        key: 3,
        class: "crm-button crm-timeline-more",
        type: "button",
        disabled: e.loadingMore,
        onClick: y[0] || (y[0] = (v) => a("more"))
      }, d(e.loadingMore ? "Loading…" : "Show earlier activity"), 9, Ao)) : L("", !0)
    ]));
  }
}), Lo = {
  key: 0,
  class: "crm-card crm-related-card"
}, Oo = { class: "crm-card-head" }, Eo = { class: "crm-related-kind" }, Do = ["onClick"], Fo = { class: "crm-avatar" }, Bo = ["onClick"], Po = /* @__PURE__ */ ie({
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
    const t = e, a = s, o = Zt, i = N(/* @__PURE__ */ new Set()), p = w(() => Jt(Qt(t.record, t.fields), t.objects).map((c) => ({
      ...c,
      visible: i.value.has(c.type) ? c.rows : c.rows.slice(0, o),
      hidden: i.value.has(c.type) ? 0 : Math.max(0, c.rows.length - o)
    }))), $ = w(() => p.value.reduce((c, y) => c + y.rows.length, 0));
    function C(c) {
      return t.objects.find((y) => y.type === c)?.label || oe(c);
    }
    function k(c) {
      return t.names[c.id]?.name || C(c.type);
    }
    function A(c) {
      return no(c, t.attributes, t.objectType);
    }
    function g(c) {
      i.value = new Set(i.value).add(c);
      const y = p.value.find((v) => v.type === c);
      y && a("hydrate", y.rows.map((v) => v.id));
    }
    return (c, y) => $.value ? (l(), r("section", Lo, [
      n("header", Oo, [
        n("div", null, [
          y[0] || (y[0] = n("h2", null, "Related", -1)),
          n("p", null, d($.value) + " connected record" + d($.value === 1 ? "" : "s"), 1)
        ])
      ]),
      (l(!0), r(F, null, W(p.value, (v) => (l(), r("div", {
        key: v.type,
        class: "crm-related-group"
      }, [
        n("p", Eo, [
          Y(d(v.label), 1),
          n("span", null, d(v.rows.length), 1)
        ]),
        (l(!0), r(F, null, W(v.visible, (b) => (l(), r("button", {
          key: `${b.direction}:${b.attr}:${b.id}`,
          class: "crm-related",
          type: "button",
          onClick: (I) => a("navigate", h(Ce)(b.type, b.id))
        }, [
          n("span", Fo, d(h(Ne)(k(b))), 1),
          n("span", null, [
            n("strong", null, d(k(b)), 1),
            n("small", null, d(A(b)), 1)
          ]),
          j(h(V), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, Do))), 128)),
        v.hidden ? (l(), r("button", {
          key: 0,
          class: "crm-related-more",
          type: "button",
          onClick: (b) => g(v.type)
        }, " Show " + d(v.hidden) + " more ", 9, Bo)) : L("", !0)
      ]))), 128))
    ])) : L("", !0);
  }
}), qo = {
  key: 0,
  class: "crm-state"
}, Wo = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Uo = {
  key: 2,
  class: "crm-state"
}, zo = {
  key: 3,
  class: "crm-record"
}, Ko = { class: "crm-record-hero" }, Yo = { class: "crm-avatar large" }, Ho = { class: "crm-record-title" }, Go = { class: "crm-eyebrow" }, Qo = { class: "crm-hero-facts" }, Jo = {
  key: 0,
  class: "crm-hero-fact"
}, Zo = {
  key: 1,
  class: "crm-hero-fact"
}, Xo = {
  key: 2,
  class: "crm-hero-fact"
}, es = { class: "crm-record-actions" }, ts = {
  key: 1,
  class: "crm-pill"
}, as = { class: "crm-record-layout" }, ns = { class: "crm-record-main" }, ls = { class: "crm-card-head" }, rs = { class: "crm-record-side" }, Vt = 50, os = /* @__PURE__ */ ie({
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
    const t = e, a = s, o = N(null), i = N([]), p = N(Vt), $ = N(!1), C = N([]), k = N({}), A = N(!0), g = N(!1), c = N(!1), y = N(""), v = w(() => xe(t.attributes, t.object.type)), b = w(() => o.value ? Ae(o.value, v.value) : it(t.recordId)), I = w(() => o.value ? Oa(v.value, o.value.values) : {}), D = w(() => Pt(ao(i.value))), O = w(() => [st(v.value)?.attr, I.value.status?.attr].filter((E) => !!E)), z = w(() => i.value.length >= p.value), K = w(() => {
      const E = o.value?.values || {}, S = v.value.find((q) => q.data_type === "email" && Ea(E[q.attr]));
      return S ? String(E[S.attr] ?? "") : "";
    }), te = N(/* @__PURE__ */ new Set()), Z = w(() => C.value.filter((E) => te.value.has(E.tag)));
    async function Q(E) {
      await Promise.all(E.map(async (S) => {
        await Nr(S.tag), customElements.get(S.tag) && te.value.add(S.tag);
      }));
    }
    async function U(E, S) {
      const q = lo(Qt(E, v.value), t.objects);
      for (const me of S) {
        const H = Gt(me, t.recordId);
        H && !q.includes(H) && q.push(H);
      }
      const de = {};
      q.length && ze(await Re(t.crmId, q), t.object.type, de, t.attributes), k.value = de;
    }
    async function J(E) {
      const S = E.filter((q) => !k.value[q]);
      if (S.length)
        try {
          const q = { ...k.value };
          ze(await Re(t.crmId, S), t.object.type, q, t.attributes), k.value = q;
        } catch (q) {
          ae.toast({ severity: "error", summary: "Could not read connected record names", detail: re(q, "CRM query failed.") });
        }
    }
    async function R(E = {}) {
      E.background || (A.value = !0, y.value = "");
      try {
        const [S, q, de] = await Promise.all([
          Da(t.crmId, t.recordId),
          tt(t.crmId, t.recordId, p.value),
          Fa(t.crmId, t.object.type)
        ]);
        o.value = S, i.value = q, C.value = de, Q(de), await U(S, q), y.value = "";
      } catch (S) {
        E.background || (y.value = re(S, "Record could not load."));
      } finally {
        E.background || (A.value = !1);
      }
    }
    async function x() {
      if ($.value) return;
      $.value = !0;
      const E = p.value + Vt;
      try {
        i.value = await tt(t.crmId, t.recordId, E), p.value = E, await U(o.value, i.value);
      } catch (S) {
        ae.toast({ severity: "error", summary: "Could not load earlier activity", detail: re(S, "CRM query failed.") });
      } finally {
        $.value = !1;
      }
    }
    async function _(E) {
      if (!o.value) return;
      const S = bn(t.recordId, t.object.type, v.value, o.value.values, E);
      if (!S.length) {
        c.value = !1;
        return;
      }
      g.value = !0;
      try {
        await Ue(t.crmId, S), ae.toast({ severity: "success", summary: "Record saved", detail: b.value }), c.value = !1, await R();
      } catch (q) {
        ae.toast({ severity: "error", summary: "Could not save record", detail: re(q, "CRM write failed.") });
      } finally {
        g.value = !1;
      }
    }
    async function T() {
      if (await ae.confirm({ header: `Delete ${he(t.object).toLowerCase()}`, message: `Delete ${b.value}? This cannot be undone.`, icon: "tabler:trash", acceptLabel: "Delete", rejectLabel: "Cancel", acceptClass: "p-button-danger" }))
        try {
          await Ue(t.crmId, [{ type: je.recordDeleted, body: { record_id: t.recordId, object_type: t.object.type } }]), ae.toast({ severity: "success", summary: "Record deleted", detail: b.value }), a("back");
        } catch (S) {
          ae.toast({ severity: "error", summary: "Could not delete record", detail: re(S, "CRM write failed.") });
        }
    }
    return ve(() => t.revision, () => {
      R({ background: !0 });
    }), Oe(() => R()), (E, S) => A.value ? (l(), r("div", qo, [
      j(h(V), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      S[9] || (S[9] = Y(" Loading record…", -1))
    ])) : y.value ? (l(), r("div", Wo, [
      j(h(V), { icon: "tabler:alert-circle" }),
      n("div", null, [
        S[10] || (S[10] = n("strong", null, "Record could not load", -1)),
        n("span", null, d(y.value), 1)
      ]),
      n("button", {
        class: "crm-button",
        onClick: S[0] || (S[0] = (q) => R())
      }, "Try again")
    ])) : o.value ? (l(), r("article", zo, [
      n("header", Ko, [
        n("button", {
          class: "crm-icon-button",
          "aria-label": "Back",
          onClick: S[2] || (S[2] = (q) => a("back"))
        }, [
          j(h(V), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        n("span", Yo, d(h(Ne)(b.value)), 1),
        n("div", Ho, [
          n("span", Go, d(h(he)(e.object)), 1),
          n("h1", null, d(b.value), 1),
          n("div", Qo, [
            I.value.relation ? (l(), r("span", Jo, [
              n("small", null, d(I.value.relation.label || I.value.relation.attr), 1),
              j(Le, {
                value: o.value.values[I.value.relation.attr],
                attribute: I.value.relation,
                names: k.value,
                onNavigate: S[3] || (S[3] = (q) => a("navigate", q))
              }, null, 8, ["value", "attribute", "names"])
            ])) : L("", !0),
            I.value.status ? (l(), r("span", Zo, [
              n("small", null, d(I.value.status.label || I.value.status.attr), 1),
              j(Le, {
                value: o.value.values[I.value.status.attr],
                attribute: I.value.status,
                names: k.value
              }, null, 8, ["value", "attribute", "names"])
            ])) : L("", !0),
            D.value ? (l(), r("span", Xo, [
              S[12] || (S[12] = n("small", null, "Last touch", -1)),
              n("span", null, d(D.value), 1)
            ])) : L("", !0)
          ])
        ]),
        n("div", es, [
          e.canWrite ? (l(), r(F, { key: 0 }, [
            n("button", {
              class: "crm-button danger-text",
              onClick: T
            }, [
              j(h(V), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              S[13] || (S[13] = Y("Delete", -1))
            ]),
            n("button", {
              class: "crm-button primary",
              onClick: S[4] || (S[4] = (q) => c.value = !0)
            }, [
              j(h(V), {
                icon: "tabler:edit",
                "aria-hidden": "true"
              }),
              S[14] || (S[14] = Y("Edit", -1))
            ])
          ], 64)) : (l(), r("span", ts, [
            j(h(V), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            S[15] || (S[15] = Y("Read-only", -1))
          ]))
        ])
      ]),
      n("div", as, [
        n("div", ns, [
          j(vo, {
            record: o.value,
            fields: v.value,
            names: k.value,
            stated: O.value,
            onNavigate: S[5] || (S[5] = (q) => a("navigate", q))
          }, null, 8, ["record", "fields", "names", "stated"]),
          j(Po, {
            record: o.value,
            fields: v.value,
            attributes: e.attributes,
            objects: e.objects,
            names: k.value,
            "object-type": e.object.type,
            onNavigate: S[6] || (S[6] = (q) => a("navigate", q)),
            onHydrate: J
          }, null, 8, ["record", "fields", "attributes", "objects", "names", "object-type"]),
          (l(!0), r(F, null, W(Z.value, (q) => (l(), r("section", {
            key: q.tag,
            class: "crm-card crm-panel-card"
          }, [
            n("header", ls, [
              n("div", null, [
                n("h2", null, d(q.title), 1)
              ])
            ]),
            (l(), ne(Lt(q.tag), {
              class: "crm-panel-body",
              "record-id": e.recordId,
              "crm-id": e.crmId,
              "object-type": e.object.type
            }, null, 8, ["record-id", "crm-id", "object-type"]))
          ]))), 128))
        ]),
        n("div", rs, [
          j(No, {
            activities: i.value,
            "self-email": K.value,
            "record-id": e.recordId,
            names: k.value,
            "has-more": z.value,
            "loading-more": $.value,
            onMore: x,
            onNavigate: S[7] || (S[7] = (q) => a("navigate", q))
          }, null, 8, ["activities", "self-email", "record-id", "names", "has-more", "loading-more"])
        ])
      ]),
      c.value ? (l(), ne(Yt, {
        key: 0,
        "crm-id": e.crmId,
        title: `Edit ${b.value}`,
        attributes: v.value,
        schema: e.attributes,
        record: o.value,
        saving: g.value,
        onClose: S[8] || (S[8] = (q) => c.value = !1),
        onSave: _
      }, null, 8, ["crm-id", "title", "attributes", "schema", "record", "saving"])) : L("", !0)
    ])) : (l(), r("div", Uo, [
      j(h(V), { icon: "tabler:file-off" }),
      S[11] || (S[11] = n("div", null, [
        n("strong", null, "Record not found"),
        n("span", null, "It may have been removed.")
      ], -1)),
      n("button", {
        class: "crm-button",
        onClick: S[1] || (S[1] = (q) => a("back"))
      }, "Back to " + d(e.object.label), 1)
    ]));
  }
}), ss = { class: "crm-page crm-review" }, is = { class: "crm-review-bar" }, cs = { class: "crm-chip" }, us = {
  key: 0,
  class: "crm-state"
}, ds = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, vs = {
  key: 2,
  class: "crm-empty"
}, ms = { class: "crm-empty-icon" }, fs = {
  key: 3,
  class: "crm-review-wrap"
}, bs = {
  key: 0,
  class: "crm-review-group"
}, ys = { class: "crm-card-head" }, ps = { class: "crm-merge-grid" }, hs = { class: "crm-merge-who" }, gs = { class: "crm-avatar small" }, ks = { class: "crm-flag" }, _s = { class: "crm-merge-id" }, $s = { class: "crm-merge-vals" }, ws = {
  key: 0,
  class: "crm-muted"
}, Cs = { class: "crm-conf-line" }, js = ["disabled"], Ss = { class: "crm-review-foot" }, Is = 50, Rs = /* @__PURE__ */ ie({
  __name: "ReviewQueue",
  props: {
    crmId: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean }
  },
  setup(e) {
    const s = e, t = N([]), a = N({}), o = N(!0), i = N(""), p = w(() => Object.fromEntries(s.objects.map((D) => [D.type, D.label]))), $ = w(() => {
      const D = t.value.length;
      return `${D} merge suggestion${D === 1 ? "" : "s"}`;
    }), C = w(() => !t.value.length);
    function k(D) {
      const O = a.value[D];
      return O ? Ae(O, xe(s.attributes, O.object_type)) : it(D);
    }
    function A(D) {
      const O = a.value[D];
      if (!O) return [];
      const z = xe(s.attributes, O.object_type), K = st(z)?.attr, te = z.filter((Q) => Q.attr !== K && Ba(Q) === "main" && Bt(Q).list !== !1), Z = [];
      for (const Q of te) {
        const U = O.values[Q.attr];
        if (U == null || U === "") continue;
        const J = Q.data_type === "relation" ? rt(U, void 0, Te(Q)).map((R) => R.label).join(", ") : ot(U, Q);
        if (J && J !== "—" && Z.push({ attr: Q.attr, label: Q.label, value: J }), Z.length === 4) break;
      }
      return Z;
    }
    function g(D) {
      return Ya(D.confidence ?? 0);
    }
    function c(D) {
      return Ha(D.confidence ?? 0);
    }
    function y(D) {
      return `${c(D)} confidence`;
    }
    function v(D) {
      return Ga(D.reason || "");
    }
    async function b() {
      o.value = !0, i.value = "";
      try {
        const D = await Et(s.crmId, { limit: Is });
        t.value = D.rows;
        const O = /* @__PURE__ */ new Set();
        for (const K of D.rows)
          O.add(K.left_id), O.add(K.right_id);
        const z = {};
        if (O.size) for (const K of await Re(s.crmId, [...O])) z[K.record_id] = K;
        a.value = z;
      } catch (D) {
        i.value = re(D, "Review queue could not load.");
      } finally {
        o.value = !1;
      }
    }
    function I() {
      ae.navigate("/inbox");
    }
    return ve(() => s.crmId, b), Oe(b), (D, O) => (l(), r("section", ss, [
      n("header", is, [
        O[1] || (O[1] = n("div", null, [
          n("span", { class: "crm-eyebrow" }, "Queues"),
          n("h1", null, "Needs review")
        ], -1)),
        n("span", cs, d($.value), 1),
        O[2] || (O[2] = n("span", { class: "crm-grow" }, null, -1)),
        n("button", {
          class: "crm-button",
          onClick: I
        }, [
          j(h(V), { icon: "tabler:inbox" }),
          O[0] || (O[0] = Y("Open review inbox", -1))
        ])
      ]),
      o.value ? (l(), r("div", us, [
        j(h(V), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        O[3] || (O[3] = Y(" Loading review queue…", -1))
      ])) : i.value ? (l(), r("div", ds, [
        j(h(V), { icon: "tabler:alert-circle" }),
        n("div", null, [
          O[4] || (O[4] = n("strong", null, "Review queue could not load", -1)),
          n("span", null, d(i.value), 1)
        ]),
        n("button", {
          class: "crm-button",
          onClick: b
        }, "Try again")
      ])) : C.value ? (l(), r("div", vs, [
        n("span", ms, [
          j(h(V), { icon: "tabler:checks" })
        ]),
        O[5] || (O[5] = n("h2", null, "Nothing to review", -1)),
        O[6] || (O[6] = n("p", null, "Possible duplicate records appear here when identity resolution finds a match.", -1))
      ])) : (l(), r("div", fs, [
        t.value.length ? (l(), r("section", bs, [
          O[10] || (O[10] = n("h2", { class: "crm-review-h" }, "Merge suggestions", -1)),
          (l(!0), r(F, null, W(t.value, (z) => (l(), r("article", {
            key: `${z.left_id}:${z.right_id}`,
            class: "crm-card crm-merge"
          }, [
            n("header", ys, [
              n("div", null, [
                O[7] || (O[7] = n("h2", null, "Possible duplicate", -1)),
                n("p", null, d(p.value[z.object_type] || z.object_type), 1)
              ]),
              n("span", {
                class: ee(["crm-pill", `tone-${c(z)}`])
              }, d(g(z)) + "% · " + d(v(z)), 3)
            ]),
            n("div", ps, [
              (l(!0), r(F, null, W([{ id: z.left_id, tag: "Record A" }, { id: z.right_id, tag: "Record B" }], (K) => (l(), r("div", {
                key: K.id,
                class: "crm-merge-col"
              }, [
                n("div", hs, [
                  n("span", gs, d(h(Ne)(k(K.id))), 1),
                  n("strong", null, d(k(K.id)), 1),
                  n("span", ks, d(K.tag), 1)
                ]),
                n("code", _s, d(K.id), 1),
                n("dl", $s, [
                  (l(!0), r(F, null, W(A(K.id), (te) => (l(), r("div", {
                    key: te.attr
                  }, [
                    n("dt", null, d(te.label), 1),
                    n("dd", null, d(te.value), 1)
                  ]))), 128)),
                  A(K.id).length ? L("", !0) : (l(), r("p", ws, "No hydrated field values."))
                ])
              ]))), 128))
            ]),
            n("div", Cs, [
              n("span", {
                class: ee(["crm-meter", `tone-${c(z)}`])
              }, [
                n("i", {
                  style: ga({ width: g(z) + "%" })
                }, null, 4)
              ], 2),
              n("span", null, d(y(z)), 1),
              O[9] || (O[9] = n("span", { class: "crm-grow" }, null, -1)),
              n("button", {
                class: "crm-button primary",
                disabled: !e.canWrite,
                onClick: I
              }, [
                j(h(V), { icon: "tabler:external-link" }),
                O[8] || (O[8] = Y("Resolve in inbox", -1))
              ], 8, js)
            ])
          ]))), 128))
        ])) : L("", !0),
        n("p", Ss, [
          j(h(V), { icon: "tabler:info-circle" }),
          O[11] || (O[11] = Y(" Decisions are recorded through the review inbox so the durable Block resumes correctly.", -1))
        ])
      ]))
    ]));
  }
}), xs = ["data-route", "data-record-id"], Ms = {
  key: 0,
  class: "crm-state full"
}, Vs = {
  key: 1,
  class: "crm-chooser full",
  "aria-label": "Create your CRM workspace"
}, As = { class: "crm-chooser-card" }, Ts = { class: "crm-chooser-mark" }, Ns = { key: 1 }, Ls = {
  key: 2,
  class: "crm-chooser full",
  role: "dialog",
  "aria-label": "Choose a CRM workspace"
}, Os = { class: "crm-chooser-card" }, Es = { class: "crm-chooser-mark" }, Ds = { class: "crm-chooser-list" }, Fs = ["onClick"], Bs = { class: "crm-object-icon" }, Ps = {
  key: 3,
  class: "crm-state full error",
  role: "alert"
}, qs = { class: "crm-content" }, Ws = {
  key: 2,
  class: "crm-state full",
  "data-test": "unresolved-record"
}, Us = {
  key: 5,
  class: "crm-state full",
  "data-test": "unknown-object"
}, zs = {
  key: 6,
  class: "crm-state full"
}, Ks = 300, Ys = 2e3, Hs = 3e4, Gs = /* @__PURE__ */ ie({
  __name: "CrmSurface",
  setup(e) {
    const s = fa(), t = ba(), a = N(null), o = N(!0), i = N(""), p = N(!1), $ = N(!1), C = N(!0), k = N(null), A = N(""), g = N(0);
    let c, y = null, v, b = 0, I = Date.now();
    function D(P) {
      return P ? JSON.stringify([P.crm_id, P.workspace_label, P.can_write, P.objects, P.attributes, P.pipelines, P.views]) : "";
    }
    async function O() {
      const P = b;
      try {
        const M = await jt(de.value);
        if (P !== b) return;
        if (St(M)) {
          p.value = !0, $.value = M.can_create, a.value = null, c?.();
          return;
        }
        if (D(M) === D(a.value)) return;
        a.value = M, C.value = M.can_write;
      } catch {
      }
    }
    async function z() {
      const P = b, M = a.value?.crm_id;
      if (!M) return;
      try {
        await Wa(M);
      } catch {
        return;
      }
      if (P !== b) return;
      g.value++;
      const X = Date.now();
      X - I < Hs || (I = X, O());
    }
    const K = en(() => {
      z();
    }, { quietMs: Ks, maxWaitMs: Ys }), te = /* @__PURE__ */ new Set(["review", "model"]), Z = N(null);
    ve(() => s.value?.route, (P) => {
      const M = String(P ?? "").replace(/^\/+|\/+$/g, "");
      y && M !== y || (Z.value = M, y = null);
    });
    const Q = w(() => {
      const P = String(Z.value ?? s.value?.route ?? "").replace(/^\/+|\/+$/g, "");
      return P === s.value?.entryId ? "" : P;
    }), U = w(() => Q.value.split("/").filter(Boolean)), J = w(() => te.has(U.value[0]) ? U.value[0] : "records"), R = w(() => J.value === "records" ? U.value[0] ?? "" : ""), x = w(() => {
      const P = a.value?.objects || [];
      return J.value !== "records" || R.value === "" ? P[0] : P.find((M) => M.type === R.value);
    }), _ = w(() => R.value !== "" && (a.value?.objects || []).length > 0 && !x.value ? R.value : ""), T = w(() => x.value !== void 0 && x.value.type === R.value ? Pa(U.value) : { kind: "none" }), E = w(() => T.value.kind === "record" ? T.value.recordId : void 0), S = w(() => T.value.kind === "unresolvable" ? T.value.segment : ""), q = w(() => String(s.value?.entryId || "").trim() || String(s.value?.componentId || "").trim()), de = w(() => A.value || q.value), me = w(() => a.value?.workspace_label || "");
    function H(P) {
      const M = P.replace(/^\//, "");
      y = M, s.value?.entryId || t("navigate", { route: M }), Z.value = M, v && clearTimeout(v), v = setTimeout(() => {
        y = null;
      }, 1e3);
    }
    async function be() {
      const P = ++b;
      o.value = !0, i.value = "", k.value = null, p.value = !1, c?.(), c = void 0;
      try {
        const M = await jt(de.value);
        if (P !== b) return;
        if (St(M)) {
          p.value = !0, $.value = M.can_create, a.value = null;
          return;
        }
        a.value = M, C.value = M.can_write;
        const X = kt(`kickside.thread.${M.crm_id}`, () => K.signal()), ye = M.crm_id, Se = kt(`component.${ye}`, (Fe) => {
          Xa(Fe, ye)?.event === "component.deleted" && ke();
        });
        c = () => {
          X(), Se();
        };
      } catch (M) {
        if (P !== b) return;
        M instanceof qa ? (k.value = M.candidates, a.value = null) : i.value = re(M, "CRM could not be opened.");
      } finally {
        P === b && (o.value = !1);
      }
    }
    function ke() {
      A.value = "", be();
    }
    function De(P) {
      A.value = P.id, be();
    }
    function He(P) {
      P.crm_id !== a.value?.crm_id && (A.value = P.crm_id, be());
    }
    return Oe(be), Nt(() => {
      b++, c?.(), K.cancel(), v && clearTimeout(v);
    }), (P, M) => (l(), r("main", {
      class: "crm-app",
      "data-route": Q.value,
      "data-record-id": E.value || ""
    }, [
      o.value ? (l(), r("div", Ms, [
        j(h(V), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        M[4] || (M[4] = Y(" Opening CRM…", -1))
      ])) : p.value ? (l(), r("section", Vs, [
        n("div", As, [
          n("span", Ts, [
            j(h(V), {
              icon: "tabler:address-book",
              "aria-hidden": "true"
            })
          ]),
          n("h1", null, d($.value ? "Create your CRM" : "No CRM workspace is available"), 1),
          $.value ? (l(), r(F, { key: 0 }, [
            M[5] || (M[5] = n("p", null, "Start with one workspace. Its objects, fields, and pipelines stay configuration-driven.", -1)),
            j(Qa, {
              mode: "initial",
              onCreated: De
            })
          ], 64)) : (l(), r("p", Ns, "An administrator can create a CRM workspace and share it with you."))
        ])
      ])) : k.value ? (l(), r("section", Ls, [
        n("div", Os, [
          n("span", Es, [
            j(h(V), {
              icon: "tabler:versions",
              "aria-hidden": "true"
            })
          ]),
          M[6] || (M[6] = n("h1", null, "Choose a workspace", -1)),
          M[7] || (M[7] = n("p", null, "You can reach more than one CRM. Pick which one to open.", -1)),
          n("div", Ds, [
            (l(!0), r(F, null, W(k.value, (X) => (l(), r("button", {
              key: X.crm_id,
              onClick: (ye) => He(X)
            }, [
              n("span", Bs, [
                j(h(V), {
                  icon: "tabler:address-book",
                  "aria-hidden": "true"
                })
              ]),
              n("span", null, [
                n("strong", null, d(X.label), 1),
                n("small", null, d(X.component_id), 1)
              ]),
              j(h(V), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ], 8, Fs))), 128))
          ])
        ])
      ])) : i.value || !a.value ? (l(), r("div", Ps, [
        j(h(V), { icon: "tabler:alert-circle" }),
        n("div", null, [
          M[8] || (M[8] = n("strong", null, "CRM could not open", -1)),
          n("span", null, d(i.value || "No CRM data was returned."), 1)
        ]),
        n("button", {
          class: "crm-button",
          onClick: be
        }, "Try again")
      ])) : (l(), r(F, { key: 4 }, [
        j(vn, {
          "crm-id": a.value.crm_id,
          objects: a.value.objects,
          "active-object": x.value?.type,
          "active-surface": J.value,
          "workspace-label": me.value,
          "can-write": C.value,
          revision: g.value,
          onNavigate: H
        }, null, 8, ["crm-id", "objects", "active-object", "active-surface", "workspace-label", "can-write", "revision"]),
        n("section", qs, [
          J.value === "review" ? (l(), ne(Rs, {
            key: 0,
            "crm-id": a.value.crm_id,
            objects: a.value.objects,
            attributes: a.value.attributes,
            "can-write": C.value
          }, null, 8, ["crm-id", "objects", "attributes", "can-write"])) : J.value === "model" ? (l(), ne(Ka, {
            key: 1,
            "crm-id": a.value.crm_id,
            initial: a.value,
            "can-write": C.value,
            "can-delete": a.value.can_delete === !0,
            onChanged: M[0] || (M[0] = (X) => a.value = X),
            onDeleted: ke
          }, null, 8, ["crm-id", "initial", "can-write", "can-delete"])) : x.value && S.value ? (l(), r("div", Ws, [
            j(h(V), { icon: "tabler:file-off" }),
            n("div", null, [
              M[9] || (M[9] = n("strong", null, "Record not found", -1)),
              n("span", null, "This address does not name a record in " + d(x.value.label) + ".", 1)
            ]),
            n("button", {
              class: "crm-button",
              onClick: M[1] || (M[1] = (X) => H(x.value.type))
            }, "Back to " + d(x.value.label), 1)
          ])) : x.value && E.value ? (l(), ne(os, {
            key: E.value,
            "crm-id": a.value.crm_id,
            "record-id": E.value,
            object: x.value,
            objects: a.value.objects,
            attributes: a.value.attributes,
            "can-write": C.value,
            revision: g.value,
            onBack: M[2] || (M[2] = (X) => H(x.value.type)),
            onNavigate: H
          }, null, 8, ["crm-id", "record-id", "object", "objects", "attributes", "can-write", "revision"])) : x.value ? (l(), ne(Ar, {
            key: x.value.type,
            "crm-id": a.value.crm_id,
            object: x.value,
            objects: a.value.objects,
            attributes: a.value.attributes,
            pipelines: a.value.pipelines,
            views: a.value.views,
            "can-write": C.value,
            revision: g.value,
            onNavigate: H
          }, null, 8, ["crm-id", "object", "objects", "attributes", "pipelines", "views", "can-write", "revision"])) : _.value ? (l(), r("div", Us, [
            j(h(V), { icon: "tabler:category-off" }),
            n("div", null, [
              M[10] || (M[10] = n("strong", null, "Not found", -1)),
              n("span", null, "This CRM has nothing called “" + d(_.value) + "”.", 1)
            ]),
            a.value.objects[0] ? (l(), r("button", {
              key: 0,
              class: "crm-button",
              onClick: M[3] || (M[3] = (X) => H(a.value.objects[0].type))
            }, "Back to " + d(a.value.objects[0].label), 1)) : L("", !0)
          ])) : (l(), r("div", zs, [
            j(h(V), { icon: "tabler:category-off" }),
            M[11] || (M[11] = n("div", null, [
              n("strong", null, "No CRM objects"),
              n("span", null, "Define objects in System settings under CRM to begin.")
            ], -1))
          ]))
        ])
      ], 64))
    ], 8, xs));
  }
}), ri = {
  rootComponent: Gs,
  plugins: [ya]
};
export {
  ri as mountConfig
};
//# sourceMappingURL=surface-mount-DOHRcerX.js.map

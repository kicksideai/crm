import { u as fa, a as ba, P as ya } from "./wc-runtime-Be-ICKk2.js";
import { defineComponent as se, openBlock as l, createElementBlock as r, createElementVNode as n, createVNode as C, unref as h, toDisplayString as d, renderSlot as pa, createTextVNode as Y, createCommentVNode as L, createBlock as te, createSlots as ha, withCtx as lt, normalizeClass as Z, ref as N, computed as w, watch as ve, onMounted as Ee, Fragment as F, renderList as W, withDirectives as We, vModelSelect as ga, withKeys as Xe, withModifiers as Ye, vModelText as et, useId as Tt, reactive as ka, onBeforeUnmount as Nt, resolveDynamicComponent as Lt, normalizeStyle as $a } from "vue";
import { host as ne, loadByTagName as _a, api as kt, on as $t } from "@wippy-fe/proxy";
import { c as Et, m as Ot, r as rt, h as oe, a as wa, d as Ae, o as xe, f as Te, g as ot, i as st, j as Dt, s as Ft, k as Ca, l as Bt, n as ja, t as it, p as Sa, q as Ia, u as Ra, v as he, w as Ce, x as Ne, y as _t, z as xa, A as wt, B as tt, e as re, C as Ct, D as Re, E as Ma, F as Ue, G as Va, H as Aa, I as ze, J as Ta, K as Na, L as jt, M as La, N as Ea, O as Oa, P as Pt, Q as ct, R as Da, S as Fa, T as Ba, U as Pa, V as qa, W as Wa, b as St, X as It, Y as Ua, Z as za } from "./crm-model-BzTJ-kfP.js";
import { Icon as R } from "@iconify/vue";
import { s as Ka, a as Ya, _ as Ha } from "./CrmSettings.vue_vue_type_script_setup_true_lang-mA-fJUhp.js";
import { _ as Ga } from "./RecordPickerControl.vue_vue_type_script_setup_true_lang-Cp2ZB_p5.js";
import { c as Qa, a as Ja, r as Za } from "./model-COKQFUj6.js";
import { _ as Xa } from "./CrmCreate.vue_vue_type_script_setup_true_lang-DwR5ZdoX.js";
function Ve(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function en(e, o) {
  return e;
}
function tn(e, o, t) {
  if (o !== void 0 && !o) return null;
  const a = Ve(e) ? e : {}, s = [
    a,
    Ve(a.data) ? a.data : null,
    Ve(a.payload) ? a.payload : null,
    Ve(a.detail) ? a.detail : null
  ].filter(Boolean);
  for (const i of s) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const p = String(i.component_id || ""), _ = String(a.topic || i.topic || "");
    if (o === void 0) {
      if (!p && (!_.startsWith("component.") || _ === "component.")) continue;
    } else if (p && p !== o || !p && _ !== `component.${o}`) continue;
    const j = p || o || _.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: j, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: j } : {
      event: "component.meta.changed",
      component_id: j,
      meta: en(Ve(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function an(e, o) {
  const t = tn(e, o);
  return t && t.event !== "component.meta.changed" ? t : null;
}
const nn = { class: "kx-empty" }, ln = { class: "kx-empty-ico" }, rn = { class: "kx-empty-title" }, on = {
  key: 0,
  class: "kx-empty-sub"
}, sn = /* @__PURE__ */ se({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(e) {
    return (o, t) => (l(), r("div", nn, [
      n("div", ln, [
        C(h(R), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      n("div", rn, d(e.title), 1),
      e.hint || o.$slots.hint ? (l(), r("p", on, [
        pa(o.$slots, "hint", {}, () => [
          Y(d(e.hint), 1)
        ])
      ])) : L("", !0),
      e.cta ? (l(), te(h(Ka), {
        key: 1,
        label: e.cta,
        onClick: t[0] || (t[0] = (a) => o.$emit("cta"))
      }, ha({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: lt(({ class: a }) => [
            C(h(R), {
              icon: e.ctaIcon,
              class: Z(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : L("", !0)
    ]));
  }
});
function cn(e, o) {
  let t, a = 0;
  function s() {
    t = void 0, a = 0, e();
  }
  return {
    signal() {
      const i = Date.now();
      t ? clearTimeout(t) : a = i + o.maxWaitMs, t = setTimeout(s, Math.max(0, Math.min(o.quietMs, a - i)));
    },
    cancel() {
      t && clearTimeout(t), t = void 0, a = 0;
    }
  };
}
const un = { class: "crm-rail" }, dn = { class: "crm-brand" }, vn = { class: "crm-brand-mark" }, mn = { class: "crm-rail-scope" }, fn = {
  class: "crm-rail-nav",
  "aria-label": "CRM objects"
}, bn = ["onClick"], yn = {
  key: 0,
  class: "crm-rail-count"
}, pn = {
  class: "crm-rail-nav",
  "aria-label": "CRM queues"
}, hn = {
  key: 0,
  class: "crm-rail-badge"
}, gn = {
  class: "crm-rail-nav",
  "aria-label": "CRM data model"
}, kn = /* @__PURE__ */ se({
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
  setup(e, { emit: o }) {
    const t = e, a = o, s = N({}), i = N(0), p = w(() => t.activeSurface || "records");
    function _(g) {
      return g >= 1e3 ? `${(g / 1e3).toFixed(g >= 1e4 ? 0 : 1)}k` : String(g);
    }
    async function j() {
      const g = await Promise.all(t.objects.map(async (y) => {
        try {
          return [y.type, await Et(t.crmId, y.type)];
        } catch {
          return null;
        }
      })), c = {};
      for (const y of g) y && (c[y[0]] = y[1]);
      s.value = c;
    }
    async function k() {
      try {
        i.value = (await Ot(t.crmId, { limit: 1 })).total;
      } catch {
        i.value = 0;
      }
    }
    function A() {
      j(), k();
    }
    return ve(() => [t.crmId, t.objects, t.revision], A), Ee(A), (g, c) => (l(), r("aside", un, [
      n("div", dn, [
        n("span", vn, [
          C(h(R), {
            icon: "tabler:address-book",
            "aria-hidden": "true"
          })
        ]),
        c[3] || (c[3] = n("div", { class: "crm-brand-text" }, [
          n("strong", null, "CRM"),
          n("small", null, "Workbench")
        ], -1))
      ]),
      n("div", mn, [
        n("span", null, [
          c[4] || (c[4] = Y("Workspace ", -1)),
          n("strong", null, d(e.workspaceLabel || "CRM"), 1)
        ])
      ]),
      c[8] || (c[8] = n("div", { class: "crm-rail-label" }, "Objects", -1)),
      n("nav", fn, [
        (l(!0), r(F, null, W(e.objects, (y) => (l(), r("button", {
          key: y.type,
          class: Z({ active: p.value === "records" && e.activeObject === y.type }),
          onClick: (v) => a("navigate", y.type)
        }, [
          C(h(R), {
            icon: y.icon || "tabler:category",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          n("span", null, d(y.label || y.type), 1),
          s.value[y.type] !== void 0 ? (l(), r("b", yn, d(_(s.value[y.type])), 1)) : L("", !0)
        ], 10, bn))), 128)),
        e.canWrite ? (l(), r("button", {
          key: 0,
          class: "crm-rail-add",
          onClick: c[0] || (c[0] = (y) => a("navigate", "model"))
        }, [
          C(h(R), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          c[5] || (c[5] = n("span", null, "New object", -1))
        ])) : L("", !0)
      ]),
      c[9] || (c[9] = n("div", { class: "crm-rail-label" }, "Queues", -1)),
      n("nav", pn, [
        n("button", {
          class: Z({ active: p.value === "review" }),
          onClick: c[1] || (c[1] = (y) => a("navigate", "review"))
        }, [
          C(h(R), {
            icon: "tabler:git-merge",
            "aria-hidden": "true"
          }),
          c[6] || (c[6] = n("span", null, "Needs review", -1)),
          i.value ? (l(), r("b", hn, d(i.value), 1)) : L("", !0)
        ], 2)
      ]),
      c[10] || (c[10] = n("div", { class: "crm-rail-label" }, "Model", -1)),
      n("nav", gn, [
        n("button", {
          class: Z({ active: p.value === "model" }),
          onClick: c[2] || (c[2] = (y) => a("navigate", "model"))
        }, [
          C(h(R), {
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
function $n(e) {
  return { kind: e.kind, type: e.type, id: e.id };
}
function at(e, o, t, a, s) {
  return {
    type: e,
    body: {
      record_id: o,
      object_type: t,
      attr: a.attr,
      reference: $n(s),
      ...a.config?.relation ? { relation: a.config.relation } : {}
    }
  };
}
function nt(e, o) {
  const t = /* @__PURE__ */ new Map(), a = new Set(e.filter((i) => i.data_type === "relation").map((i) => i.attr)), s = {};
  for (const [i, p] of Object.entries(o))
    a.has(i) ? t.set(i, rt(p)) : s[i] = p;
  for (const i of a) t.has(i) || t.set(i, []);
  return { scalars: s, relations: t };
}
function _n(e, o, t, a) {
  const s = nt(t, a), i = [{ type: je.recordCreated, body: { record_id: e, object_type: o, values: s.scalars } }];
  for (const p of t)
    if (p.data_type === "relation")
      for (const _ of s.relations.get(p.attr) || [])
        i.push(at(je.relationLinked, e, o, p, _));
  return i;
}
function wn(e, o, t, a, s) {
  const i = nt(t, a), p = nt(t, s), _ = {}, j = [], k = /* @__PURE__ */ new Set([...Object.keys(i.scalars), ...Object.keys(p.scalars)]);
  for (const g of k)
    JSON.stringify(i.scalars[g]) !== JSON.stringify(p.scalars[g]) && (p.scalars[g] === void 0 ? j.push(g) : _[g] = p.scalars[g]);
  const A = [];
  (Object.keys(_).length || j.length) && A.push({
    type: je.recordUpdated,
    body: { record_id: e, object_type: o, ...Object.keys(_).length ? { set: _ } : {}, ...j.length ? { unset: j } : {} }
  });
  for (const g of t) {
    if (g.data_type !== "relation") continue;
    const c = i.relations.get(g.attr) || [], y = p.relations.get(g.attr) || [], v = new Set(c.map(Pe)), b = new Set(y.map(Pe));
    for (const x of c)
      b.has(Pe(x)) || A.push(at(je.relationUnlinked, e, o, g, x));
    for (const x of y)
      v.has(Pe(x)) || A.push(at(je.relationLinked, e, o, g, x));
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
function Cn(e) {
  return !0;
}
function qt(e) {
  return e.filter(Cn);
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
function jn(e) {
  return Wt(e)[0];
}
function Ke(e, o) {
  return e.find((t) => t.attr === o);
}
let Rt = 0;
function Ut() {
  return Rt += 1, `fc_${Rt}_${Math.random().toString(36).slice(2, 8)}`;
}
function ut(e, o) {
  return ge[o].arity === "list" ? [] : e === "boolean" ? !0 : "";
}
function xt(e) {
  const o = jn(e.data_type);
  return { id: Ut(), attr: e.attr, op: o, value: ut(e.data_type, o) };
}
function Sn(e, o, t) {
  const a = t?.data_type || "text";
  return { ...e, op: o, value: ut(a, o), value2: void 0 };
}
function Qe(e) {
  return e == null ? !1 : typeof e == "string" ? e.trim() !== "" : Array.isArray(e) ? e.length > 0 : !0;
}
function zt(e) {
  const o = ge[e.op]?.arity;
  return !e.attr || !o ? !1 : o === "none" ? !0 : o === "list" ? Array.isArray(e.value) && e.value.length > 0 : o === "two" ? Qe(e.value) && Qe(e.value2) : Qe(e.value);
}
function fe(e, o) {
  if (e == null) return "";
  if (o === "number" || o === "currency") {
    const t = typeof e == "number" ? e : Number(String(e));
    return Number.isFinite(t) ? t : "";
  }
  return o === "boolean" ? typeof e == "boolean" ? e : String(e) === "true" : e;
}
function In(e) {
  return e === null || ["string", "number", "boolean"].includes(typeof e);
}
function Rn(e, o) {
  const t = [];
  for (const a of e) {
    if (!zt(a)) continue;
    const s = Ke(o, a.attr)?.data_type || "text", i = ge[a.op].arity;
    if (i === "none") {
      t.push({ attr: a.attr, op: a.op, value: null });
      continue;
    }
    if (i === "two") {
      t.push({ attr: a.attr, op: a.op, value: [fe(a.value, s), fe(a.value2, s)] });
      continue;
    }
    if (i === "list") {
      const p = Array.isArray(a.value) ? a.value : [a.value];
      t.push({ attr: a.attr, op: a.op, value: p.map((_) => fe(_, s)) });
      continue;
    }
    t.push({ attr: a.attr, op: a.op, value: fe(a.value, s) });
  }
  return t;
}
function xn(e, o) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const a of e) {
    if (!a || typeof a.attr != "string" || typeof a.op != "string") throw new Error("Invalid saved-view filter");
    const s = a.op;
    if (!ge[s]) throw new Error("Unknown saved-view filter operator: " + a.op);
    const i = Ke(o, a.attr)?.data_type || "text", p = ge[s].arity, _ = { id: Ut(), attr: a.attr, op: s, value: ut(i, s) };
    if (p === "two" && Array.isArray(a.value))
      _.value = fe(a.value[0], i), _.value2 = fe(a.value[1], i);
    else if (p === "list") {
      if (!Array.isArray(a.value)) throw new Error("Saved-view list filter requires an array");
      const j = a.value;
      _.value = j.map((k) => fe(k, i)).filter(In);
    } else p === "one" && (_.value = fe(a.value, i));
    t.push(_);
  }
  return t;
}
function Mn(e, o) {
  const t = e.toLowerCase();
  return qt(o).find(
    (a) => a.attr.toLowerCase() === t || (a.label || "").toLowerCase() === t || oe(a.attr).toLowerCase() === t
  );
}
function Vn(e, o) {
  const t = [], a = [];
  for (const s of String(e || "").split(/\s+/)) {
    if (!s) continue;
    const i = /^([A-Za-z][\w]*):(.+)$/.exec(s), p = i ? Mn(i[1], o) : void 0;
    i && p ? t.push({ attr: p.attr, op: "eq", value: fe(i[2], p.data_type) }) : a.push(s);
  }
  return { filters: t, text: a.join(" ") };
}
function qe(e, o) {
  return e == null || e === "" ? "" : typeof e == "boolean" ? e ? "Yes" : "No" : o?.data_type === "relation" ? wa(String(e)) : String(e);
}
function An(e, o) {
  const t = ge[e.op], a = o?.label || oe(e.attr);
  return t ? t.arity === "none" ? { field: a, op: t.label, value: "" } : t.arity === "two" ? { field: a, op: t.label, value: `${qe(e.value, o)} – ${qe(e.value2, o)}` } : t.arity === "list" ? { field: a, op: t.label, value: (Array.isArray(e.value) ? e.value : []).map((s) => qe(s, o)).join(", ") } : { field: a, op: t.label, value: qe(e.value, o) } : { field: a, op: e.op, value: "" };
}
const Tn = { class: "crm-reference-input" }, Nn = {
  key: 0,
  class: "crm-reference-values",
  "aria-label": "Selected references"
}, Ln = ["aria-label", "onClick"], En = {
  key: 2,
  class: "crm-reference-compose"
}, On = ["disabled"], Dn = ["value"], Fn = ["disabled", "placeholder", "aria-label", "onKeyup"], Bn = ["disabled"], Kt = /* @__PURE__ */ se({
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
  setup(e, { emit: o }) {
    const t = e, a = o, s = w(() => rt(t.modelValue)), i = N(""), p = N(""), _ = w(() => t.target.kind === "principal" ? t.target.kinds || [] : []), j = w(() => t.target.kind === "component" ? String(t.target.class || "") : ""), k = w(() => j.value || p.value || _.value[0] || "");
    function A(v) {
      if (t.cardinality === "many") {
        const b = s.value.filter((x) => !(x.kind === v.kind && x.type === v.type && x.id === v.id));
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
      const b = s.value.filter((x, D) => D !== v);
      a("update:modelValue", t.cardinality === "many" ? b : void 0);
    }
    return (v, b) => (l(), r("div", Tn, [
      s.value.length ? (l(), r("div", Nn, [
        (l(!0), r(F, null, W(s.value, (x, D) => (l(), r("span", {
          key: `${x.kind}:${x.type}:${x.id}`,
          class: "crm-reference-chip"
        }, [
          n("span", null, d(x.label || h(oe)(x.id)), 1),
          n("small", null, d(h(oe)(x.type)), 1),
          e.disabled ? L("", !0) : (l(), r("button", {
            key: 0,
            type: "button",
            "aria-label": `Remove ${x.label || x.id}`,
            onClick: (E) => y(D)
          }, [
            C(h(R), { icon: "tabler:x" })
          ], 8, Ln))
        ]))), 128))
      ])) : L("", !0),
      e.target.kind === "record" && (e.cardinality === "many" || !s.value.length) ? (l(), te(Ga, {
        key: 1,
        "crm-id": e.crmId,
        "object-type": e.target.object_type,
        attributes: e.attributes,
        disabled: e.disabled,
        "model-value": e.cardinality === "one" ? s.value[0]?.id : "",
        placeholder: `Search ${h(oe)(e.target.object_type || "records")}…`,
        onSelect: g
      }, null, 8, ["crm-id", "object-type", "attributes", "disabled", "model-value", "placeholder"])) : e.target.kind !== "record" && (e.cardinality === "many" || !s.value.length) ? (l(), r("div", En, [
        e.target.kind === "principal" && _.value.length > 1 ? We((l(), r("select", {
          key: 0,
          "onUpdate:modelValue": b[0] || (b[0] = (x) => p.value = x),
          class: "crm-input",
          disabled: e.disabled,
          "aria-label": "Principal type"
        }, [
          b[2] || (b[2] = n("option", { value: "" }, "Choose type…", -1)),
          (l(!0), r(F, null, W(_.value, (x) => (l(), r("option", {
            key: x,
            value: x
          }, d(h(oe)(x)), 9, Dn))), 128))
        ], 8, On)), [
          [ga, p.value]
        ]) : L("", !0),
        We(n("input", {
          "onUpdate:modelValue": b[1] || (b[1] = (x) => i.value = x),
          class: "crm-input",
          disabled: e.disabled,
          placeholder: e.target.kind === "component" ? "Component ID" : "Directory ID",
          "aria-label": e.target.kind === "component" ? "Component ID" : "Directory ID",
          onKeyup: Xe(Ye(c, ["prevent"]), ["enter"])
        }, null, 40, Fn), [
          [et, i.value]
        ]),
        n("button", {
          type: "button",
          class: "crm-button",
          disabled: e.disabled || !i.value.trim() || !k.value,
          onClick: c
        }, [
          C(h(R), { icon: "tabler:plus" }),
          b[3] || (b[3] = Y("Add", -1))
        ], 8, Bn)
      ])) : L("", !0)
    ]));
  }
}), Pn = { class: "crm-filterbar" }, qn = ["aria-expanded", "aria-controls"], Wn = {
  key: 0,
  class: "crm-filter-count"
}, Un = ["id"], zn = {
  key: 0,
  class: "crm-filter-empty"
}, Kn = ["value", "onChange"], Yn = ["value"], Hn = ["value", "onChange"], Gn = ["value"], Qn = {
  key: 0,
  class: "crm-filter-novalue"
}, Jn = ["value", "onChange"], Zn = ["value", "onChange"], Xn = ["value"], el = ["onChange"], tl = ["value", "selected"], al = ["type", "value", "onInput"], nl = ["type", "value", "onInput"], ll = ["type", "value", "onInput"], rl = ["onClick"], ol = { class: "crm-filter-actions" }, sl = { class: "crm-filter-chips" }, il = ["onClick"], cl = { class: "crm-filter-chip-field" }, ul = { class: "crm-filter-chip-op" }, dl = {
  key: 0,
  class: "crm-filter-chip-value"
}, vl = /* @__PURE__ */ se({
  __name: "CrmFilterBar",
  props: {
    crmId: {},
    fields: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: o }) {
    const t = e, a = o, s = N(!1), i = Tt(), p = w(() => qt(t.fields)), _ = w(() => t.modelValue.filter(zt)), j = w(() => _.value.length);
    function k(M) {
      return Ke(t.fields, M.attr);
    }
    function A(M) {
      return Wt(k(M)?.data_type || "text");
    }
    function g(M) {
      return k(M)?.config?.choices || [];
    }
    function c(M) {
      return Array.isArray(M) ? M.map(String) : [];
    }
    function y(M) {
      return An(M, k(M));
    }
    function v(M) {
      const V = k(M)?.data_type || "text", $ = ge[M.op].arity;
      return $ === "none" ? "none" : V === "boolean" ? "bool" : V === "select" || V === "multi_select" ? $ === "list" ? "choices-multi" : "choices-single" : V === "relation" ? "relation" : V === "number" || V === "currency" ? $ === "two" ? "number-range" : "number" : V === "date" ? $ === "two" ? "date-range" : "date" : "text";
    }
    function b(M) {
      a("update:modelValue", M);
    }
    function x(M, V) {
      b(t.modelValue.map(($) => $.id === M ? { ...$, ...V } : $));
    }
    function D(M, V) {
      const $ = Ke(t.fields, V);
      if (!$) return;
      const T = xt($);
      b(t.modelValue.map((O) => O.id === M ? { ...T, id: M } : O));
    }
    function E(M, V) {
      const $ = t.modelValue.find((T) => T.id === M);
      $ && x(M, Sn($, V, k($)));
    }
    function z(M, V) {
      x(M, { value: V });
    }
    function K(M, V) {
      x(M, { value2: V });
    }
    function ae(M, V) {
      const $ = V.target;
      x(M, { value: [...$.selectedOptions].map((T) => T.value) });
    }
    function X() {
      const M = p.value[0];
      M && (b([...t.modelValue, xt(M)]), s.value = !0);
    }
    function Q(M) {
      b(t.modelValue.filter((V) => V.id !== M));
    }
    function U() {
      b([]);
    }
    function J(M, V) {
      M.currentTarget.contains(M.relatedTarget) || V();
    }
    return (M, V) => (l(), r("div", Pn, [
      n("div", {
        class: "crm-filter-add",
        onFocusout: V[1] || (V[1] = ($) => J($, () => s.value = !1))
      }, [
        n("button", {
          class: Z(["crm-button", { active: s.value || j.value > 0 }]),
          "aria-expanded": s.value,
          "aria-controls": h(i),
          onClick: V[0] || (V[0] = ($) => s.value = !s.value)
        }, [
          C(h(R), { icon: "tabler:filter" }),
          V[2] || (V[2] = Y("Filter", -1)),
          j.value ? (l(), r("b", Wn, d(j.value), 1)) : L("", !0)
        ], 10, qn),
        s.value ? (l(), r("div", {
          key: 0,
          id: h(i),
          class: "crm-filter-menu",
          role: "group",
          "aria-label": "Filter conditions"
        }, [
          e.modelValue.length ? L("", !0) : (l(), r("div", zn, "No conditions yet.")),
          (l(!0), r(F, null, W(e.modelValue, ($) => (l(), r("div", {
            key: $.id,
            class: "crm-filter-row"
          }, [
            n("select", {
              class: "crm-input",
              value: $.attr,
              "aria-label": "Filter field",
              onChange: (T) => D($.id, T.target.value)
            }, [
              (l(!0), r(F, null, W(p.value, (T) => (l(), r("option", {
                key: T.attr,
                value: T.attr
              }, d(T.label || h(oe)(T.attr)), 9, Yn))), 128))
            ], 40, Kn),
            n("select", {
              class: "crm-input",
              value: $.op,
              "aria-label": "Filter operator",
              onChange: (T) => E($.id, T.target.value)
            }, [
              (l(!0), r(F, null, W(A($), (T) => (l(), r("option", {
                key: T,
                value: T
              }, d(h(ge)[T].label), 9, Gn))), 128))
            ], 40, Hn),
            v($) === "none" ? (l(), r("span", Qn)) : v($) === "bool" ? (l(), r("select", {
              key: 1,
              class: "crm-input",
              value: String($.value === !0),
              "aria-label": "Filter value",
              onChange: (T) => z($.id, T.target.value === "true")
            }, [...V[3] || (V[3] = [
              n("option", { value: "true" }, "Yes", -1),
              n("option", { value: "false" }, "No", -1)
            ])], 40, Jn)) : v($) === "choices-single" ? (l(), r("select", {
              key: 2,
              class: "crm-input",
              value: String($.value ?? ""),
              "aria-label": "Filter value",
              onChange: (T) => z($.id, T.target.value)
            }, [
              V[4] || (V[4] = n("option", {
                value: "",
                disabled: ""
              }, "Select…", -1)),
              (l(!0), r(F, null, W(g($), (T) => (l(), r("option", {
                key: T,
                value: T
              }, d(T), 9, Xn))), 128))
            ], 40, Zn)) : v($) === "choices-multi" ? (l(), r("select", {
              key: 3,
              class: "crm-input crm-multi",
              multiple: "",
              "aria-label": "Filter values",
              onChange: (T) => ae($.id, T)
            }, [
              (l(!0), r(F, null, W(g($), (T) => (l(), r("option", {
                key: T,
                value: T,
                selected: c($.value).includes(T)
              }, d(T), 9, tl))), 128))
            ], 40, el)) : v($) === "relation" && h(Te)(k($)) ? (l(), te(Kt, {
              key: 4,
              class: "crm-filter-relation",
              "crm-id": e.crmId,
              target: h(Te)(k($)),
              cardinality: "one",
              "model-value": $.value,
              attributes: e.fields,
              "onUpdate:modelValue": (T) => z($.id, T ?? "")
            }, null, 8, ["crm-id", "target", "model-value", "attributes", "onUpdate:modelValue"])) : v($) === "number-range" || v($) === "date-range" ? (l(), r(F, { key: 5 }, [
              n("input", {
                class: "crm-input",
                type: v($) === "date-range" ? "date" : "number",
                value: $.value ?? "",
                "aria-label": "Filter range start",
                onInput: (T) => z($.id, T.target.value)
              }, null, 40, al),
              V[5] || (V[5] = n("span", { class: "crm-filter-dash" }, "–", -1)),
              n("input", {
                class: "crm-input",
                type: v($) === "date-range" ? "date" : "number",
                value: $.value2 ?? "",
                "aria-label": "Filter range end",
                onInput: (T) => K($.id, T.target.value)
              }, null, 40, nl)
            ], 64)) : (l(), r("input", {
              key: 6,
              class: "crm-input",
              type: v($) === "number" ? "number" : v($) === "date" ? "date" : "text",
              value: $.value ?? "",
              placeholder: "Value",
              "aria-label": "Filter value",
              onInput: (T) => z($.id, T.target.value)
            }, null, 40, ll)),
            n("button", {
              class: "crm-icon-button danger",
              title: "Remove condition",
              "aria-label": "Remove condition",
              onClick: (T) => Q($.id)
            }, [
              C(h(R), { icon: "tabler:x" })
            ], 8, rl)
          ]))), 128)),
          n("div", ol, [
            n("button", {
              class: "crm-button",
              onClick: X
            }, [
              C(h(R), { icon: "tabler:plus" }),
              V[6] || (V[6] = Y("Add condition", -1))
            ]),
            e.modelValue.length ? (l(), r("button", {
              key: 0,
              class: "crm-button danger-text",
              onClick: U
            }, "Clear all")) : L("", !0)
          ])
        ], 8, Un)) : L("", !0)
      ], 32),
      n("div", sl, [
        (l(!0), r(F, null, W(_.value, ($) => (l(), r("button", {
          key: $.id,
          class: "crm-filter-chip",
          onClick: (T) => Q($.id)
        }, [
          n("span", cl, d(y($).field), 1),
          n("span", ul, d(y($).op), 1),
          y($).value ? (l(), r("span", dl, d(y($).value), 1)) : L("", !0),
          C(h(R), { icon: "tabler:x" })
        ], 8, il))), 128))
      ])
    ]));
  }
}), ml = {
  key: 0,
  class: "crm-rels"
}, fl = ["href"], bl = ["onClick"], yl = {
  key: 2,
  class: "crm-rel plain"
}, pl = {
  key: 1,
  class: "crm-muted"
}, hl = {
  key: 1,
  class: "crm-muted",
  "aria-hidden": "true"
}, gl = {
  key: 2,
  class: "crm-struct"
}, kl = { class: "crm-struct-grid" }, $l = {
  key: 0,
  class: "crm-flag"
}, _l = {
  key: 1,
  class: "crm-flag-blank",
  "aria-hidden": "true"
}, wl = {
  key: 4,
  class: "crm-chips"
}, Cl = ["href"], jl = ["href"], Le = /* @__PURE__ */ se({
  __name: "ValueDisplay",
  props: {
    value: { type: [String, Number, Boolean, null, Array, Object], default: void 0 },
    attribute: { default: void 0 },
    compact: { type: Boolean },
    names: { default: void 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: o }) {
    const t = e, a = o, s = w(() => t.attribute?.data_type === "relation"), i = w(() => s.value ? ot(t.value, t.names, Te(t.attribute)) : []), p = w(() => t.attribute?.data_type === "boolean"), _ = w(() => st(t.value, t.attribute)), j = w(() => Array.isArray(t.value) && t.value.every((y) => y === null || typeof y != "object")), k = w(() => Dt(t.value, t.attribute)), A = w(() => k.value ? Ft(t.value) : []), g = w(() => {
      const y = `${A.value.length} field${A.value.length === 1 ? "" : "s"}`, v = t.attribute?.label?.trim();
      return v ? `${v} — ${y}` : y;
    }), c = w(() => (!s.value && j.value ? t.value : t.attribute?.data_type === "select" && t.value ? [t.value] : []).map((v) => ({ key: String(v), label: Ca(v) })));
    return (y, v) => s.value ? (l(), r("span", ml, [
      i.value.length ? (l(!0), r(F, { key: 0 }, W(i.value, (b) => (l(), r(F, {
        key: `${b.kind}:${b.type}:${b.id}`
      }, [
        b.href ? (l(), r("a", {
          key: 0,
          class: "crm-rel",
          href: b.href,
          target: "_blank",
          rel: "noopener"
        }, d(b.label), 9, fl)) : b.route ? (l(), r("button", {
          key: 1,
          type: "button",
          class: "crm-rel",
          onClick: Ye((x) => a("navigate", b.route), ["stop"])
        }, d(b.label), 9, bl)) : (l(), r("span", yl, d(b.label), 1))
      ], 64))), 128)) : (l(), r("span", pl, "—"))
    ])) : k.value && e.compact ? (l(), r("span", hl, "—")) : k.value ? (l(), r("details", gl, [
      n("summary", null, d(g.value), 1),
      n("dl", kl, [
        (l(!0), r(F, null, W(A.value, (b) => (l(), r("div", {
          key: b.label
        }, [
          n("dt", null, d(b.label), 1),
          n("dd", null, d(b.text), 1)
        ]))), 128))
      ])
    ])) : p.value && e.compact ? (l(), r(F, { key: 3 }, [
      e.value === !0 ? (l(), r("span", $l, d(e.attribute?.label || "Yes"), 1)) : (l(), r("span", _l))
    ], 64)) : c.value.length ? (l(), r("span", wl, [
      (l(!0), r(F, null, W(c.value, (b) => (l(), r("span", {
        key: b.key,
        class: "crm-chip"
      }, d(b.label), 1))), 128))
    ])) : e.attribute?.data_type === "email" && e.value ? (l(), r("a", {
      key: 5,
      class: "crm-link",
      href: `mailto:${e.value}`
    }, d(_.value), 9, Cl)) : e.attribute?.data_type === "url" && e.value ? (l(), r("a", {
      key: 6,
      class: "crm-link",
      href: String(e.value),
      target: "_blank",
      rel: "noopener"
    }, d(_.value), 9, jl)) : p.value && typeof e.value == "boolean" ? (l(), r("span", {
      key: 7,
      class: Z(["crm-boolean", { on: e.value === !0 }])
    }, [
      v[0] || (v[0] = n("span", null, null, -1)),
      Y(d(_.value), 1)
    ], 2)) : (l(), r("span", {
      key: 8,
      class: Z({ "crm-muted": _.value === "—", "crm-value-compact": e.compact })
    }, d(_.value), 3));
  }
}), Sl = { class: "crm-field" }, Il = { class: "crm-field-label" }, Rl = {
  key: 0,
  "aria-label": "required"
}, xl = {
  key: 0,
  class: "crm-field-help"
}, Ml = ["value", "disabled"], Vl = ["value"], Al = ["value", "disabled"], Tl = ["value"], Nl = {
  key: 3,
  class: "crm-switch"
}, Ll = ["checked", "disabled"], El = {
  key: 5,
  class: "crm-inline-error",
  role: "alert"
}, Ol = ["type", "value", "required", "min", "max", "minlength", "maxlength", "pattern", "disabled"], Dl = /* @__PURE__ */ se({
  __name: "FieldInput",
  props: {
    crmId: {},
    attribute: {},
    attributes: {},
    modelValue: { type: [String, Number, Boolean, null, Array, Object] },
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: o }) {
    const t = e, a = o, s = w(() => t.attribute.config || {});
    function i(A) {
      const g = A.target;
      t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? a("update:modelValue", g.value === "" ? void 0 : Number(g.value)) : t.attribute.data_type === "datetime" ? a("update:modelValue", g.value === "" ? void 0 : `${g.value}:00`) : a("update:modelValue", g.value);
    }
    function p(A) {
      const g = A.target;
      a("update:modelValue", [...g.selectedOptions].map((c) => c.value));
    }
    const _ = w(() => Te(t.attribute)), j = w(() => t.attribute.data_type === "email" ? "email" : t.attribute.data_type === "url" ? "url" : t.attribute.data_type === "date" ? "date" : t.attribute.data_type === "time" ? "time" : t.attribute.data_type === "datetime" ? "datetime-local" : t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? "number" : "text"), k = w(() => t.attribute.data_type === "datetime" && typeof t.modelValue == "string" ? t.modelValue.slice(0, 16) : t.modelValue ?? "");
    return (A, g) => (l(), r("label", Sl, [
      n("span", Il, [
        Y(d(e.attribute.label || e.attribute.attr), 1),
        s.value.required ? (l(), r("b", Rl, "*")) : L("", !0)
      ]),
      s.value.help || s.value.description ? (l(), r("span", xl, d(s.value.help || s.value.description), 1)) : L("", !0),
      e.attribute.data_type === "select" ? (l(), r("select", {
        key: 1,
        class: "crm-input",
        value: e.modelValue ?? "",
        disabled: e.disabled,
        onChange: i
      }, [
        g[2] || (g[2] = n("option", { value: "" }, "Select…", -1)),
        (l(!0), r(F, null, W(s.value.choices || [], (c) => (l(), r("option", {
          key: c,
          value: c
        }, d(c), 9, Vl))), 128))
      ], 40, Ml)) : e.attribute.data_type === "multi_select" ? (l(), r("select", {
        key: 2,
        class: "crm-input crm-multi",
        multiple: "",
        value: Array.isArray(e.modelValue) ? e.modelValue : [],
        disabled: e.disabled,
        onChange: p
      }, [
        (l(!0), r(F, null, W(s.value.choices || [], (c) => (l(), r("option", {
          key: c,
          value: c
        }, d(c), 9, Tl))), 128))
      ], 40, Al)) : e.attribute.data_type === "boolean" ? (l(), r("label", Nl, [
        n("input", {
          type: "checkbox",
          checked: e.modelValue === !0,
          disabled: e.disabled,
          onChange: g[0] || (g[0] = (c) => a("update:modelValue", c.target.checked))
        }, null, 40, Ll),
        g[3] || (g[3] = n("span", null, null, -1)),
        n("em", null, d(e.modelValue === !0 ? "Yes" : "No"), 1)
      ])) : e.attribute.data_type === "relation" && _.value ? (l(), te(Kt, {
        key: 4,
        "crm-id": e.crmId,
        target: _.value,
        cardinality: s.value.cardinality === "many" ? "many" : "one",
        "model-value": e.modelValue,
        attributes: e.attributes,
        disabled: e.disabled,
        "onUpdate:modelValue": g[1] || (g[1] = (c) => a("update:modelValue", c))
      }, null, 8, ["crm-id", "target", "cardinality", "model-value", "attributes", "disabled"])) : e.attribute.data_type === "relation" ? (l(), r("span", El, "This relation has no typed target.")) : (l(), r("input", {
        key: 6,
        class: "crm-input",
        type: j.value,
        value: k.value,
        placeholder: "",
        required: s.value.required,
        min: s.value.min,
        max: s.value.max,
        minlength: s.value.min_length,
        maxlength: s.value.max_length,
        pattern: s.value.pattern,
        disabled: e.disabled,
        onInput: i
      }, null, 40, Ol))
    ]));
  }
}), Fl = { class: "crm-dialog-head" }, Bl = {
  key: 0,
  class: "crm-inline-error",
  role: "alert"
}, Pl = { class: "crm-dialog-foot" }, ql = ["disabled"], Wl = ["disabled"], Yt = /* @__PURE__ */ se({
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
  setup(e, { emit: o }) {
    const t = e, a = o, s = ka({ ...t.record?.values || {} }), i = N(""), p = () => a("close"), _ = { content: { class: "crm-dialog-content" } }, j = w(() => t.attributes.filter((g) => Bt(g).form !== !1));
    function k(g, c) {
      c === void 0 || c === "" ? delete s[g] : s[g] = c;
    }
    function A() {
      const g = j.value.find((c) => c.config?.required && (s[c.attr] === void 0 || s[c.attr] === ""));
      if (g) {
        i.value = `${g.label || g.attr} is required.`;
        return;
      }
      i.value = "", a("save", { ...s });
    }
    return (g, c) => (l(), te(h(Ya), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: _,
      "aria-label": e.title,
      "onUpdate:visible": c[0] || (c[0] = (y) => {
        y || p();
      })
    }, {
      default: lt(() => [
        n("header", Fl, [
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
            C(h(R), { icon: "tabler:x" })
          ])
        ]),
        n("form", {
          class: "crm-dialog-body crm-form-grid crm-record-form",
          onSubmit: Ye(A, ["prevent"])
        }, [
          (l(!0), r(F, null, W(j.value, (y) => (l(), te(Dl, {
            key: y.attr,
            class: Z(`crm-field-span-${h(ja)(y)}`),
            "crm-id": e.crmId,
            attribute: y,
            attributes: e.schema,
            "model-value": s[y.attr],
            "onUpdate:modelValue": (v) => k(y.attr, v)
          }, null, 8, ["class", "crm-id", "attribute", "attributes", "model-value", "onUpdate:modelValue"]))), 128))
        ], 32),
        i.value ? (l(), r("div", Bl, d(i.value), 1)) : L("", !0),
        n("footer", Pl, [
          n("button", {
            type: "button",
            class: "crm-button",
            disabled: e.saving,
            onClick: p
          }, "Cancel", 8, ql),
          n("button", {
            type: "button",
            class: "crm-button primary",
            disabled: e.saving,
            onClick: A
          }, [
            C(h(R), {
              icon: e.saving ? "tabler:loader-2" : "tabler:check",
              class: Z({ spin: e.saving })
            }, null, 8, ["icon", "class"]),
            Y(d(e.saving ? "Saving…" : "Save"), 1)
          ], 8, Wl)
        ])
      ]),
      _: 1
    }, 8, ["aria-label"]));
  }
}), Ul = { class: "crm-page" }, zl = { class: "crm-page-head" }, Kl = { class: "crm-page-title" }, Yl = { class: "crm-page-actions" }, Hl = {
  key: 0,
  class: "crm-search crm-command"
}, Gl = ["placeholder"], Ql = {
  key: 0,
  class: "crm-command-scoped",
  title: "Typed scope tokens are applied as filters"
}, Jl = ["title"], Zl = ["aria-expanded", "aria-controls"], Xl = ["id"], er = ["checked", "disabled", "onChange"], tr = {
  class: "crm-segment",
  "aria-label": "View layout"
}, ar = ["aria-pressed"], nr = ["aria-pressed"], lr = ["aria-pressed"], rr = {
  class: "crm-viewsbar",
  role: "tablist",
  "aria-label": "Saved views"
}, or = ["aria-selected"], sr = ["aria-selected", "onClick"], ir = { class: "crm-vtab-save" }, cr = ["disabled"], ur = {
  key: 0,
  class: "crm-state"
}, dr = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, vr = { class: "crm-table-wrap" }, mr = { class: "crm-table" }, fr = ["onClick"], br = ["onClick"], yr = { class: "crm-avatar" }, pr = {
  key: 1,
  class: "crm-cell"
}, hr = ["aria-label", "onClick"], gr = {
  key: 0,
  class: "crm-empty"
}, kr = { class: "crm-empty-icon" }, $r = {
  key: 0,
  class: "crm-gridfoot"
}, _r = { class: "crm-mono" }, wr = ["disabled"], Cr = { class: "crm-foot-meta" }, jr = { class: "crm-mono" }, Sr = {
  key: 3,
  class: "crm-board"
}, Ir = ["onDrop"], Rr = { class: "crm-board-cards" }, xr = ["draggable", "onDragstart", "onClick"], Mr = { class: "crm-avatar" }, Vr = { key: 0 }, Ar = { key: 0 }, Tr = ["onClick"], Nr = {
  key: 4,
  class: "crm-feed"
}, Lr = { class: "crm-activity-icon" }, Er = ["onClick"], Or = ["datetime"], Dr = {
  key: 0,
  class: "crm-empty"
}, Fr = { class: "crm-empty-icon" }, Ie = 50, Je = 30, Br = /* @__PURE__ */ se({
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
  setup(e, { emit: o }) {
    const t = ["updated_at", "created_at", "record_id"], a = e, s = o, i = N([]), p = N({}), _ = N([]), j = N({}), k = N("table"), A = N(""), g = N(""), c = N([]), y = N(!0), v = N(!1), b = N(""), x = N(!1), D = N(!1), E = N(!1), z = Tt(), K = N(!1), ae = N(""), X = N(""), Q = N([]), U = N({ attr: "", dir: "asc" }), J = N([]), M = N(0), V = N(0), $ = N(0);
    let T = {};
    const O = w(() => xe(a.attributes, a.object.type)), S = w(() => it(O.value)), q = w(() => Sa(O.value)), de = w(() => [...a.views.filter((m) => m.object_type === a.object.type), ...Q.value]), me = w(() => [...Rn(J.value, O.value), ...c.value]), H = w(() => Ia(a.pipelines, a.object)), be = w(() => Object.fromEntries(O.value.map((m) => [m.attr, m]))), ke = w(() => new Set(O.value.map((m) => m.attr))), De = w(() => a.views.find((m) => m.object_type === a.object.type && (m.layout === "table" || !m.layout) && Array.isArray(m.spec?.columns) && (m.spec?.columns?.length || 0) > 0)), He = w(() => {
      const m = De.value?.spec?.columns?.filter((u) => ke.value.has(u));
      return m && m.length ? m : Ra(O.value);
    }), P = N(null), I = w(() => {
      const m = P.value ? P.value.filter((u) => ke.value.has(u)) : [];
      return m.length ? m : He.value;
    }), ee = w(() => Object.fromEntries(i.value.map((m) => [m.record_id, m]))), ye = w(() => me.value.length > 0 || g.value.trim() !== ""), Se = w(() => i.value.length), Fe = w(() => Se.value < M.value), Xt = w(() => Object.values(j.value).reduce((m, u) => m + u.total, 0)), mt = w(() => {
      const m = (u) => u === 1 ? he(a.object).toLowerCase() : a.object.label.toLowerCase();
      return k.value === "board" ? `${Xt.value} in ${H.value?.label || "pipeline"}` : ye.value ? `${M.value} of ${V.value} ${m(M.value)}` : `${V.value} ${m(V.value)}`;
    }), ea = w(() => `${Se.value ? 1 : 0}–${Se.value} of ${M.value}`);
    function ft() {
      const u = (T[a.crmId] || {})[a.object.type];
      return u && typeof u == "object" ? u : {};
    }
    async function Ge(m) {
      const u = { ...T[a.crmId] || {} };
      u[a.object.type] = { ...ft(), ...m }, T = { ...T, [a.crmId]: u }, await Na(T);
    }
    async function bt(m) {
      try {
        await Ge(m);
      } catch (u) {
        ne.toast({ severity: "error", summary: "Could not save view preferences", detail: re(u, "Profile write failed.") });
      }
    }
    function ta(m) {
      if (m === S.value?.attr) return;
      const u = P.value ? [...P.value] : [...I.value], f = u.indexOf(m);
      f >= 0 ? u.splice(f, 1) : u.push(m), P.value = u, bt({ columns: u });
    }
    function aa(m) {
      m.currentTarget.contains(m.relatedTarget) || (E.value = !1);
    }
    function yt(m) {
      if (!m) return "";
      for (const u of q.value) {
        const f = m.values[u.attr];
        if (!(f == null || f === "")) {
          if (u.data_type === "relation") {
            const B = ot(f, p.value, u.config?.target);
            if (B.length) return B.map((G) => G.label).join(", ");
          }
          return st(f, u);
        }
      }
      return "";
    }
    function $e(m, u = "") {
      return m ? Ae(m, O.value) : u;
    }
    async function Be(m, u) {
      ze(m, a.object.type, u, a.attributes);
      const f = O.value.filter((G) => G.data_type === "relation"), B = /* @__PURE__ */ new Set();
      for (const G of m) for (const ue of f) for (const ie of Ta(G.values[ue.attr])) u[ie] || B.add(ie);
      B.size && ze(await Re(a.crmId, [...B]), "", u, a.attributes);
    }
    async function ce(m = {}) {
      const u = m.background ? Math.max(Ie, i.value.length) : Ie;
      m.background || (y.value = !0, b.value = "", $.value = 0);
      try {
        const [f, B, G] = await Promise.all([
          wt(a.crmId, a.object.type, { filters: me.value, sort: U.value.attr ? U.value : void 0, search: g.value, limit: u, offset: 0 }),
          Et(a.crmId, a.object.type),
          tt(a.crmId, void 0, 100)
        ]);
        i.value = f.rows, M.value = f.total, V.value = B, _.value = G, $.value = Math.max(0, f.rows.length - Ie), b.value = "";
        const ue = {};
        await Be(f.rows, ue), p.value = ue, k.value === "board" && await pt();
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
          $.value += Ie;
          const m = await wt(a.crmId, a.object.type, { filters: me.value, sort: U.value.attr ? U.value : void 0, search: g.value, limit: Ie, offset: $.value });
          i.value = [...i.value, ...m.rows], M.value = m.total;
          const u = { ...p.value };
          await Be(m.rows, u), p.value = u;
        } catch (m) {
          ne.toast({ severity: "error", summary: "Could not load more", detail: re(m, "CRM query failed.") });
        } finally {
          v.value = !1;
        }
      }
    }
    async function pt() {
      if (!H.value) {
        j.value = {};
        return;
      }
      const m = await Ct(a.crmId, H.value.collection_id, { limit: Je, offset: 0 }), u = Object.values(m).flatMap((ie) => ie.records.map((_e) => _e.record_id)), f = u.length ? await Re(a.crmId, u) : [], B = Object.fromEntries(f.map((ie) => [ie.record_id, ie])), G = {};
      for (const ie of _t(H.value)) {
        const _e = m[ie.stage_id] || { records: [], total: 0 };
        G[ie.stage_id] = { rows: _e.records.map((pe) => B[pe.record_id]).filter(Boolean), total: _e.total };
      }
      const ue = { ...p.value };
      await Be(f, ue), j.value = G, p.value = ue;
    }
    async function la(m) {
      const u = j.value[m.stage_id];
      if (!H.value || !u || u.rows.length >= u.total) return;
      const f = await Ct(a.crmId, H.value.collection_id, { limit: Je, offset: u.rows.length }), B = (f[m.stage_id]?.records || []).map((pe) => pe.record_id), G = B.length ? await Re(a.crmId, B) : [], ue = Object.fromEntries(G.map((pe) => [pe.record_id, pe])), ie = B.map((pe) => ue[pe]).filter(Boolean), _e = { ...p.value };
      await Be(ie, _e), j.value = { ...j.value, [m.stage_id]: { rows: [...u.rows, ...ie], total: f[m.stage_id]?.total || u.total } }, p.value = _e;
    }
    function ra(m) {
      U.value = { attr: m, dir: U.value.attr === m && U.value.dir === "asc" ? "desc" : "asc" }, bt({ sort: U.value }), ce();
    }
    async function oa(m) {
      D.value = !0;
      const u = Ma(a.object.type);
      try {
        await Ue(a.crmId, _n(u, a.object.type, O.value, m)), ne.toast({ severity: "success", summary: `${he(a.object)} created`, detail: Ae({ record_id: u, values: m }, O.value) }), x.value = !1, await ce(), s("navigate", Ce(a.object.type, u));
      } catch (f) {
        ne.toast({ severity: "error", summary: "Could not create record", detail: re(f, "CRM write failed.") });
      } finally {
        D.value = !1;
      }
    }
    async function sa(m, u) {
      if (!H.value) return;
      const f = Object.entries(j.value).find(([, B]) => B.rows.some((G) => G.record_id === m.record_id))?.[0];
      if (f !== u.stage_id)
        try {
          await Ue(a.crmId, [{ type: je.membershipSet, body: { collection_id: H.value.collection_id, record_id: m.record_id, stage_id: u.stage_id, position: (j.value[u.stage_id]?.total || 0) + 1, ...f ? { from_stage_id: f } : {} } }]), ne.toast({ severity: "success", summary: "Stage updated", detail: $e(m) }), await ce();
        } catch (B) {
          ne.toast({ severity: "error", summary: "Could not move record", detail: re(B, "CRM write failed.") });
        }
    }
    function ia(m) {
      return String(m.payload?.title || m.activity_type || "Activity");
    }
    function ca(m) {
      X.value = m.view_id, A.value = "", c.value = [], g.value = "", J.value = m.layout === "board" ? [] : xn(m.spec?.filters, O.value);
      const u = Array.isArray(m.spec?.columns) ? m.spec.columns.filter((f) => ke.value.has(f)) : [];
      u.length && (P.value = u.slice(), Ge({ columns: u })), m.spec?.sort?.attr && (U.value = { attr: m.spec.sort.attr, dir: m.spec.sort.dir === "desc" ? "desc" : "asc" }), m.layout === "board" && H.value ? k.value = "board" : m.layout === "timeline" ? k.value = "timeline" : k.value = "table", ce();
    }
    function ua() {
      X.value = "", J.value = [], A.value = "", c.value = [], g.value = "", ce();
    }
    function ht() {
      const m = ae.value.trim();
      m && (da(m), ae.value = "", K.value = !1);
    }
    async function da(m) {
      const u = `private:${a.object.type}:${Va(m) || "view"}`, f = k.value === "board" ? { columns: I.value, sort: U.value } : { filters: me.value, columns: I.value, sort: U.value }, B = { view_id: u, object_type: a.object.type, name: m, layout: k.value, spec: f };
      k.value === "board" && H.value && (B.collection_id = H.value.collection_id);
      try {
        const G = [...Q.value.filter((ue) => ue.view_id !== u), B];
        Q.value = G, await Ge({ views: G }), ne.toast({ severity: "success", summary: "View saved", detail: m });
      } catch (G) {
        ne.toast({ severity: "error", summary: "Could not save view", detail: re(G, "CRM write failed.") });
      }
    }
    async function gt() {
      try {
        T = await Aa();
      } catch (f) {
        T = {}, ne.toast({ severity: "error", summary: "Could not load view preferences", detail: re(f, "Profile read failed.") });
      }
      const m = ft();
      Q.value = Array.isArray(m.views) ? m.views.filter((f) => f && f.object_type === a.object.type && f.view_id.startsWith(`private:${a.object.type}:`)) : [], Array.isArray(m.columns) && m.columns.length && (P.value = m.columns.slice());
      const u = De.value?.spec?.sort;
      m.sort?.attr ? U.value = { attr: m.sort.attr, dir: m.sort.dir === "desc" ? "desc" : "asc" } : u?.attr && (ke.value.has(u.attr) || t.includes(u.attr)) ? U.value = { attr: u.attr, dir: u.dir === "desc" ? "desc" : "asc" } : U.value = { attr: S.value?.attr || "", dir: "asc" };
    }
    function va() {
      const { filters: m, text: u } = Vn(A.value, O.value);
      c.value = m, g.value = u;
    }
    function ma() {
      va(), ce();
    }
    ve(() => k.value, (m) => {
      m === "board" && pt();
    }), ve(() => a.object.type, async () => {
      k.value = "table", A.value = "", g.value = "", c.value = [], E.value = !1, J.value = [], P.value = null, X.value = "", await gt(), await ce();
    }), ve(() => JSON.stringify(me.value), () => ce()), ve(() => a.revision, () => {
      ce({ background: !0 });
    });
    let Me;
    return ve(A, () => {
      Me && clearTimeout(Me), Me = setTimeout(ma, 250);
    }), Nt(() => {
      Me && clearTimeout(Me);
    }), Ee(async () => {
      await gt(), await ce();
    }), (m, u) => (l(), r("section", Ul, [
      n("header", zl, [
        n("div", Kl, [
          u[16] || (u[16] = n("span", { class: "crm-eyebrow" }, "Records", -1)),
          n("h1", null, d(e.object.label), 1)
        ]),
        n("div", Yl, [
          k.value !== "board" ? (l(), r("label", Hl, [
            C(h(R), { icon: "tabler:search" }),
            We(n("input", {
              "onUpdate:modelValue": u[0] || (u[0] = (f) => A.value = f),
              type: "search",
              placeholder: `Search ${e.object.label.toLowerCase()} · attr:value…`,
              "aria-label": "Search and scope"
            }, null, 8, Gl), [
              [et, A.value]
            ]),
            c.value.length ? (l(), r("kbd", Ql, d(c.value.length) + " scoped", 1)) : L("", !0)
          ])) : L("", !0),
          k.value !== "board" ? (l(), te(vl, {
            key: 1,
            modelValue: J.value,
            "onUpdate:modelValue": u[1] || (u[1] = (f) => J.value = f),
            "crm-id": e.crmId,
            fields: O.value
          }, null, 8, ["modelValue", "crm-id", "fields"])) : L("", !0),
          n("span", {
            class: "crm-count",
            title: mt.value
          }, d(mt.value), 9, Jl),
          k.value === "table" ? (l(), r("div", {
            key: 2,
            class: "crm-colpicker",
            onFocusout: aa
          }, [
            n("button", {
              class: Z(["crm-icon-button", { active: E.value }]),
              title: "Columns",
              "aria-label": "Columns",
              "aria-expanded": E.value,
              "aria-controls": h(z),
              onClick: u[2] || (u[2] = (f) => E.value = !E.value)
            }, [
              C(h(R), { icon: "tabler:columns-3" })
            ], 10, Zl),
            E.value ? (l(), r("div", {
              key: 0,
              id: h(z),
              class: "crm-colmenu",
              role: "group",
              "aria-label": "Visible columns"
            }, [
              u[17] || (u[17] = n("span", { class: "crm-colmenu-label" }, "Columns", -1)),
              (l(!0), r(F, null, W(O.value, (f) => (l(), r("label", {
                key: f.attr,
                class: "crm-colopt"
              }, [
                n("input", {
                  type: "checkbox",
                  checked: I.value.includes(f.attr),
                  disabled: f.attr === S.value?.attr,
                  onChange: (B) => ta(f.attr)
                }, null, 40, er),
                n("span", null, d(f.label || f.attr), 1)
              ]))), 128))
            ], 8, Xl)) : L("", !0)
          ], 32)) : L("", !0),
          n("div", tr, [
            n("button", {
              class: Z({ active: k.value === "table" }),
              "aria-label": "Table view",
              "aria-pressed": k.value === "table",
              onClick: u[3] || (u[3] = (f) => k.value = "table")
            }, [
              C(h(R), { icon: "tabler:table" })
            ], 10, ar),
            H.value ? (l(), r("button", {
              key: 0,
              class: Z({ active: k.value === "board" }),
              "aria-label": "Board view",
              "aria-pressed": k.value === "board",
              onClick: u[4] || (u[4] = (f) => k.value = "board")
            }, [
              C(h(R), { icon: "tabler:layout-kanban" })
            ], 10, nr)) : L("", !0),
            n("button", {
              class: Z({ active: k.value === "timeline" }),
              "aria-label": "Timeline view",
              "aria-pressed": k.value === "timeline",
              onClick: u[5] || (u[5] = (f) => k.value = "timeline")
            }, [
              C(h(R), { icon: "tabler:timeline-event" })
            ], 10, lr)
          ]),
          e.canWrite ? (l(), r("button", {
            key: 3,
            class: "crm-button primary",
            onClick: u[6] || (u[6] = (f) => x.value = !0)
          }, [
            C(h(R), { icon: "tabler:plus" }),
            Y("New " + d(h(he)(e.object)), 1)
          ])) : L("", !0)
        ])
      ]),
      n("div", rr, [
        n("button", {
          class: Z(["crm-vtab", { active: !X.value }]),
          role: "tab",
          "aria-selected": !X.value,
          onClick: ua
        }, "All " + d(e.object.label.toLowerCase()), 11, or),
        (l(!0), r(F, null, W(de.value, (f) => (l(), r("button", {
          key: f.view_id,
          class: Z(["crm-vtab", { active: X.value === f.view_id }]),
          role: "tab",
          "aria-selected": X.value === f.view_id,
          onClick: (B) => ca(f)
        }, d(f.name), 11, sr))), 128)),
        n("div", ir, [
          K.value ? (l(), r(F, { key: 1 }, [
            We(n("input", {
              "onUpdate:modelValue": u[8] || (u[8] = (f) => ae.value = f),
              class: "crm-input",
              placeholder: "Name this view",
              "aria-label": "View name",
              onKeyup: [
                Xe(ht, ["enter"]),
                u[9] || (u[9] = Xe((f) => K.value = !1, ["esc"]))
              ]
            }, null, 544), [
              [et, ae.value]
            ]),
            n("button", {
              class: "crm-button primary small",
              disabled: !ae.value.trim(),
              onClick: ht
            }, [
              C(h(R), { icon: "tabler:device-floppy" }),
              u[19] || (u[19] = Y("Save", -1))
            ], 8, cr),
            n("button", {
              class: "crm-button small",
              onClick: u[10] || (u[10] = (f) => K.value = !1)
            }, "Cancel")
          ], 64)) : (l(), r("button", {
            key: 0,
            class: "crm-vtab add",
            onClick: u[7] || (u[7] = (f) => K.value = !0)
          }, [
            C(h(R), { icon: "tabler:plus" }),
            u[18] || (u[18] = Y("Save view", -1))
          ]))
        ])
      ]),
      y.value ? (l(), r("div", ur, [
        C(h(R), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        Y(" Loading " + d(e.object.label.toLowerCase()) + "…", 1)
      ])) : b.value ? (l(), r("div", dr, [
        C(h(R), { icon: "tabler:alert-circle" }),
        n("div", null, [
          n("strong", null, d(e.object.label) + " could not load", 1),
          n("span", null, d(b.value), 1)
        ]),
        n("button", {
          class: "crm-button",
          onClick: u[11] || (u[11] = (f) => ce())
        }, "Try again")
      ])) : k.value === "table" ? (l(), r(F, { key: 2 }, [
        n("div", vr, [
          n("table", mr, [
            n("thead", null, [
              n("tr", null, [
                (l(!0), r(F, null, W(I.value, (f) => (l(), r("th", { key: f }, [
                  n("button", {
                    onClick: (B) => ra(f)
                  }, [
                    Y(d(be.value[f]?.label || f), 1),
                    U.value.attr === f ? (l(), te(h(R), {
                      key: 0,
                      icon: U.value.dir === "asc" ? "tabler:chevron-up" : "tabler:chevron-down"
                    }, null, 8, ["icon"])) : L("", !0)
                  ], 8, fr)
                ]))), 128)),
                u[20] || (u[20] = n("th", { "aria-label": "Open" }, null, -1))
              ])
            ]),
            n("tbody", null, [
              (l(!0), r(F, null, W(i.value, (f) => (l(), r("tr", {
                key: f.record_id
              }, [
                (l(!0), r(F, null, W(I.value, (B) => (l(), r("td", { key: B }, [
                  B === S.value?.attr ? (l(), r("button", {
                    key: 0,
                    type: "button",
                    class: "crm-name-cell crm-row-link",
                    onClick: (G) => s("navigate", h(Ce)(e.object.type, f.record_id))
                  }, [
                    n("span", yr, d(h(Ne)($e(f))), 1),
                    n("strong", null, d($e(f)), 1)
                  ], 8, br)) : (l(), r("span", pr, [
                    C(Le, {
                      value: f.values[B],
                      attribute: be.value[B],
                      names: p.value,
                      compact: "",
                      onNavigate: u[12] || (u[12] = (G) => s("navigate", G))
                    }, null, 8, ["value", "attribute", "names"])
                  ]))
                ]))), 128)),
                n("td", null, [
                  n("button", {
                    type: "button",
                    class: "crm-row-open",
                    "aria-label": `Open ${$e(f)}`,
                    onClick: (B) => s("navigate", h(Ce)(e.object.type, f.record_id))
                  }, [
                    C(h(R), {
                      icon: "tabler:chevron-right",
                      class: "crm-row-arrow"
                    })
                  ], 8, hr)
                ])
              ]))), 128))
            ])
          ]),
          i.value.length ? L("", !0) : (l(), r("div", gr, [
            n("span", kr, [
              C(h(R), { icon: "tabler:address-book-off" })
            ]),
            n("h2", null, d(ye.value ? "No matching records" : `No ${e.object.label.toLowerCase()} yet`), 1),
            n("p", null, d(ye.value ? "Try a different search or clear the filters." : `Create the first ${h(he)(e.object).toLowerCase()} to get started.`), 1),
            !ye.value && e.canWrite ? (l(), r("button", {
              key: 0,
              class: "crm-button primary",
              onClick: u[13] || (u[13] = (f) => x.value = !0)
            }, [
              C(h(R), { icon: "tabler:plus" }),
              Y("New " + d(h(he)(e.object)), 1)
            ])) : L("", !0)
          ]))
        ]),
        i.value.length ? (l(), r("footer", $r, [
          n("span", _r, d(ea.value), 1),
          Fe.value ? (l(), r("button", {
            key: 0,
            class: "crm-button",
            disabled: v.value,
            onClick: na
          }, [
            v.value ? (l(), te(h(R), {
              key: 0,
              icon: "tabler:loader-2",
              class: "spin"
            })) : L("", !0),
            Y("Load " + d(Math.min(Ie, M.value - Se.value)) + " more", 1)
          ], 8, wr)) : L("", !0),
          u[22] || (u[22] = n("span", { class: "crm-grow" }, null, -1)),
          n("span", Cr, [
            u[21] || (u[21] = Y("sorted by ", -1)),
            n("span", jr, d(U.value.attr) + " " + d(U.value.dir), 1)
          ])
        ])) : L("", !0)
      ], 64)) : k.value === "board" && H.value ? (l(), r("div", Sr, [
        (l(!0), r(F, null, W(h(_t)(H.value), (f) => (l(), r("section", {
          key: f.stage_id,
          class: "crm-board-column",
          onDragover: u[14] || (u[14] = Ye(() => {
          }, ["prevent"])),
          onDrop: (B) => e.canWrite && B.dataTransfer?.getData("text/plain") && ee.value[B.dataTransfer.getData("text/plain")] && sa(ee.value[B.dataTransfer.getData("text/plain")], f)
        }, [
          n("header", null, [
            n("span", null, d(f.label), 1),
            n("b", null, d(j.value[f.stage_id]?.total ?? 0), 1)
          ]),
          n("div", Rr, [
            (l(!0), r(F, null, W(j.value[f.stage_id]?.rows || [], (B) => (l(), r("button", {
              key: B.record_id,
              class: "crm-board-card",
              draggable: e.canWrite,
              onDragstart: (G) => e.canWrite && G.dataTransfer?.setData("text/plain", B.record_id),
              onClick: (G) => s("navigate", h(Ce)(e.object.type, B.record_id))
            }, [
              n("span", Mr, d(h(Ne)($e(B))), 1),
              n("span", null, [
                n("strong", null, d($e(B)), 1),
                yt(B) ? (l(), r("small", Vr, d(yt(B)), 1)) : L("", !0)
              ])
            ], 40, xr))), 128)),
            (j.value[f.stage_id]?.rows || []).length ? (j.value[f.stage_id]?.total ?? 0) > (j.value[f.stage_id]?.rows.length ?? 0) ? (l(), r("button", {
              key: 1,
              class: "crm-button ghost small crm-lane-more",
              onClick: (B) => la(f)
            }, "Load " + d(Math.min(Je, (j.value[f.stage_id]?.total ?? 0) - (j.value[f.stage_id]?.rows.length ?? 0))) + " more", 9, Tr)) : L("", !0) : (l(), r("p", Ar, "No records in " + d(f.label), 1))
          ])
        ], 40, Ir))), 128))
      ])) : (l(), r("div", Nr, [
        (l(!0), r(F, null, W(_.value, (f) => (l(), r("article", {
          key: f.activity_id,
          class: "crm-feed-item"
        }, [
          n("span", Lr, [
            C(h(R), {
              icon: f.activity_type === "call" ? "tabler:phone" : f.activity_type === "email" ? "tabler:mail" : f.activity_type === "meeting" ? "tabler:calendar" : "tabler:note"
            }, null, 8, ["icon"])
          ]),
          n("div", null, [
            n("strong", null, d(ia(f)), 1),
            n("p", null, [
              f.record_id && ee.value[f.record_id] ? (l(), r("button", {
                key: 0,
                onClick: (B) => s("navigate", h(Ce)(e.object.type, f.record_id))
              }, d($e(ee.value[f.record_id], f.record_id)), 9, Er)) : L("", !0),
              n("span", null, d(f.activity_type), 1)
            ])
          ]),
          n("time", {
            datetime: f.occurred_at
          }, d(h(xa)(f.occurred_at)), 9, Or)
        ]))), 128)),
        _.value.length ? L("", !0) : (l(), r("div", Dr, [
          n("span", Fr, [
            C(h(R), { icon: "tabler:timeline-event" })
          ]),
          u[23] || (u[23] = n("h2", null, "No activity yet", -1)),
          u[24] || (u[24] = n("p", null, "Calls, emails, meetings, and notes will appear here.", -1))
        ]))
      ])),
      x.value ? (l(), te(Yt, {
        key: 5,
        "crm-id": e.crmId,
        title: `New ${h(he)(e.object)}`,
        attributes: O.value,
        schema: e.attributes,
        saving: D.value,
        onClose: u[15] || (u[15] = (f) => x.value = !1),
        onSave: oa
      }, null, 8, ["crm-id", "title", "attributes", "schema", "saving"])) : L("", !0)
    ]));
  }
}), Pr = 8e3, Mt = /* @__PURE__ */ new Map();
function qr(e) {
  if (customElements.get(e)) return Promise.resolve();
  const o = Mt.get(e);
  if (o) return o;
  const t = Promise.resolve().then(() => _a(e, { timeoutMs: Pr })).then(() => {
  }).catch((a) => {
    console.warn(`CRM record panel <${e}> is unavailable.`, a);
  });
  return Mt.set(e, t), t;
}
const Wr = {
  meeting: "Meeting",
  call: "Call",
  email: "Email",
  note: "Note",
  task: "Task"
}, Ur = {
  meeting: "tabler:calendar-event",
  call: "tabler:phone",
  email: "tabler:mail",
  note: "tabler:note",
  task: "tabler:checkbox"
}, zr = {
  in: "Inbound",
  inbound: "Inbound",
  out: "Outbound",
  outbound: "Outbound"
}, Kr = {
  scheduled: "Scheduled",
  completed: "Completed",
  rescheduled: "Rescheduled",
  no_show: "No show",
  canceled: "Canceled",
  cancelled: "Canceled"
}, Yr = "meeting";
function le(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Oe(e) {
  return le(e).toLowerCase();
}
function dt(e) {
  return Wr[Oe(e)] || oe(le(e)) || "Activity";
}
function Hr(e) {
  return Ur[Oe(e)] || "tabler:point";
}
function Gr(e) {
  const o = Oe(e);
  return o ? zr[o] || oe(o) : "";
}
function Qr(e) {
  const o = Oe(e);
  return o ? Kr[o] || oe(o) : "";
}
function Jr(e) {
  const o = typeof e == "number" ? e : Number.parseFloat(le(e));
  if (!Number.isFinite(o) || o <= 0) return "";
  const t = Math.round(o / 60);
  if (t < 1) return "Under a minute";
  if (t < 60) return `${t} min`;
  const a = Math.floor(t / 60), s = t % 60;
  return s === 0 ? `${a} hr` : `${a} hr ${s} min`;
}
function Zr(e) {
  return le(e.payload?.title) || dt(e.activity_type);
}
function Xr(e) {
  const t = (le(e).split("@")[0] ?? "").split(/[._+-]+/).filter((a) => a !== "");
  return t.length ? t.map((a) => a.charAt(0).toUpperCase() + a.slice(1)).join(" ") : le(e);
}
function eo(e, o = "") {
  const t = e.payload?.attendee_emails, a = Array.isArray(t) ? t : [], s = le(o).toLowerCase(), i = /* @__PURE__ */ new Set(), p = [];
  for (const _ of a) {
    const j = le(typeof _ == "string" ? _ : _?.email), k = j.toLowerCase();
    !j || k === s || i.has(k) || (i.add(k), p.push({ name: Xr(j), email: j }));
  }
  return p;
}
function Ht(e) {
  const o = e, t = le(o.external_id);
  if (!t) return "";
  const a = le(o.source);
  return a && t.startsWith(`${a}:`) ? t.slice(a.length + 1) : t;
}
function vt(e) {
  return Oe(e.activity_type) === Yr;
}
function to(e) {
  const o = [];
  for (const t of e) {
    if (!vt(t)) continue;
    const a = Ht(t);
    a && !o.includes(a) && o.push(a);
  }
  return o;
}
function ao(e, o) {
  const t = Math.max(1, Math.floor(o)), a = [];
  for (let s = 0; s < e.length; s += t) a.push(e.slice(s, s + t));
  return a;
}
function no(e) {
  const o = {};
  if (!Array.isArray(e)) return o;
  for (const t of e) {
    const a = t ?? {}, s = le(a.meeting_id);
    if (!s) continue;
    const i = Array.isArray(a.refs) ? a.refs : [];
    for (const p of i) {
      const _ = le(p?.external_id);
      _ && (o[_] = s);
    }
  }
  return o;
}
function lo(e) {
  const o = le(e);
  return o ? `/meetings/${encodeURIComponent(o)}` : "";
}
function ro(e, o) {
  if (!vt(e)) return "";
  const t = Ht(e);
  return t ? lo(o[t] || "") : "";
}
function oo(e) {
  const o = e, t = [{ key: "type", label: dt(e.activity_type) }], a = Jr(o.duration_sec);
  a && t.push({ key: "duration", label: a, icon: "tabler:clock" });
  const s = Gr(o.direction);
  s && t.push({ key: "direction", label: s, icon: "tabler:arrows-left-right" });
  const i = Qr(o.outcome);
  return i && t.push({ key: "outcome", label: i, icon: "tabler:flag" }), o.has_transcript === !0 && t.push({ key: "transcript", label: "Transcript", icon: "tabler:file-text" }), e.due_at && e.done !== !0 && t.push({ key: "due", label: "Open", icon: "tabler:hourglass" }), t;
}
function so(e) {
  const o = le(e.source);
  return o ? oe(o.toLowerCase()) : "";
}
const io = ["title", "attendee_emails"];
function co(e) {
  const o = e.payload;
  if (!jt(o)) return [];
  const t = {};
  for (const [a, s] of Object.entries(o))
    io.includes(a) || s == null || s === "" || Array.isArray(s) && s.length === 0 || jt(s) && Object.keys(s).length === 0 || (t[a] = s);
  return Object.keys(t).length ? Ft(t).filter((a) => a.text !== "" && a.text !== "—") : [];
}
function Gt(e, o) {
  const t = le(e.record_id);
  return t && t !== le(o) ? t : "";
}
function uo(e) {
  for (const o of e) {
    const t = le(o.occurred_at);
    if (t) return t;
  }
  return "";
}
function Ze(e, o, t) {
  if (!t.id || !t.type) return;
  const a = `${t.direction}|${t.attr}|${t.id}`;
  o.has(a) || (o.add(a), e.push(t));
}
function Qt(e, o = []) {
  if (!e) return [];
  const t = [], a = /* @__PURE__ */ new Set();
  for (const s of e.associations?.outgoing || [])
    Ze(t, a, { id: s.target.id, type: s.target.type, attr: s.attr, direction: "outgoing" });
  for (const s of o)
    if (s.data_type === "relation")
      for (const i of rt(e.values[s.attr]))
        i.kind === "record" && Ze(t, a, { id: i.id, type: i.type, attr: s.attr, direction: "outgoing" });
  for (const s of e.associations?.incoming || [])
    Ze(t, a, { id: s.source.id, type: s.source.type, attr: s.attr, direction: "incoming" });
  return t;
}
function vo(e, o, t) {
  const a = e.direction === "outgoing" ? t : e.type;
  return xe(o, a).find((i) => i.attr === e.attr)?.label?.trim() || oe(e.attr);
}
function Jt(e, o) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const p = t.get(i.type);
    p ? p.push(i) : t.set(i.type, [i]);
  }
  const a = o.map((i) => i.type).filter((i) => t.has(i)), s = [...t.keys()].filter((i) => !a.includes(i));
  return [...a, ...s].map((i) => ({
    type: i,
    label: o.find((p) => p.type === i)?.label || oe(i),
    rows: t.get(i) || []
  }));
}
const Zt = 5;
function mo(e, o, t = Zt) {
  const a = [];
  for (const s of Jt(e, o))
    for (const i of s.rows.slice(0, t)) a.includes(i.id) || a.push(i.id);
  return a;
}
const fo = {
  key: 0,
  class: "crm-card crm-fields-card"
}, bo = { class: "crm-fields-kind" }, yo = { class: "crm-fields" }, po = {
  key: 1,
  class: "crm-card crm-more-card"
}, ho = { class: "crm-more-summary" }, go = { class: "crm-fields" }, ko = /* @__PURE__ */ se({
  __name: "RecordFields",
  props: {
    record: {},
    fields: {},
    names: {},
    stated: { default: () => [] }
  },
  emits: ["navigate"],
  setup(e, { emit: o }) {
    const t = e, a = o, s = w(() => La(t.fields)), i = w(() => Ea(s.value.reading, t.record.values, t.stated)), p = w(() => Oa(s.value.reading, s.value.system, t.record.values));
    function _(j) {
      return Dt(t.record.values[j.attr], j);
    }
    return (j, k) => (l(), r(F, null, [
      i.value.length ? (l(), r("section", fo, [
        (l(!0), r(F, null, W(i.value, (A) => (l(), r("div", {
          key: A.key,
          class: "crm-fields-group"
        }, [
          n("p", bo, d(A.label), 1),
          n("dl", yo, [
            (l(!0), r(F, null, W(A.fields, (g) => (l(), r("div", {
              key: g.attr,
              class: Z({ stacked: _(g) })
            }, [
              n("dt", null, d(g.label || g.attr), 1),
              n("dd", null, [
                C(Le, {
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
      p.value.length ? (l(), r("section", po, [
        n("details", null, [
          n("summary", ho, [
            C(h(R), {
              icon: "tabler:chevron-right",
              class: "crm-more-caret",
              "aria-hidden": "true"
            }),
            k[2] || (k[2] = n("span", null, "More fields", -1)),
            n("small", null, d(p.value.length), 1)
          ]),
          n("dl", go, [
            (l(!0), r(F, null, W(p.value, (A) => (l(), r("div", {
              key: A.attr,
              class: Z({ stacked: _(A) })
            }, [
              n("dt", null, d(A.label || A.attr), 1),
              n("dd", null, [
                C(Le, {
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
}), $o = { class: "crm-card crm-timeline-card" }, _o = { class: "crm-card-head" }, wo = { key: 0 }, Co = {
  key: 0,
  class: "crm-inline-error",
  role: "status",
  "data-test": "link-error"
}, jo = {
  key: 1,
  class: "crm-timeline"
}, So = { class: "crm-activity-icon" }, Io = { class: "crm-timeline-body" }, Ro = { class: "crm-timeline-head" }, xo = ["datetime"], Mo = { class: "crm-timeline-facts" }, Vo = {
  key: 0,
  class: "crm-fact",
  "data-test": "activity-source"
}, Ao = {
  key: 0,
  class: "crm-timeline-people"
}, To = ["title"], No = {
  key: 0,
  class: "crm-muted"
}, Lo = {
  key: 0,
  class: "crm-timeline-anchor",
  "data-test": "activity-anchor"
}, Eo = ["onClick"], Oo = { key: 1 }, Do = {
  key: 1,
  class: "crm-timeline-details",
  "data-test": "activity-details"
}, Fo = {
  key: 2,
  class: "crm-empty-copy"
}, Bo = ["disabled"], Po = 100, Vt = 3, qo = /* @__PURE__ */ se({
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
  setup(e, { emit: o }) {
    const t = e, a = o, s = N({}), i = N("");
    let p = 0;
    function _(c) {
      const y = Gt(c, t.recordId);
      if (!y) return { name: "", route: "" };
      const v = t.names[y];
      return { name: v?.name || ct(y), route: v?.type ? Ce(v.type, y) : "" };
    }
    const j = w(() => t.activities.map((c) => {
      const y = eo(c, t.selfEmail), v = _(c);
      return {
        id: c.activity_id,
        title: Zr(c),
        icon: Hr(c.activity_type),
        occurredAt: c.occurred_at || "",
        when: Pt(c.occurred_at) || "Date unavailable",
        facts: oo(c),
        people: y.slice(0, Vt),
        hidden: Math.max(0, y.length - Vt),
        href: ro(c, s.value),
        source: so(c),
        details: co(c),
        anchorName: v.name,
        anchorRoute: v.route
      };
    })), k = w(() => {
      const c = t.activities.length;
      if (!c) return "";
      const y = new Set(t.activities.map((b) => b.activity_type)), v = y.size === 1 ? dt([...y][0]).toLowerCase() : "activity";
      return v === "activity" ? `${c} ${c === 1 ? "entry" : "entries"}` : `${c} ${v}${c === 1 ? "" : "s"}`;
    });
    async function A(c) {
      const y = ++p;
      i.value = "";
      const v = to(c);
      if (!v.length || !kt) {
        s.value = {};
        return;
      }
      try {
        const b = {};
        for (const x of ao(v, Po)) {
          const { data: D } = await kt.get(`/api/v1/meetings?limit=${x.length}&external_ids=${encodeURIComponent(x.join(","))}`);
          if (D?.success !== !0) throw new Error(typeof D?.error == "string" && D.error ? D.error : "The meetings behind these calls could not be read.");
          Object.assign(b, no(D.items));
        }
        if (y !== p) return;
        s.value = b;
      } catch (b) {
        if (y !== p) return;
        s.value = {}, i.value = b instanceof Error && b.message ? b.message : "The meetings behind these calls could not be read.";
      }
    }
    ve(() => t.activities, (c) => {
      c.some(vt) ? A(c) : (p++, s.value = {}, i.value = "");
    }, { immediate: !0 });
    function g(c, y) {
      if (!(y.button !== 0 || y.metaKey || y.ctrlKey || y.shiftKey || y.altKey))
        try {
          ne.navigate(c), y.preventDefault();
        } catch {
        }
    }
    return (c, y) => (l(), r("section", $o, [
      n("header", _o, [
        n("div", null, [
          y[1] || (y[1] = n("h2", null, "Activity", -1)),
          k.value ? (l(), r("p", wo, d(k.value), 1)) : L("", !0)
        ])
      ]),
      i.value ? (l(), r("p", Co, d(i.value) + " The history below is the CRM's own record, without the links that open each call. ", 1)) : L("", !0),
      j.value.length ? (l(), r("ol", jo, [
        (l(!0), r(F, null, W(j.value, (v) => (l(), r("li", {
          key: v.id
        }, [
          (l(), te(Lt(v.href ? "a" : "div"), {
            class: Z(["crm-timeline-row", { open: !!v.href }]),
            href: v.href || void 0,
            onClick: (b) => v.href && g(v.href, b)
          }, {
            default: lt(() => [
              n("span", So, [
                C(h(R), {
                  icon: v.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              n("span", Io, [
                n("span", Ro, [
                  n("strong", null, d(v.title), 1),
                  n("time", {
                    datetime: v.occurredAt
                  }, d(v.when), 9, xo)
                ]),
                n("span", Mo, [
                  (l(!0), r(F, null, W(v.facts, (b) => (l(), r("span", {
                    key: b.key,
                    class: "crm-fact"
                  }, [
                    b.icon ? (l(), te(h(R), {
                      key: 0,
                      icon: b.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : L("", !0),
                    Y(d(b.label), 1)
                  ]))), 128)),
                  v.source ? (l(), r("span", Vo, [
                    C(h(R), {
                      icon: "tabler:plug-connected",
                      "aria-hidden": "true"
                    }),
                    Y(d(v.source), 1)
                  ])) : L("", !0)
                ]),
                v.people.length ? (l(), r("span", Ao, [
                  (l(!0), r(F, null, W(v.people, (b) => (l(), r("span", {
                    key: b.email,
                    title: b.email
                  }, d(b.name), 9, To))), 128)),
                  v.hidden ? (l(), r("span", No, "+" + d(v.hidden) + " more", 1)) : L("", !0)
                ])) : L("", !0)
              ]),
              v.href ? (l(), te(h(R), {
                key: 0,
                icon: "tabler:arrow-up-right",
                class: "crm-timeline-go",
                "aria-hidden": "true"
              })) : L("", !0)
            ]),
            _: 2
          }, 1032, ["class", "href", "onClick"])),
          v.anchorName ? (l(), r("p", Lo, [
            C(h(R), {
              icon: "tabler:corner-down-right",
              "aria-hidden": "true"
            }),
            v.anchorRoute ? (l(), r("button", {
              key: 0,
              type: "button",
              onClick: (b) => a("navigate", v.anchorRoute)
            }, d(v.anchorName), 9, Eo)) : (l(), r("span", Oo, d(v.anchorName), 1))
          ])) : L("", !0),
          v.details.length ? (l(), r("details", Do, [
            n("summary", null, [
              C(h(R), {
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
      ])) : (l(), r("p", Fo, "Nothing has been logged against this record yet.")),
      e.hasMore ? (l(), r("button", {
        key: 3,
        class: "crm-button crm-timeline-more",
        type: "button",
        disabled: e.loadingMore,
        onClick: y[0] || (y[0] = (v) => a("more"))
      }, d(e.loadingMore ? "Loading…" : "Show earlier activity"), 9, Bo)) : L("", !0)
    ]));
  }
}), Wo = {
  key: 0,
  class: "crm-card crm-related-card"
}, Uo = { class: "crm-card-head" }, zo = { class: "crm-related-kind" }, Ko = ["onClick"], Yo = { class: "crm-avatar" }, Ho = ["onClick"], Go = /* @__PURE__ */ se({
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
  setup(e, { emit: o }) {
    const t = e, a = o, s = Zt, i = N(/* @__PURE__ */ new Set()), p = w(() => Jt(Qt(t.record, t.fields), t.objects).map((c) => ({
      ...c,
      visible: i.value.has(c.type) ? c.rows : c.rows.slice(0, s),
      hidden: i.value.has(c.type) ? 0 : Math.max(0, c.rows.length - s)
    }))), _ = w(() => p.value.reduce((c, y) => c + y.rows.length, 0));
    function j(c) {
      return t.objects.find((y) => y.type === c)?.label || oe(c);
    }
    function k(c) {
      return t.names[c.id]?.name || j(c.type);
    }
    function A(c) {
      return vo(c, t.attributes, t.objectType);
    }
    function g(c) {
      i.value = new Set(i.value).add(c);
      const y = p.value.find((v) => v.type === c);
      y && a("hydrate", y.rows.map((v) => v.id));
    }
    return (c, y) => _.value ? (l(), r("section", Wo, [
      n("header", Uo, [
        n("div", null, [
          y[0] || (y[0] = n("h2", null, "Related", -1)),
          n("p", null, d(_.value) + " connected record" + d(_.value === 1 ? "" : "s"), 1)
        ])
      ]),
      (l(!0), r(F, null, W(p.value, (v) => (l(), r("div", {
        key: v.type,
        class: "crm-related-group"
      }, [
        n("p", zo, [
          Y(d(v.label), 1),
          n("span", null, d(v.rows.length), 1)
        ]),
        (l(!0), r(F, null, W(v.visible, (b) => (l(), r("button", {
          key: `${b.direction}:${b.attr}:${b.id}`,
          class: "crm-related",
          type: "button",
          onClick: (x) => a("navigate", h(Ce)(b.type, b.id))
        }, [
          n("span", Yo, d(h(Ne)(k(b))), 1),
          n("span", null, [
            n("strong", null, d(k(b)), 1),
            n("small", null, d(A(b)), 1)
          ]),
          C(h(R), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, Ko))), 128)),
        v.hidden ? (l(), r("button", {
          key: 0,
          class: "crm-related-more",
          type: "button",
          onClick: (b) => g(v.type)
        }, " Show " + d(v.hidden) + " more ", 9, Ho)) : L("", !0)
      ]))), 128))
    ])) : L("", !0);
  }
}), Qo = {
  key: 0,
  class: "crm-state"
}, Jo = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Zo = {
  key: 2,
  class: "crm-state"
}, Xo = {
  key: 3,
  class: "crm-record"
}, es = { class: "crm-record-hero" }, ts = { class: "crm-avatar large" }, as = { class: "crm-record-title" }, ns = { class: "crm-eyebrow" }, ls = { class: "crm-hero-facts" }, rs = {
  key: 0,
  class: "crm-hero-fact"
}, os = {
  key: 1,
  class: "crm-hero-fact"
}, ss = {
  key: 2,
  class: "crm-hero-fact"
}, is = { class: "crm-record-actions" }, cs = {
  key: 1,
  class: "crm-pill"
}, us = { class: "crm-record-layout" }, ds = { class: "crm-record-main" }, vs = { class: "crm-card-head" }, ms = { class: "crm-record-side" }, At = 50, fs = /* @__PURE__ */ se({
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
  setup(e, { emit: o }) {
    const t = e, a = o, s = N(null), i = N([]), p = N(At), _ = N(!1), j = N([]), k = N({}), A = N(!0), g = N(!1), c = N(!1), y = N(""), v = w(() => xe(t.attributes, t.object.type)), b = w(() => s.value ? Ae(s.value, v.value) : ct(t.recordId)), x = w(() => s.value ? Da(v.value, s.value.values) : {}), D = w(() => Pt(uo(i.value))), E = w(() => [it(v.value)?.attr, x.value.status?.attr].filter((O) => !!O)), z = w(() => i.value.length >= p.value), K = w(() => {
      const O = s.value?.values || {}, S = v.value.find((q) => q.data_type === "email" && Fa(O[q.attr]));
      return S ? String(O[S.attr] ?? "") : "";
    }), ae = N(/* @__PURE__ */ new Set()), X = w(() => j.value.filter((O) => ae.value.has(O.tag)));
    async function Q(O) {
      await Promise.all(O.map(async (S) => {
        await qr(S.tag), customElements.get(S.tag) && ae.value.add(S.tag);
      }));
    }
    async function U(O, S) {
      const q = mo(Qt(O, v.value), t.objects);
      for (const me of S) {
        const H = Gt(me, t.recordId);
        H && !q.includes(H) && q.push(H);
      }
      const de = {};
      q.length && ze(await Re(t.crmId, q), t.object.type, de, t.attributes), k.value = de;
    }
    async function J(O) {
      const S = O.filter((q) => !k.value[q]);
      if (S.length)
        try {
          const q = { ...k.value };
          ze(await Re(t.crmId, S), t.object.type, q, t.attributes), k.value = q;
        } catch (q) {
          ne.toast({ severity: "error", summary: "Could not read connected record names", detail: re(q, "CRM query failed.") });
        }
    }
    async function M(O = {}) {
      O.background || (A.value = !0, y.value = "");
      try {
        const [S, q, de] = await Promise.all([
          Ba(t.crmId, t.recordId),
          tt(t.crmId, t.recordId, p.value),
          Pa(t.crmId, t.object.type)
        ]);
        s.value = S, i.value = q, j.value = de, Q(de), await U(S, q), y.value = "";
      } catch (S) {
        O.background || (y.value = re(S, "Record could not load."));
      } finally {
        O.background || (A.value = !1);
      }
    }
    async function V() {
      if (_.value) return;
      _.value = !0;
      const O = p.value + At;
      try {
        i.value = await tt(t.crmId, t.recordId, O), p.value = O, await U(s.value, i.value);
      } catch (S) {
        ne.toast({ severity: "error", summary: "Could not load earlier activity", detail: re(S, "CRM query failed.") });
      } finally {
        _.value = !1;
      }
    }
    async function $(O) {
      if (!s.value) return;
      const S = wn(t.recordId, t.object.type, v.value, s.value.values, O);
      if (!S.length) {
        c.value = !1;
        return;
      }
      g.value = !0;
      try {
        await Ue(t.crmId, S), ne.toast({ severity: "success", summary: "Record saved", detail: b.value }), c.value = !1, await M();
      } catch (q) {
        ne.toast({ severity: "error", summary: "Could not save record", detail: re(q, "CRM write failed.") });
      } finally {
        g.value = !1;
      }
    }
    async function T() {
      if (await ne.confirm({ header: `Delete ${he(t.object).toLowerCase()}`, message: `Delete ${b.value}? This cannot be undone.`, icon: "tabler:trash", acceptLabel: "Delete", rejectLabel: "Cancel", acceptClass: "p-button-danger" }))
        try {
          await Ue(t.crmId, [{ type: je.recordDeleted, body: { record_id: t.recordId, object_type: t.object.type } }]), ne.toast({ severity: "success", summary: "Record deleted", detail: b.value }), a("back");
        } catch (S) {
          ne.toast({ severity: "error", summary: "Could not delete record", detail: re(S, "CRM write failed.") });
        }
    }
    return ve(() => t.revision, () => {
      M({ background: !0 });
    }), Ee(() => M()), (O, S) => A.value ? (l(), r("div", Qo, [
      C(h(R), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      S[9] || (S[9] = Y(" Loading record…", -1))
    ])) : y.value ? (l(), r("div", Jo, [
      C(h(R), { icon: "tabler:alert-circle" }),
      n("div", null, [
        S[10] || (S[10] = n("strong", null, "Record could not load", -1)),
        n("span", null, d(y.value), 1)
      ]),
      n("button", {
        class: "crm-button",
        onClick: S[0] || (S[0] = (q) => M())
      }, "Try again")
    ])) : s.value ? (l(), r("article", Xo, [
      n("header", es, [
        n("button", {
          class: "crm-icon-button",
          "aria-label": "Back",
          onClick: S[2] || (S[2] = (q) => a("back"))
        }, [
          C(h(R), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        n("span", ts, d(h(Ne)(b.value)), 1),
        n("div", as, [
          n("span", ns, d(h(he)(e.object)), 1),
          n("h1", null, d(b.value), 1),
          n("div", ls, [
            x.value.relation ? (l(), r("span", rs, [
              n("small", null, d(x.value.relation.label || x.value.relation.attr), 1),
              C(Le, {
                value: s.value.values[x.value.relation.attr],
                attribute: x.value.relation,
                names: k.value,
                onNavigate: S[3] || (S[3] = (q) => a("navigate", q))
              }, null, 8, ["value", "attribute", "names"])
            ])) : L("", !0),
            x.value.status ? (l(), r("span", os, [
              n("small", null, d(x.value.status.label || x.value.status.attr), 1),
              C(Le, {
                value: s.value.values[x.value.status.attr],
                attribute: x.value.status,
                names: k.value
              }, null, 8, ["value", "attribute", "names"])
            ])) : L("", !0),
            D.value ? (l(), r("span", ss, [
              S[12] || (S[12] = n("small", null, "Last touch", -1)),
              n("span", null, d(D.value), 1)
            ])) : L("", !0)
          ])
        ]),
        n("div", is, [
          e.canWrite ? (l(), r(F, { key: 0 }, [
            n("button", {
              class: "crm-button danger-text",
              onClick: T
            }, [
              C(h(R), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              S[13] || (S[13] = Y("Delete", -1))
            ]),
            n("button", {
              class: "crm-button primary",
              onClick: S[4] || (S[4] = (q) => c.value = !0)
            }, [
              C(h(R), {
                icon: "tabler:edit",
                "aria-hidden": "true"
              }),
              S[14] || (S[14] = Y("Edit", -1))
            ])
          ], 64)) : (l(), r("span", cs, [
            C(h(R), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            S[15] || (S[15] = Y("Read-only", -1))
          ]))
        ])
      ]),
      n("div", us, [
        n("div", ds, [
          C(ko, {
            record: s.value,
            fields: v.value,
            names: k.value,
            stated: E.value,
            onNavigate: S[5] || (S[5] = (q) => a("navigate", q))
          }, null, 8, ["record", "fields", "names", "stated"]),
          C(Go, {
            record: s.value,
            fields: v.value,
            attributes: e.attributes,
            objects: e.objects,
            names: k.value,
            "object-type": e.object.type,
            onNavigate: S[6] || (S[6] = (q) => a("navigate", q)),
            onHydrate: J
          }, null, 8, ["record", "fields", "attributes", "objects", "names", "object-type"]),
          (l(!0), r(F, null, W(X.value, (q) => (l(), r("section", {
            key: q.tag,
            class: "crm-card crm-panel-card"
          }, [
            n("header", vs, [
              n("div", null, [
                n("h2", null, d(q.title), 1)
              ])
            ]),
            (l(), te(Lt(q.tag), {
              class: "crm-panel-body",
              "record-id": e.recordId,
              "crm-id": e.crmId,
              "object-type": e.object.type
            }, null, 8, ["record-id", "crm-id", "object-type"]))
          ]))), 128))
        ]),
        n("div", ms, [
          C(qo, {
            activities: i.value,
            "self-email": K.value,
            "record-id": e.recordId,
            names: k.value,
            "has-more": z.value,
            "loading-more": _.value,
            onMore: V,
            onNavigate: S[7] || (S[7] = (q) => a("navigate", q))
          }, null, 8, ["activities", "self-email", "record-id", "names", "has-more", "loading-more"])
        ])
      ]),
      c.value ? (l(), te(Yt, {
        key: 0,
        "crm-id": e.crmId,
        title: `Edit ${b.value}`,
        attributes: v.value,
        schema: e.attributes,
        record: s.value,
        saving: g.value,
        onClose: S[8] || (S[8] = (q) => c.value = !1),
        onSave: $
      }, null, 8, ["crm-id", "title", "attributes", "schema", "record", "saving"])) : L("", !0)
    ])) : (l(), r("div", Zo, [
      C(h(R), { icon: "tabler:file-off" }),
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
}), bs = { class: "crm-page crm-review" }, ys = { class: "crm-review-bar" }, ps = { class: "crm-chip" }, hs = {
  key: 0,
  class: "crm-state"
}, gs = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, ks = {
  key: 2,
  class: "crm-empty"
}, $s = { class: "crm-empty-icon" }, _s = {
  key: 3,
  class: "crm-review-wrap"
}, ws = {
  key: 0,
  class: "crm-review-group"
}, Cs = { class: "crm-card-head" }, js = { class: "crm-merge-grid" }, Ss = { class: "crm-merge-who" }, Is = { class: "crm-avatar small" }, Rs = { class: "crm-flag" }, xs = { class: "crm-merge-id" }, Ms = { class: "crm-merge-vals" }, Vs = {
  key: 0,
  class: "crm-muted"
}, As = { class: "crm-conf-line" }, Ts = ["disabled"], Ns = { class: "crm-review-foot" }, Ls = 50, Es = /* @__PURE__ */ se({
  __name: "ReviewQueue",
  props: {
    crmId: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean }
  },
  setup(e) {
    const o = e, t = N([]), a = N({}), s = N(!0), i = N(""), p = w(() => Object.fromEntries(o.objects.map((D) => [D.type, D.label]))), _ = w(() => {
      const D = t.value.length;
      return `${D} merge suggestion${D === 1 ? "" : "s"}`;
    }), j = w(() => !t.value.length);
    function k(D) {
      const E = a.value[D];
      return E ? Ae(E, xe(o.attributes, E.object_type)) : ct(D);
    }
    function A(D) {
      const E = a.value[D];
      if (!E) return [];
      const z = xe(o.attributes, E.object_type), K = it(z)?.attr, ae = z.filter((Q) => Q.attr !== K && qa(Q) === "main" && Bt(Q).list !== !1), X = [];
      for (const Q of ae) {
        const U = E.values[Q.attr];
        if (U == null || U === "") continue;
        const J = Q.data_type === "relation" ? ot(U, void 0, Te(Q)).map((M) => M.label).join(", ") : st(U, Q);
        if (J && J !== "—" && X.push({ attr: Q.attr, label: Q.label, value: J }), X.length === 4) break;
      }
      return X;
    }
    function g(D) {
      return Qa(D.confidence ?? 0);
    }
    function c(D) {
      return Ja(D.confidence ?? 0);
    }
    function y(D) {
      return `${c(D)} confidence`;
    }
    function v(D) {
      return Za(D.reason || "");
    }
    async function b() {
      s.value = !0, i.value = "";
      try {
        const D = await Ot(o.crmId, { limit: Ls });
        t.value = D.rows;
        const E = /* @__PURE__ */ new Set();
        for (const K of D.rows)
          E.add(K.left_id), E.add(K.right_id);
        const z = {};
        if (E.size) for (const K of await Re(o.crmId, [...E])) z[K.record_id] = K;
        a.value = z;
      } catch (D) {
        i.value = re(D, "Review queue could not load.");
      } finally {
        s.value = !1;
      }
    }
    function x() {
      ne.navigate("/inbox");
    }
    return ve(() => o.crmId, b), Ee(b), (D, E) => (l(), r("section", bs, [
      n("header", ys, [
        E[1] || (E[1] = n("div", null, [
          n("span", { class: "crm-eyebrow" }, "Queues"),
          n("h1", null, "Needs review")
        ], -1)),
        n("span", ps, d(_.value), 1),
        E[2] || (E[2] = n("span", { class: "crm-grow" }, null, -1)),
        n("button", {
          class: "crm-button",
          onClick: x
        }, [
          C(h(R), { icon: "tabler:inbox" }),
          E[0] || (E[0] = Y("Open review inbox", -1))
        ])
      ]),
      s.value ? (l(), r("div", hs, [
        C(h(R), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        E[3] || (E[3] = Y(" Loading review queue…", -1))
      ])) : i.value ? (l(), r("div", gs, [
        C(h(R), { icon: "tabler:alert-circle" }),
        n("div", null, [
          E[4] || (E[4] = n("strong", null, "Review queue could not load", -1)),
          n("span", null, d(i.value), 1)
        ]),
        n("button", {
          class: "crm-button",
          onClick: b
        }, "Try again")
      ])) : j.value ? (l(), r("div", ks, [
        n("span", $s, [
          C(h(R), { icon: "tabler:checks" })
        ]),
        E[5] || (E[5] = n("h2", null, "Nothing to review", -1)),
        E[6] || (E[6] = n("p", null, "Possible duplicate records appear here when identity resolution finds a match.", -1))
      ])) : (l(), r("div", _s, [
        t.value.length ? (l(), r("section", ws, [
          E[10] || (E[10] = n("h2", { class: "crm-review-h" }, "Merge suggestions", -1)),
          (l(!0), r(F, null, W(t.value, (z) => (l(), r("article", {
            key: `${z.left_id}:${z.right_id}`,
            class: "crm-card crm-merge"
          }, [
            n("header", Cs, [
              n("div", null, [
                E[7] || (E[7] = n("h2", null, "Possible duplicate", -1)),
                n("p", null, d(p.value[z.object_type] || z.object_type), 1)
              ]),
              n("span", {
                class: Z(["crm-pill", `tone-${c(z)}`])
              }, d(g(z)) + "% · " + d(v(z)), 3)
            ]),
            n("div", js, [
              (l(!0), r(F, null, W([{ id: z.left_id, tag: "Record A" }, { id: z.right_id, tag: "Record B" }], (K) => (l(), r("div", {
                key: K.id,
                class: "crm-merge-col"
              }, [
                n("div", Ss, [
                  n("span", Is, d(h(Ne)(k(K.id))), 1),
                  n("strong", null, d(k(K.id)), 1),
                  n("span", Rs, d(K.tag), 1)
                ]),
                n("code", xs, d(K.id), 1),
                n("dl", Ms, [
                  (l(!0), r(F, null, W(A(K.id), (ae) => (l(), r("div", {
                    key: ae.attr
                  }, [
                    n("dt", null, d(ae.label), 1),
                    n("dd", null, d(ae.value), 1)
                  ]))), 128)),
                  A(K.id).length ? L("", !0) : (l(), r("p", Vs, "No hydrated field values."))
                ])
              ]))), 128))
            ]),
            n("div", As, [
              n("span", {
                class: Z(["crm-meter", `tone-${c(z)}`])
              }, [
                n("i", {
                  style: $a({ width: g(z) + "%" })
                }, null, 4)
              ], 2),
              n("span", null, d(y(z)), 1),
              E[9] || (E[9] = n("span", { class: "crm-grow" }, null, -1)),
              n("button", {
                class: "crm-button primary",
                disabled: !e.canWrite,
                onClick: x
              }, [
                C(h(R), { icon: "tabler:external-link" }),
                E[8] || (E[8] = Y("Resolve in inbox", -1))
              ], 8, Ts)
            ])
          ]))), 128))
        ])) : L("", !0),
        n("p", Ns, [
          C(h(R), { icon: "tabler:info-circle" }),
          E[11] || (E[11] = Y(" Decisions are recorded through the review inbox so the durable Block resumes correctly.", -1))
        ])
      ]))
    ]));
  }
}), Os = ["data-route", "data-record-id"], Ds = {
  key: 0,
  class: "crm-state full"
}, Fs = {
  key: 1,
  class: "crm-chooser full",
  "aria-label": "Create your CRM workspace"
}, Bs = { class: "crm-chooser-card" }, Ps = { class: "crm-chooser-mark" }, qs = {
  key: 2,
  class: "crm-chooser full"
}, Ws = {
  key: 3,
  class: "crm-chooser full",
  role: "dialog",
  "aria-label": "Choose a CRM workspace"
}, Us = { class: "crm-chooser-card" }, zs = { class: "crm-chooser-mark" }, Ks = { class: "crm-chooser-list" }, Ys = ["onClick"], Hs = { class: "crm-object-icon" }, Gs = {
  key: 4,
  class: "crm-state full error",
  role: "alert"
}, Qs = { class: "crm-content" }, Js = {
  key: 2,
  class: "crm-state full",
  "data-test": "unresolved-record"
}, Zs = {
  key: 5,
  class: "crm-state full",
  "data-test": "unknown-object"
}, Xs = {
  key: 6,
  class: "crm-state full"
}, ei = 300, ti = 2e3, ai = 3e4, ni = /* @__PURE__ */ se({
  __name: "CrmSurface",
  setup(e) {
    const o = fa(), t = ba(), a = N(null), s = N(!0), i = N(""), p = N(!1), _ = N(!1), j = N(!0), k = N(null), A = N(""), g = N(0);
    let c, y = null, v, b = 0, x = Date.now();
    function D(P) {
      return P ? JSON.stringify([P.crm_id, P.workspace_label, P.can_write, P.objects, P.attributes, P.pipelines, P.views]) : "";
    }
    async function E() {
      const P = b;
      try {
        const I = await St(de.value);
        if (P !== b) return;
        if (It(I)) {
          p.value = !0, _.value = I.can_create, a.value = null, c?.();
          return;
        }
        if (D(I) === D(a.value)) return;
        a.value = I, j.value = I.can_write;
      } catch {
      }
    }
    async function z() {
      const P = b, I = a.value?.crm_id;
      if (!I) return;
      try {
        await za(I);
      } catch {
        return;
      }
      if (P !== b) return;
      g.value++;
      const ee = Date.now();
      ee - x < ai || (x = ee, E());
    }
    const K = cn(() => {
      z();
    }, { quietMs: ei, maxWaitMs: ti }), ae = /* @__PURE__ */ new Set(["review", "model"]), X = N(null);
    ve(() => o.value?.route, (P) => {
      const I = String(P ?? "").replace(/^\/+|\/+$/g, "");
      y && I !== y || (X.value = I, y = null);
    });
    const Q = w(() => {
      const P = String(X.value ?? o.value?.route ?? "").replace(/^\/+|\/+$/g, "");
      return P === o.value?.entryId ? "" : P;
    }), U = w(() => Q.value.split("/").filter(Boolean)), J = w(() => ae.has(U.value[0]) ? U.value[0] : "records"), M = w(() => J.value === "records" ? U.value[0] ?? "" : ""), V = w(() => {
      const P = a.value?.objects || [];
      return J.value !== "records" || M.value === "" ? P[0] : P.find((I) => I.type === M.value);
    }), $ = w(() => M.value !== "" && (a.value?.objects || []).length > 0 && !V.value ? M.value : ""), T = w(() => V.value !== void 0 && V.value.type === M.value ? Wa(U.value) : { kind: "none" }), O = w(() => T.value.kind === "record" ? T.value.recordId : void 0), S = w(() => T.value.kind === "unresolvable" ? T.value.segment : ""), q = w(() => String(o.value?.entryId || "").trim() || String(o.value?.componentId || "").trim()), de = w(() => A.value || q.value), me = w(() => a.value?.workspace_label || "");
    function H(P) {
      const I = P.replace(/^\//, "");
      y = I, o.value?.entryId || t("navigate", { route: I }), X.value = I, v && clearTimeout(v), v = setTimeout(() => {
        y = null;
      }, 1e3);
    }
    async function be() {
      const P = ++b;
      s.value = !0, i.value = "", k.value = null, p.value = !1, c?.(), c = void 0;
      try {
        const I = await St(de.value);
        if (P !== b) return;
        if (It(I)) {
          p.value = !0, _.value = I.can_create, a.value = null;
          return;
        }
        a.value = I, j.value = I.can_write;
        const ee = $t(`kickside.thread.${I.crm_id}`, () => K.signal()), ye = I.crm_id, Se = $t(`component.${ye}`, (Fe) => {
          an(Fe, ye)?.event === "component.deleted" && ke();
        });
        c = () => {
          ee(), Se();
        };
      } catch (I) {
        if (P !== b) return;
        I instanceof Ua ? (k.value = I.candidates, a.value = null) : i.value = re(I, "CRM could not be opened.");
      } finally {
        P === b && (s.value = !1);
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
    return Ee(be), Nt(() => {
      b++, c?.(), K.cancel(), v && clearTimeout(v);
    }), (P, I) => (l(), r("main", {
      class: "crm-app",
      "data-route": Q.value,
      "data-record-id": O.value || ""
    }, [
      s.value ? (l(), r("div", Ds, [
        C(h(R), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        I[4] || (I[4] = Y(" Opening CRM…", -1))
      ])) : p.value && _.value ? (l(), r("section", Fs, [
        n("div", Bs, [
          n("span", Ps, [
            C(h(R), {
              icon: "tabler:address-book",
              "aria-hidden": "true"
            })
          ]),
          I[5] || (I[5] = n("h1", null, "Create your CRM", -1)),
          I[6] || (I[6] = n("p", null, "Start with one workspace. Its objects, fields, and pipelines stay configuration-driven.", -1)),
          C(Xa, {
            mode: "initial",
            onCreated: De
          })
        ])
      ])) : p.value ? (l(), r("section", qs, [
        C(sn, {
          icon: "tabler:address-book",
          title: "No CRM workspace is available",
          hint: "An administrator can create a CRM workspace and share it with you."
        })
      ])) : k.value ? (l(), r("section", Ws, [
        n("div", Us, [
          n("span", zs, [
            C(h(R), {
              icon: "tabler:versions",
              "aria-hidden": "true"
            })
          ]),
          I[7] || (I[7] = n("h1", null, "Choose a workspace", -1)),
          I[8] || (I[8] = n("p", null, "You can reach more than one CRM. Pick which one to open.", -1)),
          n("div", Ks, [
            (l(!0), r(F, null, W(k.value, (ee) => (l(), r("button", {
              key: ee.crm_id,
              onClick: (ye) => He(ee)
            }, [
              n("span", Hs, [
                C(h(R), {
                  icon: "tabler:address-book",
                  "aria-hidden": "true"
                })
              ]),
              n("span", null, [
                n("strong", null, d(ee.label), 1),
                n("small", null, d(ee.component_id), 1)
              ]),
              C(h(R), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ], 8, Ys))), 128))
          ])
        ])
      ])) : i.value || !a.value ? (l(), r("div", Gs, [
        C(h(R), { icon: "tabler:alert-circle" }),
        n("div", null, [
          I[9] || (I[9] = n("strong", null, "CRM could not open", -1)),
          n("span", null, d(i.value || "No CRM data was returned."), 1)
        ]),
        n("button", {
          class: "crm-button",
          onClick: be
        }, "Try again")
      ])) : (l(), r(F, { key: 5 }, [
        C(kn, {
          "crm-id": a.value.crm_id,
          objects: a.value.objects,
          "active-object": V.value?.type,
          "active-surface": J.value,
          "workspace-label": me.value,
          "can-write": j.value,
          revision: g.value,
          onNavigate: H
        }, null, 8, ["crm-id", "objects", "active-object", "active-surface", "workspace-label", "can-write", "revision"]),
        n("section", Qs, [
          J.value === "review" ? (l(), te(Es, {
            key: 0,
            "crm-id": a.value.crm_id,
            objects: a.value.objects,
            attributes: a.value.attributes,
            "can-write": j.value
          }, null, 8, ["crm-id", "objects", "attributes", "can-write"])) : J.value === "model" ? (l(), te(Ha, {
            key: 1,
            "crm-id": a.value.crm_id,
            initial: a.value,
            "can-write": j.value,
            "can-delete": a.value.can_delete === !0,
            onChanged: I[0] || (I[0] = (ee) => a.value = ee),
            onDeleted: ke
          }, null, 8, ["crm-id", "initial", "can-write", "can-delete"])) : V.value && S.value ? (l(), r("div", Js, [
            C(h(R), { icon: "tabler:file-off" }),
            n("div", null, [
              I[10] || (I[10] = n("strong", null, "Record not found", -1)),
              n("span", null, "This address does not name a record in " + d(V.value.label) + ".", 1)
            ]),
            n("button", {
              class: "crm-button",
              onClick: I[1] || (I[1] = (ee) => H(V.value.type))
            }, "Back to " + d(V.value.label), 1)
          ])) : V.value && O.value ? (l(), te(fs, {
            key: O.value,
            "crm-id": a.value.crm_id,
            "record-id": O.value,
            object: V.value,
            objects: a.value.objects,
            attributes: a.value.attributes,
            "can-write": j.value,
            revision: g.value,
            onBack: I[2] || (I[2] = (ee) => H(V.value.type)),
            onNavigate: H
          }, null, 8, ["crm-id", "record-id", "object", "objects", "attributes", "can-write", "revision"])) : V.value ? (l(), te(Br, {
            key: V.value.type,
            "crm-id": a.value.crm_id,
            object: V.value,
            objects: a.value.objects,
            attributes: a.value.attributes,
            pipelines: a.value.pipelines,
            views: a.value.views,
            "can-write": j.value,
            revision: g.value,
            onNavigate: H
          }, null, 8, ["crm-id", "object", "objects", "attributes", "pipelines", "views", "can-write", "revision"])) : $.value ? (l(), r("div", Zs, [
            C(h(R), { icon: "tabler:category-off" }),
            n("div", null, [
              I[11] || (I[11] = n("strong", null, "Not found", -1)),
              n("span", null, "This CRM has nothing called “" + d($.value) + "”.", 1)
            ]),
            a.value.objects[0] ? (l(), r("button", {
              key: 0,
              class: "crm-button",
              onClick: I[3] || (I[3] = (ee) => H(a.value.objects[0].type))
            }, "Back to " + d(a.value.objects[0].label), 1)) : L("", !0)
          ])) : (l(), r("div", Xs, [
            C(h(R), { icon: "tabler:category-off" }),
            I[12] || (I[12] = n("div", null, [
              n("strong", null, "No CRM objects"),
              n("span", null, "Define objects in System settings under CRM to begin.")
            ], -1))
          ]))
        ])
      ], 64))
    ], 8, Os));
  }
}), mi = {
  rootComponent: ni,
  plugins: [ya]
};
export {
  mi as mountConfig
};
//# sourceMappingURL=surface-mount-Bua-4QMx.js.map

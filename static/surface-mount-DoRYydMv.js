import { u as va, a as ma, P as ba } from "./wc-runtime-Be-ICKk2.js";
import { defineComponent as ie, ref as T, computed as $, watch as ve, onMounted as Te, openBlock as n, createElementBlock as r, createElementVNode as a, createVNode as C, unref as p, createTextVNode as Y, toDisplayString as d, Fragment as D, renderList as W, normalizeClass as X, createCommentVNode as L, createBlock as ae, withDirectives as Pe, vModelSelect as fa, withKeys as Je, withModifiers as ze, vModelText as Ze, useId as Mt, reactive as ya, withCtx as Vt, onBeforeUnmount as At, resolveDynamicComponent as Nt, normalizeStyle as pa } from "vue";
import { c as Tt, m as Lt, r as at, h as se, a as ha, d as Me, o as Se, f as Ve, g as lt, i as nt, j as Ot, s as Et, k as ga, l as Ft, n as ka, t as rt, p as _a, q as $a, u as wa, v as pe, w as $e, x as Ae, y as ht, z as Ca, A as gt, B as Xe, e as re, C as kt, D as Ie, E as ja, F as qe, G as Ia, H as Sa, I as We, J as Ra, K as xa, L as _t, M as Ma, N as Va, O as Aa, P as Dt, Q as st, R as Na, S as Ta, T as La, U as Oa, V as Ea, W as Fa, b as $t, X as wt, Y as Da, Z as Ba } from "./crm-model-BzTJ-kfP.js";
import { Icon as M } from "@iconify/vue";
import { host as te, loadByTagName as Pa, api as Ct, on as qa } from "@wippy-fe/proxy";
import { _ as Wa } from "./RecordPickerControl.vue_vue_type_script_setup_true_lang-Cp2ZB_p5.js";
import { s as Ua, _ as za } from "./CrmSettings.vue_vue_type_script_setup_true_lang-Ybf9ydDD.js";
import { c as Ka, a as Ya, r as Ha } from "./model-COKQFUj6.js";
import { _ as Ga } from "./CrmCreate.vue_vue_type_script_setup_true_lang-DwR5ZdoX.js";
function Qa(e, o) {
  let t, l = 0;
  function s() {
    t = void 0, l = 0, e();
  }
  return {
    signal() {
      const u = Date.now();
      t ? clearTimeout(t) : l = u + o.maxWaitMs, t = setTimeout(s, Math.max(0, Math.min(o.quietMs, l - u)));
    },
    cancel() {
      t && clearTimeout(t), t = void 0, l = 0;
    }
  };
}
const Ja = { class: "crm-rail" }, Za = { class: "crm-brand" }, Xa = { class: "crm-brand-mark" }, el = { class: "crm-rail-scope" }, tl = {
  class: "crm-rail-nav",
  "aria-label": "CRM objects"
}, al = ["onClick"], ll = {
  key: 0,
  class: "crm-rail-count"
}, nl = {
  class: "crm-rail-nav",
  "aria-label": "CRM queues"
}, rl = {
  key: 0,
  class: "crm-rail-badge"
}, sl = {
  class: "crm-rail-nav",
  "aria-label": "CRM data model"
}, ol = /* @__PURE__ */ ie({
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
    const t = e, l = o, s = T({}), u = T(0), h = $(() => t.activeSurface || "records");
    function w(g) {
      return g >= 1e3 ? `${(g / 1e3).toFixed(g >= 1e4 ? 0 : 1)}k` : String(g);
    }
    async function j() {
      const g = await Promise.all(t.objects.map(async (y) => {
        try {
          return [y.type, await Tt(t.crmId, y.type)];
        } catch {
          return null;
        }
      })), i = {};
      for (const y of g) y && (i[y[0]] = y[1]);
      s.value = i;
    }
    async function k() {
      try {
        u.value = (await Lt(t.crmId, { limit: 1 })).total;
      } catch {
        u.value = 0;
      }
    }
    function V() {
      j(), k();
    }
    return ve(() => [t.crmId, t.objects, t.revision], V), Te(V), (g, i) => (n(), r("aside", Ja, [
      a("div", Za, [
        a("span", Xa, [
          C(p(M), {
            icon: "tabler:address-book",
            "aria-hidden": "true"
          })
        ]),
        i[3] || (i[3] = a("div", { class: "crm-brand-text" }, [
          a("strong", null, "CRM"),
          a("small", null, "Workbench")
        ], -1))
      ]),
      a("div", el, [
        a("span", null, [
          i[4] || (i[4] = Y("Workspace ", -1)),
          a("strong", null, d(e.workspaceLabel || "CRM"), 1)
        ])
      ]),
      i[8] || (i[8] = a("div", { class: "crm-rail-label" }, "Objects", -1)),
      a("nav", tl, [
        (n(!0), r(D, null, W(e.objects, (y) => (n(), r("button", {
          key: y.type,
          class: X({ active: h.value === "records" && e.activeObject === y.type }),
          onClick: (v) => l("navigate", y.type)
        }, [
          C(p(M), {
            icon: y.icon || "tabler:category",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          a("span", null, d(y.label || y.type), 1),
          s.value[y.type] !== void 0 ? (n(), r("b", ll, d(w(s.value[y.type])), 1)) : L("", !0)
        ], 10, al))), 128)),
        e.canWrite ? (n(), r("button", {
          key: 0,
          class: "crm-rail-add",
          onClick: i[0] || (i[0] = (y) => l("navigate", "model"))
        }, [
          C(p(M), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          i[5] || (i[5] = a("span", null, "New object", -1))
        ])) : L("", !0)
      ]),
      i[9] || (i[9] = a("div", { class: "crm-rail-label" }, "Queues", -1)),
      a("nav", nl, [
        a("button", {
          class: X({ active: h.value === "review" }),
          onClick: i[1] || (i[1] = (y) => l("navigate", "review"))
        }, [
          C(p(M), {
            icon: "tabler:git-merge",
            "aria-hidden": "true"
          }),
          i[6] || (i[6] = a("span", null, "Needs review", -1)),
          u.value ? (n(), r("b", rl, d(u.value), 1)) : L("", !0)
        ], 2)
      ]),
      i[10] || (i[10] = a("div", { class: "crm-rail-label" }, "Model", -1)),
      a("nav", sl, [
        a("button", {
          class: X({ active: h.value === "model" }),
          onClick: i[2] || (i[2] = (y) => l("navigate", "model"))
        }, [
          C(p(M), {
            icon: "tabler:table-options",
            "aria-hidden": "true"
          }),
          i[7] || (i[7] = a("span", null, "Objects & fields", -1))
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
function De(e) {
  return `${e.kind}\0${e.type}\0${e.id}`;
}
function il(e) {
  return { kind: e.kind, type: e.type, id: e.id };
}
function et(e, o, t, l, s) {
  return {
    type: e,
    body: {
      record_id: o,
      object_type: t,
      attr: l.attr,
      reference: il(s),
      ...l.config?.relation ? { relation: l.config.relation } : {}
    }
  };
}
function tt(e, o) {
  const t = /* @__PURE__ */ new Map(), l = new Set(e.filter((u) => u.data_type === "relation").map((u) => u.attr)), s = {};
  for (const [u, h] of Object.entries(o))
    l.has(u) ? t.set(u, at(h)) : s[u] = h;
  for (const u of l) t.has(u) || t.set(u, []);
  return { scalars: s, relations: t };
}
function ul(e, o, t, l) {
  const s = tt(t, l), u = [{ type: we.recordCreated, body: { record_id: e, object_type: o, values: s.scalars } }];
  for (const h of t)
    if (h.data_type === "relation")
      for (const w of s.relations.get(h.attr) || [])
        u.push(et(we.relationLinked, e, o, h, w));
  return u;
}
function cl(e, o, t, l, s) {
  const u = tt(t, l), h = tt(t, s), w = {}, j = [], k = /* @__PURE__ */ new Set([...Object.keys(u.scalars), ...Object.keys(h.scalars)]);
  for (const g of k)
    JSON.stringify(u.scalars[g]) !== JSON.stringify(h.scalars[g]) && (h.scalars[g] === void 0 ? j.push(g) : w[g] = h.scalars[g]);
  const V = [];
  (Object.keys(w).length || j.length) && V.push({
    type: we.recordUpdated,
    body: { record_id: e, object_type: o, ...Object.keys(w).length ? { set: w } : {}, ...j.length ? { unset: j } : {} }
  });
  for (const g of t) {
    if (g.data_type !== "relation") continue;
    const i = u.relations.get(g.attr) || [], y = h.relations.get(g.attr) || [], v = new Set(i.map(De)), f = new Set(y.map(De));
    for (const S of i)
      f.has(De(S)) || V.push(et(we.relationUnlinked, e, o, g, S));
    for (const S of y)
      v.has(De(S)) || V.push(et(we.relationLinked, e, o, g, S));
  }
  return V;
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
function dl(e) {
  return !0;
}
function Bt(e) {
  return e.filter(dl);
}
const _e = ["is_set", "is_empty"];
function Pt(e) {
  switch (e) {
    case "number":
    case "currency":
      return ["eq", "neq", "gt", "gte", "lt", "lte", "between", ..._e];
    case "date":
      return ["before", "after", "between", ..._e];
    case "boolean":
      return ["eq", ..._e];
    case "select":
      return ["eq", "any_of", "neq", ..._e];
    case "multi_select":
      return ["any_of", "eq", ..._e];
    case "relation":
      return ["eq", ..._e];
    default:
      return ["contains", "eq", "neq", ..._e];
  }
}
function vl(e) {
  return Pt(e)[0];
}
function Ue(e, o) {
  return e.find((t) => t.attr === o);
}
let jt = 0;
function qt() {
  return jt += 1, `fc_${jt}_${Math.random().toString(36).slice(2, 8)}`;
}
function ot(e, o) {
  return he[o].arity === "list" ? [] : e === "boolean" ? !0 : "";
}
function It(e) {
  const o = vl(e.data_type);
  return { id: qt(), attr: e.attr, op: o, value: ot(e.data_type, o) };
}
function ml(e, o, t) {
  const l = t?.data_type || "text";
  return { ...e, op: o, value: ot(l, o), value2: void 0 };
}
function He(e) {
  return e == null ? !1 : typeof e == "string" ? e.trim() !== "" : Array.isArray(e) ? e.length > 0 : !0;
}
function Wt(e) {
  const o = he[e.op]?.arity;
  return !e.attr || !o ? !1 : o === "none" ? !0 : o === "list" ? Array.isArray(e.value) && e.value.length > 0 : o === "two" ? He(e.value) && He(e.value2) : He(e.value);
}
function be(e, o) {
  if (e == null) return "";
  if (o === "number" || o === "currency") {
    const t = typeof e == "number" ? e : Number(String(e));
    return Number.isFinite(t) ? t : "";
  }
  return o === "boolean" ? typeof e == "boolean" ? e : String(e) === "true" : e;
}
function bl(e) {
  return e === null || ["string", "number", "boolean"].includes(typeof e);
}
function fl(e, o) {
  const t = [];
  for (const l of e) {
    if (!Wt(l)) continue;
    const s = Ue(o, l.attr)?.data_type || "text", u = he[l.op].arity;
    if (u === "none") {
      t.push({ attr: l.attr, op: l.op, value: null });
      continue;
    }
    if (u === "two") {
      t.push({ attr: l.attr, op: l.op, value: [be(l.value, s), be(l.value2, s)] });
      continue;
    }
    if (u === "list") {
      const h = Array.isArray(l.value) ? l.value : [l.value];
      t.push({ attr: l.attr, op: l.op, value: h.map((w) => be(w, s)) });
      continue;
    }
    t.push({ attr: l.attr, op: l.op, value: be(l.value, s) });
  }
  return t;
}
function yl(e, o) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const l of e) {
    if (!l || typeof l.attr != "string" || typeof l.op != "string") throw new Error("Invalid saved-view filter");
    const s = l.op;
    if (!he[s]) throw new Error("Unknown saved-view filter operator: " + l.op);
    const u = Ue(o, l.attr)?.data_type || "text", h = he[s].arity, w = { id: qt(), attr: l.attr, op: s, value: ot(u, s) };
    if (h === "two" && Array.isArray(l.value))
      w.value = be(l.value[0], u), w.value2 = be(l.value[1], u);
    else if (h === "list") {
      if (!Array.isArray(l.value)) throw new Error("Saved-view list filter requires an array");
      const j = l.value;
      w.value = j.map((k) => be(k, u)).filter(bl);
    } else h === "one" && (w.value = be(l.value, u));
    t.push(w);
  }
  return t;
}
function pl(e, o) {
  const t = e.toLowerCase();
  return Bt(o).find(
    (l) => l.attr.toLowerCase() === t || (l.label || "").toLowerCase() === t || se(l.attr).toLowerCase() === t
  );
}
function hl(e, o) {
  const t = [], l = [];
  for (const s of String(e || "").split(/\s+/)) {
    if (!s) continue;
    const u = /^([A-Za-z][\w]*):(.+)$/.exec(s), h = u ? pl(u[1], o) : void 0;
    u && h ? t.push({ attr: h.attr, op: "eq", value: be(u[2], h.data_type) }) : l.push(s);
  }
  return { filters: t, text: l.join(" ") };
}
function Be(e, o) {
  return e == null || e === "" ? "" : typeof e == "boolean" ? e ? "Yes" : "No" : o?.data_type === "relation" ? ha(String(e)) : String(e);
}
function gl(e, o) {
  const t = he[e.op], l = o?.label || se(e.attr);
  return t ? t.arity === "none" ? { field: l, op: t.label, value: "" } : t.arity === "two" ? { field: l, op: t.label, value: `${Be(e.value, o)} – ${Be(e.value2, o)}` } : t.arity === "list" ? { field: l, op: t.label, value: (Array.isArray(e.value) ? e.value : []).map((s) => Be(s, o)).join(", ") } : { field: l, op: t.label, value: Be(e.value, o) } : { field: l, op: e.op, value: "" };
}
const kl = { class: "crm-reference-input" }, _l = {
  key: 0,
  class: "crm-reference-values",
  "aria-label": "Selected references"
}, $l = ["aria-label", "onClick"], wl = {
  key: 2,
  class: "crm-reference-compose"
}, Cl = ["disabled"], jl = ["value"], Il = ["disabled", "placeholder", "aria-label", "onKeyup"], Sl = ["disabled"], Ut = /* @__PURE__ */ ie({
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
    const t = e, l = o, s = $(() => at(t.modelValue)), u = T(""), h = T(""), w = $(() => t.target.kind === "principal" ? t.target.kinds || [] : []), j = $(() => t.target.kind === "component" ? String(t.target.class || "") : ""), k = $(() => j.value || h.value || w.value[0] || "");
    function V(v) {
      if (t.cardinality === "many") {
        const f = s.value.filter((S) => !(S.kind === v.kind && S.type === v.type && S.id === v.id));
        l("update:modelValue", [...f, v]);
      } else l("update:modelValue", v);
    }
    function g(v) {
      if (!v) {
        t.cardinality === "one" && l("update:modelValue", void 0);
        return;
      }
      const f = String(t.target.object_type || v.object_type);
      V({ kind: "record", type: f, id: v.record_id, label: Me(v, Se(t.attributes || [], f)) });
    }
    function i() {
      const v = u.value.trim(), f = k.value.trim();
      !v || !f || t.target.kind === "record" || (V({ kind: t.target.kind, type: f, id: v }), u.value = "");
    }
    function y(v) {
      const f = s.value.filter((S, F) => F !== v);
      l("update:modelValue", t.cardinality === "many" ? f : void 0);
    }
    return (v, f) => (n(), r("div", kl, [
      s.value.length ? (n(), r("div", _l, [
        (n(!0), r(D, null, W(s.value, (S, F) => (n(), r("span", {
          key: `${S.kind}:${S.type}:${S.id}`,
          class: "crm-reference-chip"
        }, [
          a("span", null, d(S.label || p(se)(S.id)), 1),
          a("small", null, d(p(se)(S.type)), 1),
          e.disabled ? L("", !0) : (n(), r("button", {
            key: 0,
            type: "button",
            "aria-label": `Remove ${S.label || S.id}`,
            onClick: (O) => y(F)
          }, [
            C(p(M), { icon: "tabler:x" })
          ], 8, $l))
        ]))), 128))
      ])) : L("", !0),
      e.target.kind === "record" && (e.cardinality === "many" || !s.value.length) ? (n(), ae(Wa, {
        key: 1,
        "crm-id": e.crmId,
        "object-type": e.target.object_type,
        attributes: e.attributes,
        disabled: e.disabled,
        "model-value": e.cardinality === "one" ? s.value[0]?.id : "",
        placeholder: `Search ${p(se)(e.target.object_type || "records")}…`,
        onSelect: g
      }, null, 8, ["crm-id", "object-type", "attributes", "disabled", "model-value", "placeholder"])) : e.target.kind !== "record" && (e.cardinality === "many" || !s.value.length) ? (n(), r("div", wl, [
        e.target.kind === "principal" && w.value.length > 1 ? Pe((n(), r("select", {
          key: 0,
          "onUpdate:modelValue": f[0] || (f[0] = (S) => h.value = S),
          class: "crm-input",
          disabled: e.disabled,
          "aria-label": "Principal type"
        }, [
          f[2] || (f[2] = a("option", { value: "" }, "Choose type…", -1)),
          (n(!0), r(D, null, W(w.value, (S) => (n(), r("option", {
            key: S,
            value: S
          }, d(p(se)(S)), 9, jl))), 128))
        ], 8, Cl)), [
          [fa, h.value]
        ]) : L("", !0),
        Pe(a("input", {
          "onUpdate:modelValue": f[1] || (f[1] = (S) => u.value = S),
          class: "crm-input",
          disabled: e.disabled,
          placeholder: e.target.kind === "component" ? "Component ID" : "Directory ID",
          "aria-label": e.target.kind === "component" ? "Component ID" : "Directory ID",
          onKeyup: Je(ze(i, ["prevent"]), ["enter"])
        }, null, 40, Il), [
          [Ze, u.value]
        ]),
        a("button", {
          type: "button",
          class: "crm-button",
          disabled: e.disabled || !u.value.trim() || !k.value,
          onClick: i
        }, [
          C(p(M), { icon: "tabler:plus" }),
          f[3] || (f[3] = Y("Add", -1))
        ], 8, Sl)
      ])) : L("", !0)
    ]));
  }
}), Rl = { class: "crm-filterbar" }, xl = ["aria-expanded", "aria-controls"], Ml = {
  key: 0,
  class: "crm-filter-count"
}, Vl = ["id"], Al = {
  key: 0,
  class: "crm-filter-empty"
}, Nl = ["value", "onChange"], Tl = ["value"], Ll = ["value", "onChange"], Ol = ["value"], El = {
  key: 0,
  class: "crm-filter-novalue"
}, Fl = ["value", "onChange"], Dl = ["value", "onChange"], Bl = ["value"], Pl = ["onChange"], ql = ["value", "selected"], Wl = ["type", "value", "onInput"], Ul = ["type", "value", "onInput"], zl = ["type", "value", "onInput"], Kl = ["onClick"], Yl = { class: "crm-filter-actions" }, Hl = { class: "crm-filter-chips" }, Gl = ["onClick"], Ql = { class: "crm-filter-chip-field" }, Jl = { class: "crm-filter-chip-op" }, Zl = {
  key: 0,
  class: "crm-filter-chip-value"
}, Xl = /* @__PURE__ */ ie({
  __name: "CrmFilterBar",
  props: {
    crmId: {},
    fields: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: o }) {
    const t = e, l = o, s = T(!1), u = Mt(), h = $(() => Bt(t.fields)), w = $(() => t.modelValue.filter(Wt)), j = $(() => w.value.length);
    function k(R) {
      return Ue(t.fields, R.attr);
    }
    function V(R) {
      return Pt(k(R)?.data_type || "text");
    }
    function g(R) {
      return k(R)?.config?.choices || [];
    }
    function i(R) {
      return Array.isArray(R) ? R.map(String) : [];
    }
    function y(R) {
      return gl(R, k(R));
    }
    function v(R) {
      const x = k(R)?.data_type || "text", _ = he[R.op].arity;
      return _ === "none" ? "none" : x === "boolean" ? "bool" : x === "select" || x === "multi_select" ? _ === "list" ? "choices-multi" : "choices-single" : x === "relation" ? "relation" : x === "number" || x === "currency" ? _ === "two" ? "number-range" : "number" : x === "date" ? _ === "two" ? "date-range" : "date" : "text";
    }
    function f(R) {
      l("update:modelValue", R);
    }
    function S(R, x) {
      f(t.modelValue.map((_) => _.id === R ? { ..._, ...x } : _));
    }
    function F(R, x) {
      const _ = Ue(t.fields, x);
      if (!_) return;
      const N = It(_);
      f(t.modelValue.map((E) => E.id === R ? { ...N, id: R } : E));
    }
    function O(R, x) {
      const _ = t.modelValue.find((N) => N.id === R);
      _ && S(R, ml(_, x, k(_)));
    }
    function z(R, x) {
      S(R, { value: x });
    }
    function K(R, x) {
      S(R, { value2: x });
    }
    function ee(R, x) {
      const _ = x.target;
      S(R, { value: [..._.selectedOptions].map((N) => N.value) });
    }
    function Z() {
      const R = h.value[0];
      R && (f([...t.modelValue, It(R)]), s.value = !0);
    }
    function Q(R) {
      f(t.modelValue.filter((x) => x.id !== R));
    }
    function U() {
      f([]);
    }
    function J(R, x) {
      R.currentTarget.contains(R.relatedTarget) || x();
    }
    return (R, x) => (n(), r("div", Rl, [
      a("div", {
        class: "crm-filter-add",
        onFocusout: x[1] || (x[1] = (_) => J(_, () => s.value = !1))
      }, [
        a("button", {
          class: X(["crm-button", { active: s.value || j.value > 0 }]),
          "aria-expanded": s.value,
          "aria-controls": p(u),
          onClick: x[0] || (x[0] = (_) => s.value = !s.value)
        }, [
          C(p(M), { icon: "tabler:filter" }),
          x[2] || (x[2] = Y("Filter", -1)),
          j.value ? (n(), r("b", Ml, d(j.value), 1)) : L("", !0)
        ], 10, xl),
        s.value ? (n(), r("div", {
          key: 0,
          id: p(u),
          class: "crm-filter-menu",
          role: "group",
          "aria-label": "Filter conditions"
        }, [
          e.modelValue.length ? L("", !0) : (n(), r("div", Al, "No conditions yet.")),
          (n(!0), r(D, null, W(e.modelValue, (_) => (n(), r("div", {
            key: _.id,
            class: "crm-filter-row"
          }, [
            a("select", {
              class: "crm-input",
              value: _.attr,
              "aria-label": "Filter field",
              onChange: (N) => F(_.id, N.target.value)
            }, [
              (n(!0), r(D, null, W(h.value, (N) => (n(), r("option", {
                key: N.attr,
                value: N.attr
              }, d(N.label || p(se)(N.attr)), 9, Tl))), 128))
            ], 40, Nl),
            a("select", {
              class: "crm-input",
              value: _.op,
              "aria-label": "Filter operator",
              onChange: (N) => O(_.id, N.target.value)
            }, [
              (n(!0), r(D, null, W(V(_), (N) => (n(), r("option", {
                key: N,
                value: N
              }, d(p(he)[N].label), 9, Ol))), 128))
            ], 40, Ll),
            v(_) === "none" ? (n(), r("span", El)) : v(_) === "bool" ? (n(), r("select", {
              key: 1,
              class: "crm-input",
              value: String(_.value === !0),
              "aria-label": "Filter value",
              onChange: (N) => z(_.id, N.target.value === "true")
            }, [...x[3] || (x[3] = [
              a("option", { value: "true" }, "Yes", -1),
              a("option", { value: "false" }, "No", -1)
            ])], 40, Fl)) : v(_) === "choices-single" ? (n(), r("select", {
              key: 2,
              class: "crm-input",
              value: String(_.value ?? ""),
              "aria-label": "Filter value",
              onChange: (N) => z(_.id, N.target.value)
            }, [
              x[4] || (x[4] = a("option", {
                value: "",
                disabled: ""
              }, "Select…", -1)),
              (n(!0), r(D, null, W(g(_), (N) => (n(), r("option", {
                key: N,
                value: N
              }, d(N), 9, Bl))), 128))
            ], 40, Dl)) : v(_) === "choices-multi" ? (n(), r("select", {
              key: 3,
              class: "crm-input crm-multi",
              multiple: "",
              "aria-label": "Filter values",
              onChange: (N) => ee(_.id, N)
            }, [
              (n(!0), r(D, null, W(g(_), (N) => (n(), r("option", {
                key: N,
                value: N,
                selected: i(_.value).includes(N)
              }, d(N), 9, ql))), 128))
            ], 40, Pl)) : v(_) === "relation" && p(Ve)(k(_)) ? (n(), ae(Ut, {
              key: 4,
              class: "crm-filter-relation",
              "crm-id": e.crmId,
              target: p(Ve)(k(_)),
              cardinality: "one",
              "model-value": _.value,
              attributes: e.fields,
              "onUpdate:modelValue": (N) => z(_.id, N ?? "")
            }, null, 8, ["crm-id", "target", "model-value", "attributes", "onUpdate:modelValue"])) : v(_) === "number-range" || v(_) === "date-range" ? (n(), r(D, { key: 5 }, [
              a("input", {
                class: "crm-input",
                type: v(_) === "date-range" ? "date" : "number",
                value: _.value ?? "",
                "aria-label": "Filter range start",
                onInput: (N) => z(_.id, N.target.value)
              }, null, 40, Wl),
              x[5] || (x[5] = a("span", { class: "crm-filter-dash" }, "–", -1)),
              a("input", {
                class: "crm-input",
                type: v(_) === "date-range" ? "date" : "number",
                value: _.value2 ?? "",
                "aria-label": "Filter range end",
                onInput: (N) => K(_.id, N.target.value)
              }, null, 40, Ul)
            ], 64)) : (n(), r("input", {
              key: 6,
              class: "crm-input",
              type: v(_) === "number" ? "number" : v(_) === "date" ? "date" : "text",
              value: _.value ?? "",
              placeholder: "Value",
              "aria-label": "Filter value",
              onInput: (N) => z(_.id, N.target.value)
            }, null, 40, zl)),
            a("button", {
              class: "crm-icon-button danger",
              title: "Remove condition",
              "aria-label": "Remove condition",
              onClick: (N) => Q(_.id)
            }, [
              C(p(M), { icon: "tabler:x" })
            ], 8, Kl)
          ]))), 128)),
          a("div", Yl, [
            a("button", {
              class: "crm-button",
              onClick: Z
            }, [
              C(p(M), { icon: "tabler:plus" }),
              x[6] || (x[6] = Y("Add condition", -1))
            ]),
            e.modelValue.length ? (n(), r("button", {
              key: 0,
              class: "crm-button danger-text",
              onClick: U
            }, "Clear all")) : L("", !0)
          ])
        ], 8, Vl)) : L("", !0)
      ], 32),
      a("div", Hl, [
        (n(!0), r(D, null, W(w.value, (_) => (n(), r("button", {
          key: _.id,
          class: "crm-filter-chip",
          onClick: (N) => Q(_.id)
        }, [
          a("span", Ql, d(y(_).field), 1),
          a("span", Jl, d(y(_).op), 1),
          y(_).value ? (n(), r("span", Zl, d(y(_).value), 1)) : L("", !0),
          C(p(M), { icon: "tabler:x" })
        ], 8, Gl))), 128))
      ])
    ]));
  }
}), en = {
  key: 0,
  class: "crm-rels"
}, tn = ["href"], an = ["onClick"], ln = {
  key: 2,
  class: "crm-rel plain"
}, nn = {
  key: 1,
  class: "crm-muted"
}, rn = {
  key: 1,
  class: "crm-muted",
  "aria-hidden": "true"
}, sn = {
  key: 2,
  class: "crm-struct"
}, on = { class: "crm-struct-grid" }, un = {
  key: 0,
  class: "crm-flag"
}, cn = {
  key: 1,
  class: "crm-flag-blank",
  "aria-hidden": "true"
}, dn = {
  key: 4,
  class: "crm-chips"
}, vn = ["href"], mn = ["href"], Ne = /* @__PURE__ */ ie({
  __name: "ValueDisplay",
  props: {
    value: { type: [String, Number, Boolean, null, Array, Object], default: void 0 },
    attribute: { default: void 0 },
    compact: { type: Boolean },
    names: { default: void 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: o }) {
    const t = e, l = o, s = $(() => t.attribute?.data_type === "relation"), u = $(() => s.value ? lt(t.value, t.names, Ve(t.attribute)) : []), h = $(() => t.attribute?.data_type === "boolean"), w = $(() => nt(t.value, t.attribute)), j = $(() => Array.isArray(t.value) && t.value.every((y) => y === null || typeof y != "object")), k = $(() => Ot(t.value, t.attribute)), V = $(() => k.value ? Et(t.value) : []), g = $(() => {
      const y = `${V.value.length} field${V.value.length === 1 ? "" : "s"}`, v = t.attribute?.label?.trim();
      return v ? `${v} — ${y}` : y;
    }), i = $(() => (!s.value && j.value ? t.value : t.attribute?.data_type === "select" && t.value ? [t.value] : []).map((v) => ({ key: String(v), label: ga(v) })));
    return (y, v) => s.value ? (n(), r("span", en, [
      u.value.length ? (n(!0), r(D, { key: 0 }, W(u.value, (f) => (n(), r(D, {
        key: `${f.kind}:${f.type}:${f.id}`
      }, [
        f.href ? (n(), r("a", {
          key: 0,
          class: "crm-rel",
          href: f.href,
          target: "_blank",
          rel: "noopener"
        }, d(f.label), 9, tn)) : f.route ? (n(), r("button", {
          key: 1,
          type: "button",
          class: "crm-rel",
          onClick: ze((S) => l("navigate", f.route), ["stop"])
        }, d(f.label), 9, an)) : (n(), r("span", ln, d(f.label), 1))
      ], 64))), 128)) : (n(), r("span", nn, "—"))
    ])) : k.value && e.compact ? (n(), r("span", rn, "—")) : k.value ? (n(), r("details", sn, [
      a("summary", null, d(g.value), 1),
      a("dl", on, [
        (n(!0), r(D, null, W(V.value, (f) => (n(), r("div", {
          key: f.label
        }, [
          a("dt", null, d(f.label), 1),
          a("dd", null, d(f.text), 1)
        ]))), 128))
      ])
    ])) : h.value && e.compact ? (n(), r(D, { key: 3 }, [
      e.value === !0 ? (n(), r("span", un, d(e.attribute?.label || "Yes"), 1)) : (n(), r("span", cn))
    ], 64)) : i.value.length ? (n(), r("span", dn, [
      (n(!0), r(D, null, W(i.value, (f) => (n(), r("span", {
        key: f.key,
        class: "crm-chip"
      }, d(f.label), 1))), 128))
    ])) : e.attribute?.data_type === "email" && e.value ? (n(), r("a", {
      key: 5,
      class: "crm-link",
      href: `mailto:${e.value}`
    }, d(w.value), 9, vn)) : e.attribute?.data_type === "url" && e.value ? (n(), r("a", {
      key: 6,
      class: "crm-link",
      href: String(e.value),
      target: "_blank",
      rel: "noopener"
    }, d(w.value), 9, mn)) : h.value && typeof e.value == "boolean" ? (n(), r("span", {
      key: 7,
      class: X(["crm-boolean", { on: e.value === !0 }])
    }, [
      v[0] || (v[0] = a("span", null, null, -1)),
      Y(d(w.value), 1)
    ], 2)) : (n(), r("span", {
      key: 8,
      class: X({ "crm-muted": w.value === "—", "crm-value-compact": e.compact })
    }, d(w.value), 3));
  }
}), bn = { class: "crm-field" }, fn = { class: "crm-field-label" }, yn = {
  key: 0,
  "aria-label": "required"
}, pn = {
  key: 0,
  class: "crm-field-help"
}, hn = ["value", "disabled"], gn = ["value"], kn = ["value", "disabled"], _n = ["value"], $n = {
  key: 3,
  class: "crm-switch"
}, wn = ["checked", "disabled"], Cn = {
  key: 5,
  class: "crm-inline-error",
  role: "alert"
}, jn = ["type", "value", "required", "min", "max", "minlength", "maxlength", "pattern", "disabled"], In = /* @__PURE__ */ ie({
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
    const t = e, l = o, s = $(() => t.attribute.config || {});
    function u(V) {
      const g = V.target;
      t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? l("update:modelValue", g.value === "" ? void 0 : Number(g.value)) : t.attribute.data_type === "datetime" ? l("update:modelValue", g.value === "" ? void 0 : `${g.value}:00`) : l("update:modelValue", g.value);
    }
    function h(V) {
      const g = V.target;
      l("update:modelValue", [...g.selectedOptions].map((i) => i.value));
    }
    const w = $(() => Ve(t.attribute)), j = $(() => t.attribute.data_type === "email" ? "email" : t.attribute.data_type === "url" ? "url" : t.attribute.data_type === "date" ? "date" : t.attribute.data_type === "time" ? "time" : t.attribute.data_type === "datetime" ? "datetime-local" : t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? "number" : "text"), k = $(() => t.attribute.data_type === "datetime" && typeof t.modelValue == "string" ? t.modelValue.slice(0, 16) : t.modelValue ?? "");
    return (V, g) => (n(), r("label", bn, [
      a("span", fn, [
        Y(d(e.attribute.label || e.attribute.attr), 1),
        s.value.required ? (n(), r("b", yn, "*")) : L("", !0)
      ]),
      s.value.help || s.value.description ? (n(), r("span", pn, d(s.value.help || s.value.description), 1)) : L("", !0),
      e.attribute.data_type === "select" ? (n(), r("select", {
        key: 1,
        class: "crm-input",
        value: e.modelValue ?? "",
        disabled: e.disabled,
        onChange: u
      }, [
        g[2] || (g[2] = a("option", { value: "" }, "Select…", -1)),
        (n(!0), r(D, null, W(s.value.choices || [], (i) => (n(), r("option", {
          key: i,
          value: i
        }, d(i), 9, gn))), 128))
      ], 40, hn)) : e.attribute.data_type === "multi_select" ? (n(), r("select", {
        key: 2,
        class: "crm-input crm-multi",
        multiple: "",
        value: Array.isArray(e.modelValue) ? e.modelValue : [],
        disabled: e.disabled,
        onChange: h
      }, [
        (n(!0), r(D, null, W(s.value.choices || [], (i) => (n(), r("option", {
          key: i,
          value: i
        }, d(i), 9, _n))), 128))
      ], 40, kn)) : e.attribute.data_type === "boolean" ? (n(), r("label", $n, [
        a("input", {
          type: "checkbox",
          checked: e.modelValue === !0,
          disabled: e.disabled,
          onChange: g[0] || (g[0] = (i) => l("update:modelValue", i.target.checked))
        }, null, 40, wn),
        g[3] || (g[3] = a("span", null, null, -1)),
        a("em", null, d(e.modelValue === !0 ? "Yes" : "No"), 1)
      ])) : e.attribute.data_type === "relation" && w.value ? (n(), ae(Ut, {
        key: 4,
        "crm-id": e.crmId,
        target: w.value,
        cardinality: s.value.cardinality === "many" ? "many" : "one",
        "model-value": e.modelValue,
        attributes: e.attributes,
        disabled: e.disabled,
        "onUpdate:modelValue": g[1] || (g[1] = (i) => l("update:modelValue", i))
      }, null, 8, ["crm-id", "target", "cardinality", "model-value", "attributes", "disabled"])) : e.attribute.data_type === "relation" ? (n(), r("span", Cn, "This relation has no typed target.")) : (n(), r("input", {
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
        onInput: u
      }, null, 40, jn))
    ]));
  }
}), Sn = { class: "crm-dialog-head" }, Rn = {
  key: 0,
  class: "crm-inline-error",
  role: "alert"
}, xn = { class: "crm-dialog-foot" }, Mn = ["disabled"], Vn = ["disabled"], zt = /* @__PURE__ */ ie({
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
    const t = e, l = o, s = ya({ ...t.record?.values || {} }), u = T(""), h = () => l("close"), w = { content: { class: "crm-dialog-content" } }, j = $(() => t.attributes.filter((g) => Ft(g).form !== !1));
    function k(g, i) {
      i === void 0 || i === "" ? delete s[g] : s[g] = i;
    }
    function V() {
      const g = j.value.find((i) => i.config?.required && (s[i.attr] === void 0 || s[i.attr] === ""));
      if (g) {
        u.value = `${g.label || g.attr} is required.`;
        return;
      }
      u.value = "", l("save", { ...s });
    }
    return (g, i) => (n(), ae(p(Ua), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: w,
      "aria-label": e.title,
      "onUpdate:visible": i[0] || (i[0] = (y) => {
        y || h();
      })
    }, {
      default: Vt(() => [
        a("header", Sn, [
          a("div", null, [
            a("h2", null, d(e.title), 1),
            i[1] || (i[1] = a("p", null, "Fields follow this object’s CRM schema.", -1))
          ]),
          a("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: h
          }, [
            C(p(M), { icon: "tabler:x" })
          ])
        ]),
        a("form", {
          class: "crm-dialog-body crm-form-grid crm-record-form",
          onSubmit: ze(V, ["prevent"])
        }, [
          (n(!0), r(D, null, W(j.value, (y) => (n(), ae(In, {
            key: y.attr,
            class: X(`crm-field-span-${p(ka)(y)}`),
            "crm-id": e.crmId,
            attribute: y,
            attributes: e.schema,
            "model-value": s[y.attr],
            "onUpdate:modelValue": (v) => k(y.attr, v)
          }, null, 8, ["class", "crm-id", "attribute", "attributes", "model-value", "onUpdate:modelValue"]))), 128))
        ], 32),
        u.value ? (n(), r("div", Rn, d(u.value), 1)) : L("", !0),
        a("footer", xn, [
          a("button", {
            type: "button",
            class: "crm-button",
            disabled: e.saving,
            onClick: h
          }, "Cancel", 8, Mn),
          a("button", {
            type: "button",
            class: "crm-button primary",
            disabled: e.saving,
            onClick: V
          }, [
            C(p(M), {
              icon: e.saving ? "tabler:loader-2" : "tabler:check",
              class: X({ spin: e.saving })
            }, null, 8, ["icon", "class"]),
            Y(d(e.saving ? "Saving…" : "Save"), 1)
          ], 8, Vn)
        ])
      ]),
      _: 1
    }, 8, ["aria-label"]));
  }
}), An = { class: "crm-page" }, Nn = { class: "crm-page-head" }, Tn = { class: "crm-page-title" }, Ln = { class: "crm-page-actions" }, On = {
  key: 0,
  class: "crm-search crm-command"
}, En = ["placeholder"], Fn = {
  key: 0,
  class: "crm-command-scoped",
  title: "Typed scope tokens are applied as filters"
}, Dn = ["title"], Bn = ["aria-expanded", "aria-controls"], Pn = ["id"], qn = ["checked", "disabled", "onChange"], Wn = {
  class: "crm-segment",
  "aria-label": "View layout"
}, Un = ["aria-pressed"], zn = ["aria-pressed"], Kn = ["aria-pressed"], Yn = {
  class: "crm-viewsbar",
  role: "tablist",
  "aria-label": "Saved views"
}, Hn = ["aria-selected"], Gn = ["aria-selected", "onClick"], Qn = { class: "crm-vtab-save" }, Jn = ["disabled"], Zn = {
  key: 0,
  class: "crm-state"
}, Xn = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, er = { class: "crm-table-wrap" }, tr = { class: "crm-table" }, ar = ["onClick"], lr = ["onClick"], nr = { class: "crm-avatar" }, rr = {
  key: 1,
  class: "crm-cell"
}, sr = ["aria-label", "onClick"], or = {
  key: 0,
  class: "crm-empty"
}, ir = { class: "crm-empty-icon" }, ur = {
  key: 0,
  class: "crm-gridfoot"
}, cr = { class: "crm-mono" }, dr = ["disabled"], vr = { class: "crm-foot-meta" }, mr = { class: "crm-mono" }, br = {
  key: 3,
  class: "crm-board"
}, fr = ["onDrop"], yr = { class: "crm-board-cards" }, pr = ["draggable", "onDragstart", "onClick"], hr = { class: "crm-avatar" }, gr = { key: 0 }, kr = { key: 0 }, _r = ["onClick"], $r = {
  key: 4,
  class: "crm-feed"
}, wr = { class: "crm-activity-icon" }, Cr = ["onClick"], jr = ["datetime"], Ir = {
  key: 0,
  class: "crm-empty"
}, Sr = { class: "crm-empty-icon" }, je = 50, Ge = 30, Rr = /* @__PURE__ */ ie({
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
    const t = ["updated_at", "created_at", "record_id"], l = e, s = o, u = T([]), h = T({}), w = T([]), j = T({}), k = T("table"), V = T(""), g = T(""), i = T([]), y = T(!0), v = T(!1), f = T(""), S = T(!1), F = T(!1), O = T(!1), z = Mt(), K = T(!1), ee = T(""), Z = T(""), Q = T([]), U = T({ attr: "", dir: "asc" }), J = T([]), R = T(0), x = T(0), _ = T(0);
    let N = {};
    const E = $(() => Se(l.attributes, l.object.type)), I = $(() => rt(E.value)), q = $(() => _a(E.value)), de = $(() => [...l.views.filter((m) => m.object_type === l.object.type), ...Q.value]), me = $(() => [...fl(J.value, E.value), ...i.value]), H = $(() => $a(l.pipelines, l.object)), fe = $(() => Object.fromEntries(E.value.map((m) => [m.attr, m]))), Ce = $(() => new Set(E.value.map((m) => m.attr))), Oe = $(() => l.views.find((m) => m.object_type === l.object.type && (m.layout === "table" || !m.layout) && Array.isArray(m.spec?.columns) && (m.spec?.columns?.length || 0) > 0)), Ke = $(() => {
      const m = Oe.value?.spec?.columns?.filter((c) => Ce.value.has(c));
      return m && m.length ? m : wa(E.value);
    }), P = T(null), A = $(() => {
      const m = P.value ? P.value.filter((c) => Ce.value.has(c)) : [];
      return m.length ? m : Ke.value;
    }), le = $(() => Object.fromEntries(u.value.map((m) => [m.record_id, m]))), Re = $(() => me.value.length > 0 || g.value.trim() !== ""), Ee = $(() => u.value.length), ct = $(() => Ee.value < R.value), Jt = $(() => Object.values(j.value).reduce((m, c) => m + c.total, 0)), dt = $(() => {
      const m = (c) => c === 1 ? pe(l.object).toLowerCase() : l.object.label.toLowerCase();
      return k.value === "board" ? `${Jt.value} in ${H.value?.label || "pipeline"}` : Re.value ? `${R.value} of ${x.value} ${m(R.value)}` : `${x.value} ${m(x.value)}`;
    }), Zt = $(() => `${Ee.value ? 1 : 0}–${Ee.value} of ${R.value}`);
    function vt() {
      const c = (N[l.crmId] || {})[l.object.type];
      return c && typeof c == "object" ? c : {};
    }
    async function Ye(m) {
      const c = { ...N[l.crmId] || {} };
      c[l.object.type] = { ...vt(), ...m }, N = { ...N, [l.crmId]: c }, await xa(N);
    }
    async function mt(m) {
      try {
        await Ye(m);
      } catch (c) {
        te.toast({ severity: "error", summary: "Could not save view preferences", detail: re(c, "Profile write failed.") });
      }
    }
    function Xt(m) {
      if (m === I.value?.attr) return;
      const c = P.value ? [...P.value] : [...A.value], b = c.indexOf(m);
      b >= 0 ? c.splice(b, 1) : c.push(m), P.value = c, mt({ columns: c });
    }
    function ea(m) {
      m.currentTarget.contains(m.relatedTarget) || (O.value = !1);
    }
    function bt(m) {
      if (!m) return "";
      for (const c of q.value) {
        const b = m.values[c.attr];
        if (!(b == null || b === "")) {
          if (c.data_type === "relation") {
            const B = lt(b, h.value, c.config?.target);
            if (B.length) return B.map((G) => G.label).join(", ");
          }
          return nt(b, c);
        }
      }
      return "";
    }
    function ge(m, c = "") {
      return m ? Me(m, E.value) : c;
    }
    async function Fe(m, c) {
      We(m, l.object.type, c, l.attributes);
      const b = E.value.filter((G) => G.data_type === "relation"), B = /* @__PURE__ */ new Set();
      for (const G of m) for (const ce of b) for (const oe of Ra(G.values[ce.attr])) c[oe] || B.add(oe);
      B.size && We(await Ie(l.crmId, [...B]), "", c, l.attributes);
    }
    async function ue(m = {}) {
      const c = m.background ? Math.max(je, u.value.length) : je;
      m.background || (y.value = !0, f.value = "", _.value = 0);
      try {
        const [b, B, G] = await Promise.all([
          gt(l.crmId, l.object.type, { filters: me.value, sort: U.value.attr ? U.value : void 0, search: g.value, limit: c, offset: 0 }),
          Tt(l.crmId, l.object.type),
          Xe(l.crmId, void 0, 100)
        ]);
        u.value = b.rows, R.value = b.total, x.value = B, w.value = G, _.value = Math.max(0, b.rows.length - je), f.value = "";
        const ce = {};
        await Fe(b.rows, ce), h.value = ce, k.value === "board" && await ft();
      } catch (b) {
        m.background || (f.value = re(b, `${l.object.label} could not load.`));
      } finally {
        m.background || (y.value = !1);
      }
    }
    async function ta() {
      if (!(v.value || !ct.value)) {
        v.value = !0;
        try {
          _.value += je;
          const m = await gt(l.crmId, l.object.type, { filters: me.value, sort: U.value.attr ? U.value : void 0, search: g.value, limit: je, offset: _.value });
          u.value = [...u.value, ...m.rows], R.value = m.total;
          const c = { ...h.value };
          await Fe(m.rows, c), h.value = c;
        } catch (m) {
          te.toast({ severity: "error", summary: "Could not load more", detail: re(m, "CRM query failed.") });
        } finally {
          v.value = !1;
        }
      }
    }
    async function ft() {
      if (!H.value) {
        j.value = {};
        return;
      }
      const m = await kt(l.crmId, H.value.collection_id, { limit: Ge, offset: 0 }), c = Object.values(m).flatMap((oe) => oe.records.map((ke) => ke.record_id)), b = c.length ? await Ie(l.crmId, c) : [], B = Object.fromEntries(b.map((oe) => [oe.record_id, oe])), G = {};
      for (const oe of ht(H.value)) {
        const ke = m[oe.stage_id] || { records: [], total: 0 };
        G[oe.stage_id] = { rows: ke.records.map((ye) => B[ye.record_id]).filter(Boolean), total: ke.total };
      }
      const ce = { ...h.value };
      await Fe(b, ce), j.value = G, h.value = ce;
    }
    async function aa(m) {
      const c = j.value[m.stage_id];
      if (!H.value || !c || c.rows.length >= c.total) return;
      const b = await kt(l.crmId, H.value.collection_id, { limit: Ge, offset: c.rows.length }), B = (b[m.stage_id]?.records || []).map((ye) => ye.record_id), G = B.length ? await Ie(l.crmId, B) : [], ce = Object.fromEntries(G.map((ye) => [ye.record_id, ye])), oe = B.map((ye) => ce[ye]).filter(Boolean), ke = { ...h.value };
      await Fe(oe, ke), j.value = { ...j.value, [m.stage_id]: { rows: [...c.rows, ...oe], total: b[m.stage_id]?.total || c.total } }, h.value = ke;
    }
    function la(m) {
      U.value = { attr: m, dir: U.value.attr === m && U.value.dir === "asc" ? "desc" : "asc" }, mt({ sort: U.value }), ue();
    }
    async function na(m) {
      F.value = !0;
      const c = ja(l.object.type);
      try {
        await qe(l.crmId, ul(c, l.object.type, E.value, m)), te.toast({ severity: "success", summary: `${pe(l.object)} created`, detail: Me({ record_id: c, values: m }, E.value) }), S.value = !1, await ue(), s("navigate", $e(l.object.type, c));
      } catch (b) {
        te.toast({ severity: "error", summary: "Could not create record", detail: re(b, "CRM write failed.") });
      } finally {
        F.value = !1;
      }
    }
    async function ra(m, c) {
      if (!H.value) return;
      const b = Object.entries(j.value).find(([, B]) => B.rows.some((G) => G.record_id === m.record_id))?.[0];
      if (b !== c.stage_id)
        try {
          await qe(l.crmId, [{ type: we.membershipSet, body: { collection_id: H.value.collection_id, record_id: m.record_id, stage_id: c.stage_id, position: (j.value[c.stage_id]?.total || 0) + 1, ...b ? { from_stage_id: b } : {} } }]), te.toast({ severity: "success", summary: "Stage updated", detail: ge(m) }), await ue();
        } catch (B) {
          te.toast({ severity: "error", summary: "Could not move record", detail: re(B, "CRM write failed.") });
        }
    }
    function sa(m) {
      return String(m.payload?.title || m.activity_type || "Activity");
    }
    function oa(m) {
      Z.value = m.view_id, V.value = "", i.value = [], g.value = "", J.value = m.layout === "board" ? [] : yl(m.spec?.filters, E.value);
      const c = Array.isArray(m.spec?.columns) ? m.spec.columns.filter((b) => Ce.value.has(b)) : [];
      c.length && (P.value = c.slice(), Ye({ columns: c })), m.spec?.sort?.attr && (U.value = { attr: m.spec.sort.attr, dir: m.spec.sort.dir === "desc" ? "desc" : "asc" }), m.layout === "board" && H.value ? k.value = "board" : m.layout === "timeline" ? k.value = "timeline" : k.value = "table", ue();
    }
    function ia() {
      Z.value = "", J.value = [], V.value = "", i.value = [], g.value = "", ue();
    }
    function yt() {
      const m = ee.value.trim();
      m && (ua(m), ee.value = "", K.value = !1);
    }
    async function ua(m) {
      const c = `private:${l.object.type}:${Ia(m) || "view"}`, b = k.value === "board" ? { columns: A.value, sort: U.value } : { filters: me.value, columns: A.value, sort: U.value }, B = { view_id: c, object_type: l.object.type, name: m, layout: k.value, spec: b };
      k.value === "board" && H.value && (B.collection_id = H.value.collection_id);
      try {
        const G = [...Q.value.filter((ce) => ce.view_id !== c), B];
        Q.value = G, await Ye({ views: G }), te.toast({ severity: "success", summary: "View saved", detail: m });
      } catch (G) {
        te.toast({ severity: "error", summary: "Could not save view", detail: re(G, "CRM write failed.") });
      }
    }
    async function pt() {
      try {
        N = await Sa();
      } catch (b) {
        N = {}, te.toast({ severity: "error", summary: "Could not load view preferences", detail: re(b, "Profile read failed.") });
      }
      const m = vt();
      Q.value = Array.isArray(m.views) ? m.views.filter((b) => b && b.object_type === l.object.type && b.view_id.startsWith(`private:${l.object.type}:`)) : [], Array.isArray(m.columns) && m.columns.length && (P.value = m.columns.slice());
      const c = Oe.value?.spec?.sort;
      m.sort?.attr ? U.value = { attr: m.sort.attr, dir: m.sort.dir === "desc" ? "desc" : "asc" } : c?.attr && (Ce.value.has(c.attr) || t.includes(c.attr)) ? U.value = { attr: c.attr, dir: c.dir === "desc" ? "desc" : "asc" } : U.value = { attr: I.value?.attr || "", dir: "asc" };
    }
    function ca() {
      const { filters: m, text: c } = hl(V.value, E.value);
      i.value = m, g.value = c;
    }
    function da() {
      ca(), ue();
    }
    ve(() => k.value, (m) => {
      m === "board" && ft();
    }), ve(() => l.object.type, async () => {
      k.value = "table", V.value = "", g.value = "", i.value = [], O.value = !1, J.value = [], P.value = null, Z.value = "", await pt(), await ue();
    }), ve(() => JSON.stringify(me.value), () => ue()), ve(() => l.revision, () => {
      ue({ background: !0 });
    });
    let xe;
    return ve(V, () => {
      xe && clearTimeout(xe), xe = setTimeout(da, 250);
    }), At(() => {
      xe && clearTimeout(xe);
    }), Te(async () => {
      await pt(), await ue();
    }), (m, c) => (n(), r("section", An, [
      a("header", Nn, [
        a("div", Tn, [
          c[16] || (c[16] = a("span", { class: "crm-eyebrow" }, "Records", -1)),
          a("h1", null, d(e.object.label), 1)
        ]),
        a("div", Ln, [
          k.value !== "board" ? (n(), r("label", On, [
            C(p(M), { icon: "tabler:search" }),
            Pe(a("input", {
              "onUpdate:modelValue": c[0] || (c[0] = (b) => V.value = b),
              type: "search",
              placeholder: `Search ${e.object.label.toLowerCase()} · attr:value…`,
              "aria-label": "Search and scope"
            }, null, 8, En), [
              [Ze, V.value]
            ]),
            i.value.length ? (n(), r("kbd", Fn, d(i.value.length) + " scoped", 1)) : L("", !0)
          ])) : L("", !0),
          k.value !== "board" ? (n(), ae(Xl, {
            key: 1,
            modelValue: J.value,
            "onUpdate:modelValue": c[1] || (c[1] = (b) => J.value = b),
            "crm-id": e.crmId,
            fields: E.value
          }, null, 8, ["modelValue", "crm-id", "fields"])) : L("", !0),
          a("span", {
            class: "crm-count",
            title: dt.value
          }, d(dt.value), 9, Dn),
          k.value === "table" ? (n(), r("div", {
            key: 2,
            class: "crm-colpicker",
            onFocusout: ea
          }, [
            a("button", {
              class: X(["crm-icon-button", { active: O.value }]),
              title: "Columns",
              "aria-label": "Columns",
              "aria-expanded": O.value,
              "aria-controls": p(z),
              onClick: c[2] || (c[2] = (b) => O.value = !O.value)
            }, [
              C(p(M), { icon: "tabler:columns-3" })
            ], 10, Bn),
            O.value ? (n(), r("div", {
              key: 0,
              id: p(z),
              class: "crm-colmenu",
              role: "group",
              "aria-label": "Visible columns"
            }, [
              c[17] || (c[17] = a("span", { class: "crm-colmenu-label" }, "Columns", -1)),
              (n(!0), r(D, null, W(E.value, (b) => (n(), r("label", {
                key: b.attr,
                class: "crm-colopt"
              }, [
                a("input", {
                  type: "checkbox",
                  checked: A.value.includes(b.attr),
                  disabled: b.attr === I.value?.attr,
                  onChange: (B) => Xt(b.attr)
                }, null, 40, qn),
                a("span", null, d(b.label || b.attr), 1)
              ]))), 128))
            ], 8, Pn)) : L("", !0)
          ], 32)) : L("", !0),
          a("div", Wn, [
            a("button", {
              class: X({ active: k.value === "table" }),
              "aria-label": "Table view",
              "aria-pressed": k.value === "table",
              onClick: c[3] || (c[3] = (b) => k.value = "table")
            }, [
              C(p(M), { icon: "tabler:table" })
            ], 10, Un),
            H.value ? (n(), r("button", {
              key: 0,
              class: X({ active: k.value === "board" }),
              "aria-label": "Board view",
              "aria-pressed": k.value === "board",
              onClick: c[4] || (c[4] = (b) => k.value = "board")
            }, [
              C(p(M), { icon: "tabler:layout-kanban" })
            ], 10, zn)) : L("", !0),
            a("button", {
              class: X({ active: k.value === "timeline" }),
              "aria-label": "Timeline view",
              "aria-pressed": k.value === "timeline",
              onClick: c[5] || (c[5] = (b) => k.value = "timeline")
            }, [
              C(p(M), { icon: "tabler:timeline-event" })
            ], 10, Kn)
          ]),
          e.canWrite ? (n(), r("button", {
            key: 3,
            class: "crm-button primary",
            onClick: c[6] || (c[6] = (b) => S.value = !0)
          }, [
            C(p(M), { icon: "tabler:plus" }),
            Y("New " + d(p(pe)(e.object)), 1)
          ])) : L("", !0)
        ])
      ]),
      a("div", Yn, [
        a("button", {
          class: X(["crm-vtab", { active: !Z.value }]),
          role: "tab",
          "aria-selected": !Z.value,
          onClick: ia
        }, "All " + d(e.object.label.toLowerCase()), 11, Hn),
        (n(!0), r(D, null, W(de.value, (b) => (n(), r("button", {
          key: b.view_id,
          class: X(["crm-vtab", { active: Z.value === b.view_id }]),
          role: "tab",
          "aria-selected": Z.value === b.view_id,
          onClick: (B) => oa(b)
        }, d(b.name), 11, Gn))), 128)),
        a("div", Qn, [
          K.value ? (n(), r(D, { key: 1 }, [
            Pe(a("input", {
              "onUpdate:modelValue": c[8] || (c[8] = (b) => ee.value = b),
              class: "crm-input",
              placeholder: "Name this view",
              "aria-label": "View name",
              onKeyup: [
                Je(yt, ["enter"]),
                c[9] || (c[9] = Je((b) => K.value = !1, ["esc"]))
              ]
            }, null, 544), [
              [Ze, ee.value]
            ]),
            a("button", {
              class: "crm-button primary small",
              disabled: !ee.value.trim(),
              onClick: yt
            }, [
              C(p(M), { icon: "tabler:device-floppy" }),
              c[19] || (c[19] = Y("Save", -1))
            ], 8, Jn),
            a("button", {
              class: "crm-button small",
              onClick: c[10] || (c[10] = (b) => K.value = !1)
            }, "Cancel")
          ], 64)) : (n(), r("button", {
            key: 0,
            class: "crm-vtab add",
            onClick: c[7] || (c[7] = (b) => K.value = !0)
          }, [
            C(p(M), { icon: "tabler:plus" }),
            c[18] || (c[18] = Y("Save view", -1))
          ]))
        ])
      ]),
      y.value ? (n(), r("div", Zn, [
        C(p(M), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        Y(" Loading " + d(e.object.label.toLowerCase()) + "…", 1)
      ])) : f.value ? (n(), r("div", Xn, [
        C(p(M), { icon: "tabler:alert-circle" }),
        a("div", null, [
          a("strong", null, d(e.object.label) + " could not load", 1),
          a("span", null, d(f.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: c[11] || (c[11] = (b) => ue())
        }, "Try again")
      ])) : k.value === "table" ? (n(), r(D, { key: 2 }, [
        a("div", er, [
          a("table", tr, [
            a("thead", null, [
              a("tr", null, [
                (n(!0), r(D, null, W(A.value, (b) => (n(), r("th", { key: b }, [
                  a("button", {
                    onClick: (B) => la(b)
                  }, [
                    Y(d(fe.value[b]?.label || b), 1),
                    U.value.attr === b ? (n(), ae(p(M), {
                      key: 0,
                      icon: U.value.dir === "asc" ? "tabler:chevron-up" : "tabler:chevron-down"
                    }, null, 8, ["icon"])) : L("", !0)
                  ], 8, ar)
                ]))), 128)),
                c[20] || (c[20] = a("th", { "aria-label": "Open" }, null, -1))
              ])
            ]),
            a("tbody", null, [
              (n(!0), r(D, null, W(u.value, (b) => (n(), r("tr", {
                key: b.record_id
              }, [
                (n(!0), r(D, null, W(A.value, (B) => (n(), r("td", { key: B }, [
                  B === I.value?.attr ? (n(), r("button", {
                    key: 0,
                    type: "button",
                    class: "crm-name-cell crm-row-link",
                    onClick: (G) => s("navigate", p($e)(e.object.type, b.record_id))
                  }, [
                    a("span", nr, d(p(Ae)(ge(b))), 1),
                    a("strong", null, d(ge(b)), 1)
                  ], 8, lr)) : (n(), r("span", rr, [
                    C(Ne, {
                      value: b.values[B],
                      attribute: fe.value[B],
                      names: h.value,
                      compact: "",
                      onNavigate: c[12] || (c[12] = (G) => s("navigate", G))
                    }, null, 8, ["value", "attribute", "names"])
                  ]))
                ]))), 128)),
                a("td", null, [
                  a("button", {
                    type: "button",
                    class: "crm-row-open",
                    "aria-label": `Open ${ge(b)}`,
                    onClick: (B) => s("navigate", p($e)(e.object.type, b.record_id))
                  }, [
                    C(p(M), {
                      icon: "tabler:chevron-right",
                      class: "crm-row-arrow"
                    })
                  ], 8, sr)
                ])
              ]))), 128))
            ])
          ]),
          u.value.length ? L("", !0) : (n(), r("div", or, [
            a("span", ir, [
              C(p(M), { icon: "tabler:address-book-off" })
            ]),
            a("h2", null, d(Re.value ? "No matching records" : `No ${e.object.label.toLowerCase()} yet`), 1),
            a("p", null, d(Re.value ? "Try a different search or clear the filters." : `Create the first ${p(pe)(e.object).toLowerCase()} to get started.`), 1),
            !Re.value && e.canWrite ? (n(), r("button", {
              key: 0,
              class: "crm-button primary",
              onClick: c[13] || (c[13] = (b) => S.value = !0)
            }, [
              C(p(M), { icon: "tabler:plus" }),
              Y("New " + d(p(pe)(e.object)), 1)
            ])) : L("", !0)
          ]))
        ]),
        u.value.length ? (n(), r("footer", ur, [
          a("span", cr, d(Zt.value), 1),
          ct.value ? (n(), r("button", {
            key: 0,
            class: "crm-button",
            disabled: v.value,
            onClick: ta
          }, [
            v.value ? (n(), ae(p(M), {
              key: 0,
              icon: "tabler:loader-2",
              class: "spin"
            })) : L("", !0),
            Y("Load " + d(Math.min(je, R.value - Ee.value)) + " more", 1)
          ], 8, dr)) : L("", !0),
          c[22] || (c[22] = a("span", { class: "crm-grow" }, null, -1)),
          a("span", vr, [
            c[21] || (c[21] = Y("sorted by ", -1)),
            a("span", mr, d(U.value.attr) + " " + d(U.value.dir), 1)
          ])
        ])) : L("", !0)
      ], 64)) : k.value === "board" && H.value ? (n(), r("div", br, [
        (n(!0), r(D, null, W(p(ht)(H.value), (b) => (n(), r("section", {
          key: b.stage_id,
          class: "crm-board-column",
          onDragover: c[14] || (c[14] = ze(() => {
          }, ["prevent"])),
          onDrop: (B) => e.canWrite && B.dataTransfer?.getData("text/plain") && le.value[B.dataTransfer.getData("text/plain")] && ra(le.value[B.dataTransfer.getData("text/plain")], b)
        }, [
          a("header", null, [
            a("span", null, d(b.label), 1),
            a("b", null, d(j.value[b.stage_id]?.total ?? 0), 1)
          ]),
          a("div", yr, [
            (n(!0), r(D, null, W(j.value[b.stage_id]?.rows || [], (B) => (n(), r("button", {
              key: B.record_id,
              class: "crm-board-card",
              draggable: e.canWrite,
              onDragstart: (G) => e.canWrite && G.dataTransfer?.setData("text/plain", B.record_id),
              onClick: (G) => s("navigate", p($e)(e.object.type, B.record_id))
            }, [
              a("span", hr, d(p(Ae)(ge(B))), 1),
              a("span", null, [
                a("strong", null, d(ge(B)), 1),
                bt(B) ? (n(), r("small", gr, d(bt(B)), 1)) : L("", !0)
              ])
            ], 40, pr))), 128)),
            (j.value[b.stage_id]?.rows || []).length ? (j.value[b.stage_id]?.total ?? 0) > (j.value[b.stage_id]?.rows.length ?? 0) ? (n(), r("button", {
              key: 1,
              class: "crm-button ghost small crm-lane-more",
              onClick: (B) => aa(b)
            }, "Load " + d(Math.min(Ge, (j.value[b.stage_id]?.total ?? 0) - (j.value[b.stage_id]?.rows.length ?? 0))) + " more", 9, _r)) : L("", !0) : (n(), r("p", kr, "No records in " + d(b.label), 1))
          ])
        ], 40, fr))), 128))
      ])) : (n(), r("div", $r, [
        (n(!0), r(D, null, W(w.value, (b) => (n(), r("article", {
          key: b.activity_id,
          class: "crm-feed-item"
        }, [
          a("span", wr, [
            C(p(M), {
              icon: b.activity_type === "call" ? "tabler:phone" : b.activity_type === "email" ? "tabler:mail" : b.activity_type === "meeting" ? "tabler:calendar" : "tabler:note"
            }, null, 8, ["icon"])
          ]),
          a("div", null, [
            a("strong", null, d(sa(b)), 1),
            a("p", null, [
              b.record_id && le.value[b.record_id] ? (n(), r("button", {
                key: 0,
                onClick: (B) => s("navigate", p($e)(e.object.type, b.record_id))
              }, d(ge(le.value[b.record_id], b.record_id)), 9, Cr)) : L("", !0),
              a("span", null, d(b.activity_type), 1)
            ])
          ]),
          a("time", {
            datetime: b.occurred_at
          }, d(p(Ca)(b.occurred_at)), 9, jr)
        ]))), 128)),
        w.value.length ? L("", !0) : (n(), r("div", Ir, [
          a("span", Sr, [
            C(p(M), { icon: "tabler:timeline-event" })
          ]),
          c[23] || (c[23] = a("h2", null, "No activity yet", -1)),
          c[24] || (c[24] = a("p", null, "Calls, emails, meetings, and notes will appear here.", -1))
        ]))
      ])),
      S.value ? (n(), ae(zt, {
        key: 5,
        "crm-id": e.crmId,
        title: `New ${p(pe)(e.object)}`,
        attributes: E.value,
        schema: e.attributes,
        saving: F.value,
        onClose: c[15] || (c[15] = (b) => S.value = !1),
        onSave: na
      }, null, 8, ["crm-id", "title", "attributes", "schema", "saving"])) : L("", !0)
    ]));
  }
}), xr = 8e3, St = /* @__PURE__ */ new Map();
function Mr(e) {
  if (customElements.get(e)) return Promise.resolve();
  const o = St.get(e);
  if (o) return o;
  const t = Promise.resolve().then(() => Pa(e, { timeoutMs: xr })).then(() => {
  }).catch((l) => {
    console.warn(`CRM record panel <${e}> is unavailable.`, l);
  });
  return St.set(e, t), t;
}
const Vr = {
  meeting: "Meeting",
  call: "Call",
  email: "Email",
  note: "Note",
  task: "Task"
}, Ar = {
  meeting: "tabler:calendar-event",
  call: "tabler:phone",
  email: "tabler:mail",
  note: "tabler:note",
  task: "tabler:checkbox"
}, Nr = {
  in: "Inbound",
  inbound: "Inbound",
  out: "Outbound",
  outbound: "Outbound"
}, Tr = {
  scheduled: "Scheduled",
  completed: "Completed",
  rescheduled: "Rescheduled",
  no_show: "No show",
  canceled: "Canceled",
  cancelled: "Canceled"
}, Lr = "meeting";
function ne(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Le(e) {
  return ne(e).toLowerCase();
}
function it(e) {
  return Vr[Le(e)] || se(ne(e)) || "Activity";
}
function Or(e) {
  return Ar[Le(e)] || "tabler:point";
}
function Er(e) {
  const o = Le(e);
  return o ? Nr[o] || se(o) : "";
}
function Fr(e) {
  const o = Le(e);
  return o ? Tr[o] || se(o) : "";
}
function Dr(e) {
  const o = typeof e == "number" ? e : Number.parseFloat(ne(e));
  if (!Number.isFinite(o) || o <= 0) return "";
  const t = Math.round(o / 60);
  if (t < 1) return "Under a minute";
  if (t < 60) return `${t} min`;
  const l = Math.floor(t / 60), s = t % 60;
  return s === 0 ? `${l} hr` : `${l} hr ${s} min`;
}
function Br(e) {
  return ne(e.payload?.title) || it(e.activity_type);
}
function Pr(e) {
  const t = (ne(e).split("@")[0] ?? "").split(/[._+-]+/).filter((l) => l !== "");
  return t.length ? t.map((l) => l.charAt(0).toUpperCase() + l.slice(1)).join(" ") : ne(e);
}
function qr(e, o = "") {
  const t = e.payload?.attendee_emails, l = Array.isArray(t) ? t : [], s = ne(o).toLowerCase(), u = /* @__PURE__ */ new Set(), h = [];
  for (const w of l) {
    const j = ne(typeof w == "string" ? w : w?.email), k = j.toLowerCase();
    !j || k === s || u.has(k) || (u.add(k), h.push({ name: Pr(j), email: j }));
  }
  return h;
}
function Kt(e) {
  const o = e, t = ne(o.external_id);
  if (!t) return "";
  const l = ne(o.source);
  return l && t.startsWith(`${l}:`) ? t.slice(l.length + 1) : t;
}
function ut(e) {
  return Le(e.activity_type) === Lr;
}
function Wr(e) {
  const o = [];
  for (const t of e) {
    if (!ut(t)) continue;
    const l = Kt(t);
    l && !o.includes(l) && o.push(l);
  }
  return o;
}
function Ur(e, o) {
  const t = Math.max(1, Math.floor(o)), l = [];
  for (let s = 0; s < e.length; s += t) l.push(e.slice(s, s + t));
  return l;
}
function zr(e) {
  const o = {};
  if (!Array.isArray(e)) return o;
  for (const t of e) {
    const l = t ?? {}, s = ne(l.meeting_id);
    if (!s) continue;
    const u = Array.isArray(l.refs) ? l.refs : [];
    for (const h of u) {
      const w = ne(h?.external_id);
      w && (o[w] = s);
    }
  }
  return o;
}
function Kr(e) {
  const o = ne(e);
  return o ? `/meetings/${encodeURIComponent(o)}` : "";
}
function Yr(e, o) {
  if (!ut(e)) return "";
  const t = Kt(e);
  return t ? Kr(o[t] || "") : "";
}
function Hr(e) {
  const o = e, t = [{ key: "type", label: it(e.activity_type) }], l = Dr(o.duration_sec);
  l && t.push({ key: "duration", label: l, icon: "tabler:clock" });
  const s = Er(o.direction);
  s && t.push({ key: "direction", label: s, icon: "tabler:arrows-left-right" });
  const u = Fr(o.outcome);
  return u && t.push({ key: "outcome", label: u, icon: "tabler:flag" }), o.has_transcript === !0 && t.push({ key: "transcript", label: "Transcript", icon: "tabler:file-text" }), e.due_at && e.done !== !0 && t.push({ key: "due", label: "Open", icon: "tabler:hourglass" }), t;
}
function Gr(e) {
  const o = ne(e.source);
  return o ? se(o.toLowerCase()) : "";
}
const Qr = ["title", "attendee_emails"];
function Jr(e) {
  const o = e.payload;
  if (!_t(o)) return [];
  const t = {};
  for (const [l, s] of Object.entries(o))
    Qr.includes(l) || s == null || s === "" || Array.isArray(s) && s.length === 0 || _t(s) && Object.keys(s).length === 0 || (t[l] = s);
  return Object.keys(t).length ? Et(t).filter((l) => l.text !== "" && l.text !== "—") : [];
}
function Yt(e, o) {
  const t = ne(e.record_id);
  return t && t !== ne(o) ? t : "";
}
function Zr(e) {
  for (const o of e) {
    const t = ne(o.occurred_at);
    if (t) return t;
  }
  return "";
}
function Qe(e, o, t) {
  if (!t.id || !t.type) return;
  const l = `${t.direction}|${t.attr}|${t.id}`;
  o.has(l) || (o.add(l), e.push(t));
}
function Ht(e, o = []) {
  if (!e) return [];
  const t = [], l = /* @__PURE__ */ new Set();
  for (const s of e.associations?.outgoing || [])
    Qe(t, l, { id: s.target.id, type: s.target.type, attr: s.attr, direction: "outgoing" });
  for (const s of o)
    if (s.data_type === "relation")
      for (const u of at(e.values[s.attr]))
        u.kind === "record" && Qe(t, l, { id: u.id, type: u.type, attr: s.attr, direction: "outgoing" });
  for (const s of e.associations?.incoming || [])
    Qe(t, l, { id: s.source.id, type: s.source.type, attr: s.attr, direction: "incoming" });
  return t;
}
function Xr(e, o, t) {
  const l = e.direction === "outgoing" ? t : e.type;
  return Se(o, l).find((u) => u.attr === e.attr)?.label?.trim() || se(e.attr);
}
function Gt(e, o) {
  const t = /* @__PURE__ */ new Map();
  for (const u of e) {
    const h = t.get(u.type);
    h ? h.push(u) : t.set(u.type, [u]);
  }
  const l = o.map((u) => u.type).filter((u) => t.has(u)), s = [...t.keys()].filter((u) => !l.includes(u));
  return [...l, ...s].map((u) => ({
    type: u,
    label: o.find((h) => h.type === u)?.label || se(u),
    rows: t.get(u) || []
  }));
}
const Qt = 5;
function es(e, o, t = Qt) {
  const l = [];
  for (const s of Gt(e, o))
    for (const u of s.rows.slice(0, t)) l.includes(u.id) || l.push(u.id);
  return l;
}
const ts = {
  key: 0,
  class: "crm-card crm-fields-card"
}, as = { class: "crm-fields-kind" }, ls = { class: "crm-fields" }, ns = {
  key: 1,
  class: "crm-card crm-more-card"
}, rs = { class: "crm-more-summary" }, ss = { class: "crm-fields" }, os = /* @__PURE__ */ ie({
  __name: "RecordFields",
  props: {
    record: {},
    fields: {},
    names: {},
    stated: { default: () => [] }
  },
  emits: ["navigate"],
  setup(e, { emit: o }) {
    const t = e, l = o, s = $(() => Ma(t.fields)), u = $(() => Va(s.value.reading, t.record.values, t.stated)), h = $(() => Aa(s.value.reading, s.value.system, t.record.values));
    function w(j) {
      return Ot(t.record.values[j.attr], j);
    }
    return (j, k) => (n(), r(D, null, [
      u.value.length ? (n(), r("section", ts, [
        (n(!0), r(D, null, W(u.value, (V) => (n(), r("div", {
          key: V.key,
          class: "crm-fields-group"
        }, [
          a("p", as, d(V.label), 1),
          a("dl", ls, [
            (n(!0), r(D, null, W(V.fields, (g) => (n(), r("div", {
              key: g.attr,
              class: X({ stacked: w(g) })
            }, [
              a("dt", null, d(g.label || g.attr), 1),
              a("dd", null, [
                C(Ne, {
                  value: e.record.values[g.attr],
                  attribute: g,
                  names: e.names,
                  onNavigate: k[0] || (k[0] = (i) => l("navigate", i))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ]))), 128))
      ])) : L("", !0),
      h.value.length ? (n(), r("section", ns, [
        a("details", null, [
          a("summary", rs, [
            C(p(M), {
              icon: "tabler:chevron-right",
              class: "crm-more-caret",
              "aria-hidden": "true"
            }),
            k[2] || (k[2] = a("span", null, "More fields", -1)),
            a("small", null, d(h.value.length), 1)
          ]),
          a("dl", ss, [
            (n(!0), r(D, null, W(h.value, (V) => (n(), r("div", {
              key: V.attr,
              class: X({ stacked: w(V) })
            }, [
              a("dt", null, d(V.label || V.attr), 1),
              a("dd", null, [
                C(Ne, {
                  value: e.record.values[V.attr],
                  attribute: V,
                  names: e.names,
                  onNavigate: k[1] || (k[1] = (g) => l("navigate", g))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ])
      ])) : L("", !0)
    ], 64));
  }
}), is = { class: "crm-card crm-timeline-card" }, us = { class: "crm-card-head" }, cs = { key: 0 }, ds = {
  key: 0,
  class: "crm-inline-error",
  role: "status",
  "data-test": "link-error"
}, vs = {
  key: 1,
  class: "crm-timeline"
}, ms = { class: "crm-activity-icon" }, bs = { class: "crm-timeline-body" }, fs = { class: "crm-timeline-head" }, ys = ["datetime"], ps = { class: "crm-timeline-facts" }, hs = {
  key: 0,
  class: "crm-fact",
  "data-test": "activity-source"
}, gs = {
  key: 0,
  class: "crm-timeline-people"
}, ks = ["title"], _s = {
  key: 0,
  class: "crm-muted"
}, $s = {
  key: 0,
  class: "crm-timeline-anchor",
  "data-test": "activity-anchor"
}, ws = ["onClick"], Cs = { key: 1 }, js = {
  key: 1,
  class: "crm-timeline-details",
  "data-test": "activity-details"
}, Is = {
  key: 2,
  class: "crm-empty-copy"
}, Ss = ["disabled"], Rs = 100, Rt = 3, xs = /* @__PURE__ */ ie({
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
    const t = e, l = o, s = T({}), u = T("");
    let h = 0;
    function w(i) {
      const y = Yt(i, t.recordId);
      if (!y) return { name: "", route: "" };
      const v = t.names[y];
      return { name: v?.name || st(y), route: v?.type ? $e(v.type, y) : "" };
    }
    const j = $(() => t.activities.map((i) => {
      const y = qr(i, t.selfEmail), v = w(i);
      return {
        id: i.activity_id,
        title: Br(i),
        icon: Or(i.activity_type),
        occurredAt: i.occurred_at || "",
        when: Dt(i.occurred_at) || "Date unavailable",
        facts: Hr(i),
        people: y.slice(0, Rt),
        hidden: Math.max(0, y.length - Rt),
        href: Yr(i, s.value),
        source: Gr(i),
        details: Jr(i),
        anchorName: v.name,
        anchorRoute: v.route
      };
    })), k = $(() => {
      const i = t.activities.length;
      if (!i) return "";
      const y = new Set(t.activities.map((f) => f.activity_type)), v = y.size === 1 ? it([...y][0]).toLowerCase() : "activity";
      return v === "activity" ? `${i} ${i === 1 ? "entry" : "entries"}` : `${i} ${v}${i === 1 ? "" : "s"}`;
    });
    async function V(i) {
      const y = ++h;
      u.value = "";
      const v = Wr(i);
      if (!v.length || !Ct) {
        s.value = {};
        return;
      }
      try {
        const f = {};
        for (const S of Ur(v, Rs)) {
          const { data: F } = await Ct.get(`/api/v1/meetings?limit=${S.length}&external_ids=${encodeURIComponent(S.join(","))}`);
          if (F?.success !== !0) throw new Error(typeof F?.error == "string" && F.error ? F.error : "The meetings behind these calls could not be read.");
          Object.assign(f, zr(F.items));
        }
        if (y !== h) return;
        s.value = f;
      } catch (f) {
        if (y !== h) return;
        s.value = {}, u.value = f instanceof Error && f.message ? f.message : "The meetings behind these calls could not be read.";
      }
    }
    ve(() => t.activities, (i) => {
      i.some(ut) ? V(i) : (h++, s.value = {}, u.value = "");
    }, { immediate: !0 });
    function g(i, y) {
      if (!(y.button !== 0 || y.metaKey || y.ctrlKey || y.shiftKey || y.altKey))
        try {
          te.navigate(i), y.preventDefault();
        } catch {
        }
    }
    return (i, y) => (n(), r("section", is, [
      a("header", us, [
        a("div", null, [
          y[1] || (y[1] = a("h2", null, "Activity", -1)),
          k.value ? (n(), r("p", cs, d(k.value), 1)) : L("", !0)
        ])
      ]),
      u.value ? (n(), r("p", ds, d(u.value) + " The history below is the CRM's own record, without the links that open each call. ", 1)) : L("", !0),
      j.value.length ? (n(), r("ol", vs, [
        (n(!0), r(D, null, W(j.value, (v) => (n(), r("li", {
          key: v.id
        }, [
          (n(), ae(Nt(v.href ? "a" : "div"), {
            class: X(["crm-timeline-row", { open: !!v.href }]),
            href: v.href || void 0,
            onClick: (f) => v.href && g(v.href, f)
          }, {
            default: Vt(() => [
              a("span", ms, [
                C(p(M), {
                  icon: v.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              a("span", bs, [
                a("span", fs, [
                  a("strong", null, d(v.title), 1),
                  a("time", {
                    datetime: v.occurredAt
                  }, d(v.when), 9, ys)
                ]),
                a("span", ps, [
                  (n(!0), r(D, null, W(v.facts, (f) => (n(), r("span", {
                    key: f.key,
                    class: "crm-fact"
                  }, [
                    f.icon ? (n(), ae(p(M), {
                      key: 0,
                      icon: f.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : L("", !0),
                    Y(d(f.label), 1)
                  ]))), 128)),
                  v.source ? (n(), r("span", hs, [
                    C(p(M), {
                      icon: "tabler:plug-connected",
                      "aria-hidden": "true"
                    }),
                    Y(d(v.source), 1)
                  ])) : L("", !0)
                ]),
                v.people.length ? (n(), r("span", gs, [
                  (n(!0), r(D, null, W(v.people, (f) => (n(), r("span", {
                    key: f.email,
                    title: f.email
                  }, d(f.name), 9, ks))), 128)),
                  v.hidden ? (n(), r("span", _s, "+" + d(v.hidden) + " more", 1)) : L("", !0)
                ])) : L("", !0)
              ]),
              v.href ? (n(), ae(p(M), {
                key: 0,
                icon: "tabler:arrow-up-right",
                class: "crm-timeline-go",
                "aria-hidden": "true"
              })) : L("", !0)
            ]),
            _: 2
          }, 1032, ["class", "href", "onClick"])),
          v.anchorName ? (n(), r("p", $s, [
            C(p(M), {
              icon: "tabler:corner-down-right",
              "aria-hidden": "true"
            }),
            v.anchorRoute ? (n(), r("button", {
              key: 0,
              type: "button",
              onClick: (f) => l("navigate", v.anchorRoute)
            }, d(v.anchorName), 9, ws)) : (n(), r("span", Cs, d(v.anchorName), 1))
          ])) : L("", !0),
          v.details.length ? (n(), r("details", js, [
            a("summary", null, [
              C(p(M), {
                icon: "tabler:chevron-right",
                class: "crm-more-caret",
                "aria-hidden": "true"
              }),
              y[2] || (y[2] = a("span", null, "Details", -1))
            ]),
            a("dl", null, [
              (n(!0), r(D, null, W(v.details, (f) => (n(), r("div", {
                key: f.label
              }, [
                a("dt", null, d(f.label), 1),
                a("dd", null, d(f.text), 1)
              ]))), 128))
            ])
          ])) : L("", !0)
        ]))), 128))
      ])) : (n(), r("p", Is, "Nothing has been logged against this record yet.")),
      e.hasMore ? (n(), r("button", {
        key: 3,
        class: "crm-button crm-timeline-more",
        type: "button",
        disabled: e.loadingMore,
        onClick: y[0] || (y[0] = (v) => l("more"))
      }, d(e.loadingMore ? "Loading…" : "Show earlier activity"), 9, Ss)) : L("", !0)
    ]));
  }
}), Ms = {
  key: 0,
  class: "crm-card crm-related-card"
}, Vs = { class: "crm-card-head" }, As = { class: "crm-related-kind" }, Ns = ["onClick"], Ts = { class: "crm-avatar" }, Ls = ["onClick"], Os = /* @__PURE__ */ ie({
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
    const t = e, l = o, s = Qt, u = T(/* @__PURE__ */ new Set()), h = $(() => Gt(Ht(t.record, t.fields), t.objects).map((i) => ({
      ...i,
      visible: u.value.has(i.type) ? i.rows : i.rows.slice(0, s),
      hidden: u.value.has(i.type) ? 0 : Math.max(0, i.rows.length - s)
    }))), w = $(() => h.value.reduce((i, y) => i + y.rows.length, 0));
    function j(i) {
      return t.objects.find((y) => y.type === i)?.label || se(i);
    }
    function k(i) {
      return t.names[i.id]?.name || j(i.type);
    }
    function V(i) {
      return Xr(i, t.attributes, t.objectType);
    }
    function g(i) {
      u.value = new Set(u.value).add(i);
      const y = h.value.find((v) => v.type === i);
      y && l("hydrate", y.rows.map((v) => v.id));
    }
    return (i, y) => w.value ? (n(), r("section", Ms, [
      a("header", Vs, [
        a("div", null, [
          y[0] || (y[0] = a("h2", null, "Related", -1)),
          a("p", null, d(w.value) + " connected record" + d(w.value === 1 ? "" : "s"), 1)
        ])
      ]),
      (n(!0), r(D, null, W(h.value, (v) => (n(), r("div", {
        key: v.type,
        class: "crm-related-group"
      }, [
        a("p", As, [
          Y(d(v.label), 1),
          a("span", null, d(v.rows.length), 1)
        ]),
        (n(!0), r(D, null, W(v.visible, (f) => (n(), r("button", {
          key: `${f.direction}:${f.attr}:${f.id}`,
          class: "crm-related",
          type: "button",
          onClick: (S) => l("navigate", p($e)(f.type, f.id))
        }, [
          a("span", Ts, d(p(Ae)(k(f))), 1),
          a("span", null, [
            a("strong", null, d(k(f)), 1),
            a("small", null, d(V(f)), 1)
          ]),
          C(p(M), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, Ns))), 128)),
        v.hidden ? (n(), r("button", {
          key: 0,
          class: "crm-related-more",
          type: "button",
          onClick: (f) => g(v.type)
        }, " Show " + d(v.hidden) + " more ", 9, Ls)) : L("", !0)
      ]))), 128))
    ])) : L("", !0);
  }
}), Es = {
  key: 0,
  class: "crm-state"
}, Fs = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Ds = {
  key: 2,
  class: "crm-state"
}, Bs = {
  key: 3,
  class: "crm-record"
}, Ps = { class: "crm-record-hero" }, qs = { class: "crm-avatar large" }, Ws = { class: "crm-record-title" }, Us = { class: "crm-eyebrow" }, zs = { class: "crm-hero-facts" }, Ks = {
  key: 0,
  class: "crm-hero-fact"
}, Ys = {
  key: 1,
  class: "crm-hero-fact"
}, Hs = {
  key: 2,
  class: "crm-hero-fact"
}, Gs = { class: "crm-record-actions" }, Qs = {
  key: 1,
  class: "crm-pill"
}, Js = { class: "crm-record-layout" }, Zs = { class: "crm-record-main" }, Xs = { class: "crm-card-head" }, eo = { class: "crm-record-side" }, xt = 50, to = /* @__PURE__ */ ie({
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
    const t = e, l = o, s = T(null), u = T([]), h = T(xt), w = T(!1), j = T([]), k = T({}), V = T(!0), g = T(!1), i = T(!1), y = T(""), v = $(() => Se(t.attributes, t.object.type)), f = $(() => s.value ? Me(s.value, v.value) : st(t.recordId)), S = $(() => s.value ? Na(v.value, s.value.values) : {}), F = $(() => Dt(Zr(u.value))), O = $(() => [rt(v.value)?.attr, S.value.status?.attr].filter((E) => !!E)), z = $(() => u.value.length >= h.value), K = $(() => {
      const E = s.value?.values || {}, I = v.value.find((q) => q.data_type === "email" && Ta(E[q.attr]));
      return I ? String(E[I.attr] ?? "") : "";
    }), ee = T(/* @__PURE__ */ new Set()), Z = $(() => j.value.filter((E) => ee.value.has(E.tag)));
    async function Q(E) {
      await Promise.all(E.map(async (I) => {
        await Mr(I.tag), customElements.get(I.tag) && ee.value.add(I.tag);
      }));
    }
    async function U(E, I) {
      const q = es(Ht(E, v.value), t.objects);
      for (const me of I) {
        const H = Yt(me, t.recordId);
        H && !q.includes(H) && q.push(H);
      }
      const de = {};
      q.length && We(await Ie(t.crmId, q), t.object.type, de, t.attributes), k.value = de;
    }
    async function J(E) {
      const I = E.filter((q) => !k.value[q]);
      if (I.length)
        try {
          const q = { ...k.value };
          We(await Ie(t.crmId, I), t.object.type, q, t.attributes), k.value = q;
        } catch (q) {
          te.toast({ severity: "error", summary: "Could not read connected record names", detail: re(q, "CRM query failed.") });
        }
    }
    async function R(E = {}) {
      E.background || (V.value = !0, y.value = "");
      try {
        const [I, q, de] = await Promise.all([
          La(t.crmId, t.recordId),
          Xe(t.crmId, t.recordId, h.value),
          Oa(t.crmId, t.object.type)
        ]);
        s.value = I, u.value = q, j.value = de, Q(de), await U(I, q), y.value = "";
      } catch (I) {
        E.background || (y.value = re(I, "Record could not load."));
      } finally {
        E.background || (V.value = !1);
      }
    }
    async function x() {
      if (w.value) return;
      w.value = !0;
      const E = h.value + xt;
      try {
        u.value = await Xe(t.crmId, t.recordId, E), h.value = E, await U(s.value, u.value);
      } catch (I) {
        te.toast({ severity: "error", summary: "Could not load earlier activity", detail: re(I, "CRM query failed.") });
      } finally {
        w.value = !1;
      }
    }
    async function _(E) {
      if (!s.value) return;
      const I = cl(t.recordId, t.object.type, v.value, s.value.values, E);
      if (!I.length) {
        i.value = !1;
        return;
      }
      g.value = !0;
      try {
        await qe(t.crmId, I), te.toast({ severity: "success", summary: "Record saved", detail: f.value }), i.value = !1, await R();
      } catch (q) {
        te.toast({ severity: "error", summary: "Could not save record", detail: re(q, "CRM write failed.") });
      } finally {
        g.value = !1;
      }
    }
    async function N() {
      if (await te.confirm({ header: `Delete ${pe(t.object).toLowerCase()}`, message: `Delete ${f.value}? This cannot be undone.`, icon: "tabler:trash", acceptLabel: "Delete", rejectLabel: "Cancel", acceptClass: "p-button-danger" }))
        try {
          await qe(t.crmId, [{ type: we.recordDeleted, body: { record_id: t.recordId, object_type: t.object.type } }]), te.toast({ severity: "success", summary: "Record deleted", detail: f.value }), l("back");
        } catch (I) {
          te.toast({ severity: "error", summary: "Could not delete record", detail: re(I, "CRM write failed.") });
        }
    }
    return ve(() => t.revision, () => {
      R({ background: !0 });
    }), Te(() => R()), (E, I) => V.value ? (n(), r("div", Es, [
      C(p(M), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      I[9] || (I[9] = Y(" Loading record…", -1))
    ])) : y.value ? (n(), r("div", Fs, [
      C(p(M), { icon: "tabler:alert-circle" }),
      a("div", null, [
        I[10] || (I[10] = a("strong", null, "Record could not load", -1)),
        a("span", null, d(y.value), 1)
      ]),
      a("button", {
        class: "crm-button",
        onClick: I[0] || (I[0] = (q) => R())
      }, "Try again")
    ])) : s.value ? (n(), r("article", Bs, [
      a("header", Ps, [
        a("button", {
          class: "crm-icon-button",
          "aria-label": "Back",
          onClick: I[2] || (I[2] = (q) => l("back"))
        }, [
          C(p(M), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        a("span", qs, d(p(Ae)(f.value)), 1),
        a("div", Ws, [
          a("span", Us, d(p(pe)(e.object)), 1),
          a("h1", null, d(f.value), 1),
          a("div", zs, [
            S.value.relation ? (n(), r("span", Ks, [
              a("small", null, d(S.value.relation.label || S.value.relation.attr), 1),
              C(Ne, {
                value: s.value.values[S.value.relation.attr],
                attribute: S.value.relation,
                names: k.value,
                onNavigate: I[3] || (I[3] = (q) => l("navigate", q))
              }, null, 8, ["value", "attribute", "names"])
            ])) : L("", !0),
            S.value.status ? (n(), r("span", Ys, [
              a("small", null, d(S.value.status.label || S.value.status.attr), 1),
              C(Ne, {
                value: s.value.values[S.value.status.attr],
                attribute: S.value.status,
                names: k.value
              }, null, 8, ["value", "attribute", "names"])
            ])) : L("", !0),
            F.value ? (n(), r("span", Hs, [
              I[12] || (I[12] = a("small", null, "Last touch", -1)),
              a("span", null, d(F.value), 1)
            ])) : L("", !0)
          ])
        ]),
        a("div", Gs, [
          e.canWrite ? (n(), r(D, { key: 0 }, [
            a("button", {
              class: "crm-button danger-text",
              onClick: N
            }, [
              C(p(M), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              I[13] || (I[13] = Y("Delete", -1))
            ]),
            a("button", {
              class: "crm-button primary",
              onClick: I[4] || (I[4] = (q) => i.value = !0)
            }, [
              C(p(M), {
                icon: "tabler:edit",
                "aria-hidden": "true"
              }),
              I[14] || (I[14] = Y("Edit", -1))
            ])
          ], 64)) : (n(), r("span", Qs, [
            C(p(M), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            I[15] || (I[15] = Y("Read-only", -1))
          ]))
        ])
      ]),
      a("div", Js, [
        a("div", Zs, [
          C(os, {
            record: s.value,
            fields: v.value,
            names: k.value,
            stated: O.value,
            onNavigate: I[5] || (I[5] = (q) => l("navigate", q))
          }, null, 8, ["record", "fields", "names", "stated"]),
          C(Os, {
            record: s.value,
            fields: v.value,
            attributes: e.attributes,
            objects: e.objects,
            names: k.value,
            "object-type": e.object.type,
            onNavigate: I[6] || (I[6] = (q) => l("navigate", q)),
            onHydrate: J
          }, null, 8, ["record", "fields", "attributes", "objects", "names", "object-type"]),
          (n(!0), r(D, null, W(Z.value, (q) => (n(), r("section", {
            key: q.tag,
            class: "crm-card crm-panel-card"
          }, [
            a("header", Xs, [
              a("div", null, [
                a("h2", null, d(q.title), 1)
              ])
            ]),
            (n(), ae(Nt(q.tag), {
              class: "crm-panel-body",
              "record-id": e.recordId,
              "crm-id": e.crmId,
              "object-type": e.object.type
            }, null, 8, ["record-id", "crm-id", "object-type"]))
          ]))), 128))
        ]),
        a("div", eo, [
          C(xs, {
            activities: u.value,
            "self-email": K.value,
            "record-id": e.recordId,
            names: k.value,
            "has-more": z.value,
            "loading-more": w.value,
            onMore: x,
            onNavigate: I[7] || (I[7] = (q) => l("navigate", q))
          }, null, 8, ["activities", "self-email", "record-id", "names", "has-more", "loading-more"])
        ])
      ]),
      i.value ? (n(), ae(zt, {
        key: 0,
        "crm-id": e.crmId,
        title: `Edit ${f.value}`,
        attributes: v.value,
        schema: e.attributes,
        record: s.value,
        saving: g.value,
        onClose: I[8] || (I[8] = (q) => i.value = !1),
        onSave: _
      }, null, 8, ["crm-id", "title", "attributes", "schema", "record", "saving"])) : L("", !0)
    ])) : (n(), r("div", Ds, [
      C(p(M), { icon: "tabler:file-off" }),
      I[11] || (I[11] = a("div", null, [
        a("strong", null, "Record not found"),
        a("span", null, "It may have been removed.")
      ], -1)),
      a("button", {
        class: "crm-button",
        onClick: I[1] || (I[1] = (q) => l("back"))
      }, "Back to " + d(e.object.label), 1)
    ]));
  }
}), ao = { class: "crm-page crm-review" }, lo = { class: "crm-review-bar" }, no = { class: "crm-chip" }, ro = {
  key: 0,
  class: "crm-state"
}, so = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, oo = {
  key: 2,
  class: "crm-empty"
}, io = { class: "crm-empty-icon" }, uo = {
  key: 3,
  class: "crm-review-wrap"
}, co = {
  key: 0,
  class: "crm-review-group"
}, vo = { class: "crm-card-head" }, mo = { class: "crm-merge-grid" }, bo = { class: "crm-merge-who" }, fo = { class: "crm-avatar small" }, yo = { class: "crm-flag" }, po = { class: "crm-merge-id" }, ho = { class: "crm-merge-vals" }, go = {
  key: 0,
  class: "crm-muted"
}, ko = { class: "crm-conf-line" }, _o = ["disabled"], $o = { class: "crm-review-foot" }, wo = 50, Co = /* @__PURE__ */ ie({
  __name: "ReviewQueue",
  props: {
    crmId: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean }
  },
  setup(e) {
    const o = e, t = T([]), l = T({}), s = T(!0), u = T(""), h = $(() => Object.fromEntries(o.objects.map((F) => [F.type, F.label]))), w = $(() => {
      const F = t.value.length;
      return `${F} merge suggestion${F === 1 ? "" : "s"}`;
    }), j = $(() => !t.value.length);
    function k(F) {
      const O = l.value[F];
      return O ? Me(O, Se(o.attributes, O.object_type)) : st(F);
    }
    function V(F) {
      const O = l.value[F];
      if (!O) return [];
      const z = Se(o.attributes, O.object_type), K = rt(z)?.attr, ee = z.filter((Q) => Q.attr !== K && Ea(Q) === "main" && Ft(Q).list !== !1), Z = [];
      for (const Q of ee) {
        const U = O.values[Q.attr];
        if (U == null || U === "") continue;
        const J = Q.data_type === "relation" ? lt(U, void 0, Ve(Q)).map((R) => R.label).join(", ") : nt(U, Q);
        if (J && J !== "—" && Z.push({ attr: Q.attr, label: Q.label, value: J }), Z.length === 4) break;
      }
      return Z;
    }
    function g(F) {
      return Ka(F.confidence ?? 0);
    }
    function i(F) {
      return Ya(F.confidence ?? 0);
    }
    function y(F) {
      return `${i(F)} confidence`;
    }
    function v(F) {
      return Ha(F.reason || "");
    }
    async function f() {
      s.value = !0, u.value = "";
      try {
        const F = await Lt(o.crmId, { limit: wo });
        t.value = F.rows;
        const O = /* @__PURE__ */ new Set();
        for (const K of F.rows)
          O.add(K.left_id), O.add(K.right_id);
        const z = {};
        if (O.size) for (const K of await Ie(o.crmId, [...O])) z[K.record_id] = K;
        l.value = z;
      } catch (F) {
        u.value = re(F, "Review queue could not load.");
      } finally {
        s.value = !1;
      }
    }
    function S() {
      te.navigate("/inbox");
    }
    return ve(() => o.crmId, f), Te(f), (F, O) => (n(), r("section", ao, [
      a("header", lo, [
        O[1] || (O[1] = a("div", null, [
          a("span", { class: "crm-eyebrow" }, "Queues"),
          a("h1", null, "Needs review")
        ], -1)),
        a("span", no, d(w.value), 1),
        O[2] || (O[2] = a("span", { class: "crm-grow" }, null, -1)),
        a("button", {
          class: "crm-button",
          onClick: S
        }, [
          C(p(M), { icon: "tabler:inbox" }),
          O[0] || (O[0] = Y("Open review inbox", -1))
        ])
      ]),
      s.value ? (n(), r("div", ro, [
        C(p(M), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        O[3] || (O[3] = Y(" Loading review queue…", -1))
      ])) : u.value ? (n(), r("div", so, [
        C(p(M), { icon: "tabler:alert-circle" }),
        a("div", null, [
          O[4] || (O[4] = a("strong", null, "Review queue could not load", -1)),
          a("span", null, d(u.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: f
        }, "Try again")
      ])) : j.value ? (n(), r("div", oo, [
        a("span", io, [
          C(p(M), { icon: "tabler:checks" })
        ]),
        O[5] || (O[5] = a("h2", null, "Nothing to review", -1)),
        O[6] || (O[6] = a("p", null, "Possible duplicate records appear here when identity resolution finds a match.", -1))
      ])) : (n(), r("div", uo, [
        t.value.length ? (n(), r("section", co, [
          O[10] || (O[10] = a("h2", { class: "crm-review-h" }, "Merge suggestions", -1)),
          (n(!0), r(D, null, W(t.value, (z) => (n(), r("article", {
            key: `${z.left_id}:${z.right_id}`,
            class: "crm-card crm-merge"
          }, [
            a("header", vo, [
              a("div", null, [
                O[7] || (O[7] = a("h2", null, "Possible duplicate", -1)),
                a("p", null, d(h.value[z.object_type] || z.object_type), 1)
              ]),
              a("span", {
                class: X(["crm-pill", `tone-${i(z)}`])
              }, d(g(z)) + "% · " + d(v(z)), 3)
            ]),
            a("div", mo, [
              (n(!0), r(D, null, W([{ id: z.left_id, tag: "Record A" }, { id: z.right_id, tag: "Record B" }], (K) => (n(), r("div", {
                key: K.id,
                class: "crm-merge-col"
              }, [
                a("div", bo, [
                  a("span", fo, d(p(Ae)(k(K.id))), 1),
                  a("strong", null, d(k(K.id)), 1),
                  a("span", yo, d(K.tag), 1)
                ]),
                a("code", po, d(K.id), 1),
                a("dl", ho, [
                  (n(!0), r(D, null, W(V(K.id), (ee) => (n(), r("div", {
                    key: ee.attr
                  }, [
                    a("dt", null, d(ee.label), 1),
                    a("dd", null, d(ee.value), 1)
                  ]))), 128)),
                  V(K.id).length ? L("", !0) : (n(), r("p", go, "No hydrated field values."))
                ])
              ]))), 128))
            ]),
            a("div", ko, [
              a("span", {
                class: X(["crm-meter", `tone-${i(z)}`])
              }, [
                a("i", {
                  style: pa({ width: g(z) + "%" })
                }, null, 4)
              ], 2),
              a("span", null, d(y(z)), 1),
              O[9] || (O[9] = a("span", { class: "crm-grow" }, null, -1)),
              a("button", {
                class: "crm-button primary",
                disabled: !e.canWrite,
                onClick: S
              }, [
                C(p(M), { icon: "tabler:external-link" }),
                O[8] || (O[8] = Y("Resolve in inbox", -1))
              ], 8, _o)
            ])
          ]))), 128))
        ])) : L("", !0),
        a("p", $o, [
          C(p(M), { icon: "tabler:info-circle" }),
          O[11] || (O[11] = Y(" Decisions are recorded through the review inbox so the durable Block resumes correctly.", -1))
        ])
      ]))
    ]));
  }
}), jo = ["data-route", "data-record-id"], Io = {
  key: 0,
  class: "crm-state full"
}, So = {
  key: 1,
  class: "crm-chooser full",
  "aria-label": "Create your CRM workspace"
}, Ro = { class: "crm-chooser-card" }, xo = { class: "crm-chooser-mark" }, Mo = { key: 1 }, Vo = {
  key: 2,
  class: "crm-chooser full",
  role: "dialog",
  "aria-label": "Choose a CRM workspace"
}, Ao = { class: "crm-chooser-card" }, No = { class: "crm-chooser-mark" }, To = { class: "crm-chooser-list" }, Lo = ["onClick"], Oo = { class: "crm-object-icon" }, Eo = {
  key: 3,
  class: "crm-state full error",
  role: "alert"
}, Fo = { class: "crm-content" }, Do = {
  key: 2,
  class: "crm-state full",
  "data-test": "unresolved-record"
}, Bo = {
  key: 5,
  class: "crm-state full",
  "data-test": "unknown-object"
}, Po = {
  key: 6,
  class: "crm-state full"
}, qo = 300, Wo = 2e3, Uo = 3e4, zo = /* @__PURE__ */ ie({
  __name: "CrmSurface",
  setup(e) {
    const o = va(), t = ma(), l = T(null), s = T(!0), u = T(""), h = T(!1), w = T(!1), j = T(!0), k = T(null), V = T(""), g = T(0);
    let i, y = null, v, f = 0, S = Date.now();
    function F(P) {
      return P ? JSON.stringify([P.crm_id, P.workspace_label, P.can_write, P.objects, P.attributes, P.pipelines, P.views]) : "";
    }
    async function O() {
      const P = f;
      try {
        const A = await $t(de.value);
        if (P !== f) return;
        if (wt(A)) {
          h.value = !0, w.value = A.can_create, l.value = null, i?.();
          return;
        }
        if (F(A) === F(l.value)) return;
        l.value = A, j.value = A.can_write;
      } catch {
      }
    }
    async function z() {
      const P = f, A = l.value?.crm_id;
      if (!A) return;
      try {
        await Ba(A);
      } catch {
        return;
      }
      if (P !== f) return;
      g.value++;
      const le = Date.now();
      le - S < Uo || (S = le, O());
    }
    const K = Qa(() => {
      z();
    }, { quietMs: qo, maxWaitMs: Wo }), ee = /* @__PURE__ */ new Set(["review", "model"]), Z = T(null);
    ve(() => o.value?.route, (P) => {
      const A = String(P ?? "").replace(/^\/+|\/+$/g, "");
      y && A !== y || (Z.value = A, y = null);
    });
    const Q = $(() => {
      const P = String(Z.value ?? o.value?.route ?? "").replace(/^\/+|\/+$/g, "");
      return P === o.value?.entryId ? "" : P;
    }), U = $(() => Q.value.split("/").filter(Boolean)), J = $(() => ee.has(U.value[0]) ? U.value[0] : "records"), R = $(() => J.value === "records" ? U.value[0] ?? "" : ""), x = $(() => {
      const P = l.value?.objects || [];
      return J.value !== "records" || R.value === "" ? P[0] : P.find((A) => A.type === R.value);
    }), _ = $(() => R.value !== "" && (l.value?.objects || []).length > 0 && !x.value ? R.value : ""), N = $(() => x.value !== void 0 && x.value.type === R.value ? Fa(U.value) : { kind: "none" }), E = $(() => N.value.kind === "record" ? N.value.recordId : void 0), I = $(() => N.value.kind === "unresolvable" ? N.value.segment : ""), q = $(() => String(o.value?.entryId || "").trim() || String(o.value?.componentId || "").trim()), de = $(() => V.value || q.value), me = $(() => l.value?.workspace_label || "");
    function H(P) {
      const A = P.replace(/^\//, "");
      y = A, o.value?.entryId || t("navigate", { route: A }), Z.value = A, v && clearTimeout(v), v = setTimeout(() => {
        y = null;
      }, 1e3);
    }
    async function fe() {
      const P = ++f;
      s.value = !0, u.value = "", k.value = null, h.value = !1;
      try {
        const A = await $t(de.value);
        if (P !== f) return;
        if (wt(A)) {
          h.value = !0, w.value = A.can_create, l.value = null, i?.();
          return;
        }
        l.value = A, j.value = A.can_write, i?.(), i = qa(`kickside.thread.${A.crm_id}`, () => K.signal());
      } catch (A) {
        if (P !== f) return;
        A instanceof Da ? (k.value = A.candidates, l.value = null) : u.value = re(A, "CRM could not be opened.");
      } finally {
        P === f && (s.value = !1);
      }
    }
    function Ce() {
      V.value = "", fe();
    }
    function Oe(P) {
      V.value = P.id, fe();
    }
    function Ke(P) {
      P.crm_id !== l.value?.crm_id && (V.value = P.crm_id, fe());
    }
    return Te(fe), At(() => {
      f++, i?.(), K.cancel(), v && clearTimeout(v);
    }), (P, A) => (n(), r("main", {
      class: "crm-app",
      "data-route": Q.value,
      "data-record-id": E.value || ""
    }, [
      s.value ? (n(), r("div", Io, [
        C(p(M), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        A[4] || (A[4] = Y(" Opening CRM…", -1))
      ])) : h.value ? (n(), r("section", So, [
        a("div", Ro, [
          a("span", xo, [
            C(p(M), {
              icon: "tabler:address-book",
              "aria-hidden": "true"
            })
          ]),
          a("h1", null, d(w.value ? "Create your CRM" : "No CRM workspace is available"), 1),
          w.value ? (n(), r(D, { key: 0 }, [
            A[5] || (A[5] = a("p", null, "Start with one workspace. Its objects, fields, and pipelines stay configuration-driven.", -1)),
            C(Ga, {
              mode: "initial",
              onCreated: Oe
            })
          ], 64)) : (n(), r("p", Mo, "An administrator can create a CRM workspace and share it with you."))
        ])
      ])) : k.value ? (n(), r("section", Vo, [
        a("div", Ao, [
          a("span", No, [
            C(p(M), {
              icon: "tabler:versions",
              "aria-hidden": "true"
            })
          ]),
          A[6] || (A[6] = a("h1", null, "Choose a workspace", -1)),
          A[7] || (A[7] = a("p", null, "You can reach more than one CRM. Pick which one to open.", -1)),
          a("div", To, [
            (n(!0), r(D, null, W(k.value, (le) => (n(), r("button", {
              key: le.crm_id,
              onClick: (Re) => Ke(le)
            }, [
              a("span", Oo, [
                C(p(M), {
                  icon: "tabler:address-book",
                  "aria-hidden": "true"
                })
              ]),
              a("span", null, [
                a("strong", null, d(le.label), 1),
                a("small", null, d(le.component_id), 1)
              ]),
              C(p(M), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ], 8, Lo))), 128))
          ])
        ])
      ])) : u.value || !l.value ? (n(), r("div", Eo, [
        C(p(M), { icon: "tabler:alert-circle" }),
        a("div", null, [
          A[8] || (A[8] = a("strong", null, "CRM could not open", -1)),
          a("span", null, d(u.value || "No CRM data was returned."), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: fe
        }, "Try again")
      ])) : (n(), r(D, { key: 4 }, [
        C(ol, {
          "crm-id": l.value.crm_id,
          objects: l.value.objects,
          "active-object": x.value?.type,
          "active-surface": J.value,
          "workspace-label": me.value,
          "can-write": j.value,
          revision: g.value,
          onNavigate: H
        }, null, 8, ["crm-id", "objects", "active-object", "active-surface", "workspace-label", "can-write", "revision"]),
        a("section", Fo, [
          J.value === "review" ? (n(), ae(Co, {
            key: 0,
            "crm-id": l.value.crm_id,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": j.value
          }, null, 8, ["crm-id", "objects", "attributes", "can-write"])) : J.value === "model" ? (n(), ae(za, {
            key: 1,
            "crm-id": l.value.crm_id,
            initial: l.value,
            "can-write": j.value,
            "can-delete": l.value.can_delete === !0,
            onChanged: A[0] || (A[0] = (le) => l.value = le),
            onDeleted: Ce
          }, null, 8, ["crm-id", "initial", "can-write", "can-delete"])) : x.value && I.value ? (n(), r("div", Do, [
            C(p(M), { icon: "tabler:file-off" }),
            a("div", null, [
              A[9] || (A[9] = a("strong", null, "Record not found", -1)),
              a("span", null, "This address does not name a record in " + d(x.value.label) + ".", 1)
            ]),
            a("button", {
              class: "crm-button",
              onClick: A[1] || (A[1] = (le) => H(x.value.type))
            }, "Back to " + d(x.value.label), 1)
          ])) : x.value && E.value ? (n(), ae(to, {
            key: E.value,
            "crm-id": l.value.crm_id,
            "record-id": E.value,
            object: x.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": j.value,
            revision: g.value,
            onBack: A[2] || (A[2] = (le) => H(x.value.type)),
            onNavigate: H
          }, null, 8, ["crm-id", "record-id", "object", "objects", "attributes", "can-write", "revision"])) : x.value ? (n(), ae(Rr, {
            key: x.value.type,
            "crm-id": l.value.crm_id,
            object: x.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            pipelines: l.value.pipelines,
            views: l.value.views,
            "can-write": j.value,
            revision: g.value,
            onNavigate: H
          }, null, 8, ["crm-id", "object", "objects", "attributes", "pipelines", "views", "can-write", "revision"])) : _.value ? (n(), r("div", Bo, [
            C(p(M), { icon: "tabler:category-off" }),
            a("div", null, [
              A[10] || (A[10] = a("strong", null, "Not found", -1)),
              a("span", null, "This CRM has nothing called “" + d(_.value) + "”.", 1)
            ]),
            l.value.objects[0] ? (n(), r("button", {
              key: 0,
              class: "crm-button",
              onClick: A[3] || (A[3] = (le) => H(l.value.objects[0].type))
            }, "Back to " + d(l.value.objects[0].label), 1)) : L("", !0)
          ])) : (n(), r("div", Po, [
            C(p(M), { icon: "tabler:category-off" }),
            A[11] || (A[11] = a("div", null, [
              a("strong", null, "No CRM objects"),
              a("span", null, "Define objects in System settings under CRM to begin.")
            ], -1))
          ]))
        ])
      ], 64))
    ], 8, jo));
  }
}), ti = {
  rootComponent: zo,
  plugins: [ba]
};
export {
  ti as mountConfig
};
//# sourceMappingURL=surface-mount-DoRYydMv.js.map

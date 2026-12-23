import { u as pa, a as ha, P as ga } from "./wc-runtime-Be-ICKk2.js";
import { defineComponent as ie, openBlock as n, createElementBlock as o, createElementVNode as a, createVNode as S, unref as p, toDisplayString as d, renderSlot as ka, createTextVNode as K, createCommentVNode as A, createBlock as te, createSlots as _a, withCtx as lt, normalizeClass as ee, ref as T, computed as j, watch as me, onMounted as De, Fragment as D, renderList as q, withDirectives as Ue, vModelSelect as $a, withKeys as Xe, withModifiers as He, vModelText as et, useId as Et, reactive as wa, onBeforeUnmount as Ot, resolveDynamicComponent as Dt, normalizeStyle as Ca } from "vue";
import { host as ae, loadByTagName as ja, api as wt, on as Ct } from "@wippy-fe/proxy";
import { c as Bt, m as Ft, r as rt, h as se, a as Sa, d as Ne, o as Ve, f as Le, g as ot, i as st, j as Pt, s as qt, k as Ia, l as Wt, n as Ra, t as it, p as xa, q as Ma, u as Va, v as pe, w as $e, x as Ee, y as jt, z as Aa, A as St, B as tt, e as oe, C as It, D as Me, E as Ta, F as ze, G as Na, H as La, I as Ke, J as Ea, K as Oa, L as Rt, M as Da, N as Ba, O as Fa, P as Ut, Q as ct, R as Pa, S as qa, T as Wa, U as Ua, V as za, W as Ka, b as xt, X as Mt, Y as Ya, Z as Ha } from "./crm-model-BzTJ-kfP.js";
import { Icon as x } from "@iconify/vue";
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
    const h = String(i.component_id || ""), k = String(l.topic || i.topic || "");
    if (s === void 0) {
      if (!h && (!k.startsWith("component.") || k === "component.")) continue;
    } else if (h && h !== s || !h && k !== `component.${s}`) continue;
    const N = h || s || k.slice(10);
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
const on = { class: "kx-empty" }, sn = { class: "kx-empty-ico" }, cn = { class: "kx-empty-title" }, un = {
  key: 0,
  class: "kx-empty-sub"
}, dn = /* @__PURE__ */ ie({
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
    return (s, t) => (n(), o("div", on, [
      a("div", sn, [
        S(p(x), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      a("div", cn, d(e.title), 1),
      e.hint || s.$slots.hint ? (n(), o("p", un, [
        ka(s.$slots, "hint", {}, () => [
          K(d(e.hint), 1)
        ])
      ])) : A("", !0),
      e.cta ? (n(), te(p(Ga), {
        key: 1,
        label: e.cta,
        onClick: t[0] || (t[0] = (l) => s.$emit("cta"))
      }, _a({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: lt(({ class: l }) => [
            S(p(x), {
              icon: e.ctaIcon,
              class: ee(l),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : A("", !0)
    ]));
  }
});
function vn(e, s) {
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
const mn = { class: "crm-rail" }, bn = { class: "crm-brand" }, fn = { class: "crm-brand-mark" }, yn = { class: "crm-rail-scope" }, pn = {
  class: "crm-rail-nav",
  "aria-label": "CRM objects"
}, hn = ["onClick"], gn = {
  key: 0,
  class: "crm-rail-count"
}, kn = {
  class: "crm-rail-nav",
  "aria-label": "CRM queues"
}, _n = {
  key: 0,
  class: "crm-rail-badge"
}, $n = {
  class: "crm-rail-nav",
  "aria-label": "CRM data model"
}, wn = /* @__PURE__ */ ie({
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
    const t = e, l = s, r = T({}), i = T(0), h = j(() => t.activeSurface || "records");
    function k(g) {
      return g >= 1e3 ? `${(g / 1e3).toFixed(g >= 1e4 ? 0 : 1)}k` : String(g);
    }
    async function N() {
      const g = await Promise.all(t.objects.map(async (y) => {
        try {
          return [y.type, await Bt(t.crmId, y.type)];
        } catch {
          return null;
        }
      })), c = {};
      for (const y of g) y && (c[y[0]] = y[1]);
      r.value = c;
    }
    async function $() {
      try {
        i.value = (await Ft(t.crmId, { limit: 1 })).total;
      } catch {
        i.value = 0;
      }
    }
    function _() {
      N(), $();
    }
    return me(() => [t.crmId, t.objects, t.revision], _), De(_), (g, c) => (n(), o("aside", mn, [
      a("div", bn, [
        a("span", fn, [
          S(p(x), {
            icon: "tabler:address-book",
            "aria-hidden": "true"
          })
        ]),
        c[3] || (c[3] = a("div", { class: "crm-brand-text" }, [
          a("strong", null, "CRM"),
          a("small", null, "Workbench")
        ], -1))
      ]),
      a("div", yn, [
        a("span", null, [
          c[4] || (c[4] = K("Workspace ", -1)),
          a("strong", null, d(e.workspaceLabel || "CRM"), 1)
        ])
      ]),
      c[8] || (c[8] = a("div", { class: "crm-rail-label" }, "Objects", -1)),
      a("nav", pn, [
        (n(!0), o(D, null, q(e.objects, (y) => (n(), o("button", {
          key: y.type,
          class: ee({ active: h.value === "records" && e.activeObject === y.type }),
          onClick: (m) => l("navigate", y.type)
        }, [
          S(p(x), {
            icon: y.icon || "tabler:category",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          a("span", null, d(y.label || y.type), 1),
          r.value[y.type] !== void 0 ? (n(), o("b", gn, d(k(r.value[y.type])), 1)) : A("", !0)
        ], 10, hn))), 128)),
        e.canWrite ? (n(), o("button", {
          key: 0,
          class: "crm-rail-add",
          onClick: c[0] || (c[0] = (y) => l("navigate", "model"))
        }, [
          S(p(x), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          c[5] || (c[5] = a("span", null, "New object", -1))
        ])) : A("", !0)
      ]),
      c[9] || (c[9] = a("div", { class: "crm-rail-label" }, "Queues", -1)),
      a("nav", kn, [
        a("button", {
          class: ee({ active: h.value === "review" }),
          onClick: c[1] || (c[1] = (y) => l("navigate", "review"))
        }, [
          S(p(x), {
            icon: "tabler:git-merge",
            "aria-hidden": "true"
          }),
          c[6] || (c[6] = a("span", null, "Needs review", -1)),
          i.value ? (n(), o("b", _n, d(i.value), 1)) : A("", !0)
        ], 2)
      ]),
      c[10] || (c[10] = a("div", { class: "crm-rail-label" }, "Model", -1)),
      a("nav", $n, [
        a("button", {
          class: ee({ active: h.value === "model" }),
          onClick: c[2] || (c[2] = (y) => l("navigate", "model"))
        }, [
          S(p(x), {
            icon: "tabler:table-options",
            "aria-hidden": "true"
          }),
          c[7] || (c[7] = a("span", null, "Objects & fields", -1))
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
function Cn(e) {
  return { kind: e.kind, type: e.type, id: e.id };
}
function at(e, s, t, l, r) {
  return {
    type: e,
    body: {
      record_id: s,
      object_type: t,
      attr: l.attr,
      reference: Cn(r),
      ...l.config?.relation ? { relation: l.config.relation } : {}
    }
  };
}
function nt(e, s) {
  const t = /* @__PURE__ */ new Map(), l = new Set(e.filter((i) => i.data_type === "relation").map((i) => i.attr)), r = {};
  for (const [i, h] of Object.entries(s))
    l.has(i) ? t.set(i, rt(h)) : r[i] = h;
  for (const i of l) t.has(i) || t.set(i, []);
  return { scalars: r, relations: t };
}
function jn(e, s, t, l) {
  const r = nt(t, l), i = [{ type: we.recordCreated, body: { record_id: e, object_type: s, values: r.scalars } }];
  for (const h of t)
    if (h.data_type === "relation")
      for (const k of r.relations.get(h.attr) || [])
        i.push(at(we.relationLinked, e, s, h, k));
  return i;
}
function Sn(e, s, t, l, r) {
  const i = nt(t, l), h = nt(t, r), k = {}, N = [], $ = /* @__PURE__ */ new Set([...Object.keys(i.scalars), ...Object.keys(h.scalars)]);
  for (const g of $)
    JSON.stringify(i.scalars[g]) !== JSON.stringify(h.scalars[g]) && (h.scalars[g] === void 0 ? N.push(g) : k[g] = h.scalars[g]);
  const _ = [];
  (Object.keys(k).length || N.length) && _.push({
    type: we.recordUpdated,
    body: { record_id: e, object_type: s, ...Object.keys(k).length ? { set: k } : {}, ...N.length ? { unset: N } : {} }
  });
  for (const g of t) {
    if (g.data_type !== "relation") continue;
    const c = i.relations.get(g.attr) || [], y = h.relations.get(g.attr) || [], m = new Set(c.map(qe)), f = new Set(y.map(qe));
    for (const M of c)
      f.has(qe(M)) || _.push(at(we.relationUnlinked, e, s, g, M));
    for (const M of y)
      m.has(qe(M)) || _.push(at(we.relationLinked, e, s, g, M));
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
function In(e) {
  return !0;
}
function zt(e) {
  return e.filter(In);
}
const _e = ["is_set", "is_empty"];
function Kt(e) {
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
function Rn(e) {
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
  const s = Rn(e.data_type);
  return { id: Yt(), attr: e.attr, op: s, value: ut(e.data_type, s) };
}
function xn(e, s, t) {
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
function be(e, s) {
  if (e == null) return "";
  if (s === "number" || s === "currency") {
    const t = typeof e == "number" ? e : Number(String(e));
    return Number.isFinite(t) ? t : "";
  }
  return s === "boolean" ? typeof e == "boolean" ? e : String(e) === "true" : e;
}
function Mn(e) {
  return e === null || ["string", "number", "boolean"].includes(typeof e);
}
function Vn(e, s) {
  const t = [];
  for (const l of e) {
    if (!Ht(l)) continue;
    const r = Ye(s, l.attr)?.data_type || "text", i = he[l.op].arity;
    if (i === "none") {
      t.push({ attr: l.attr, op: l.op, value: null });
      continue;
    }
    if (i === "two") {
      t.push({ attr: l.attr, op: l.op, value: [be(l.value, r), be(l.value2, r)] });
      continue;
    }
    if (i === "list") {
      const h = Array.isArray(l.value) ? l.value : [l.value];
      t.push({ attr: l.attr, op: l.op, value: h.map((k) => be(k, r)) });
      continue;
    }
    t.push({ attr: l.attr, op: l.op, value: be(l.value, r) });
  }
  return t;
}
function An(e, s) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const l of e) {
    if (!l || typeof l.attr != "string" || typeof l.op != "string") throw new Error("Invalid saved-view filter");
    const r = l.op;
    if (!he[r]) throw new Error("Unknown saved-view filter operator: " + l.op);
    const i = Ye(s, l.attr)?.data_type || "text", h = he[r].arity, k = { id: Yt(), attr: l.attr, op: r, value: ut(i, r) };
    if (h === "two" && Array.isArray(l.value))
      k.value = be(l.value[0], i), k.value2 = be(l.value[1], i);
    else if (h === "list") {
      if (!Array.isArray(l.value)) throw new Error("Saved-view list filter requires an array");
      const N = l.value;
      k.value = N.map(($) => be($, i)).filter(Mn);
    } else h === "one" && (k.value = be(l.value, i));
    t.push(k);
  }
  return t;
}
function Tn(e, s) {
  const t = e.toLowerCase();
  return zt(s).find(
    (l) => l.attr.toLowerCase() === t || (l.label || "").toLowerCase() === t || se(l.attr).toLowerCase() === t
  );
}
function Nn(e, s) {
  const t = [], l = [];
  for (const r of String(e || "").split(/\s+/)) {
    if (!r) continue;
    const i = /^([A-Za-z][\w]*):(.+)$/.exec(r), h = i ? Tn(i[1], s) : void 0;
    i && h ? t.push({ attr: h.attr, op: "eq", value: be(i[2], h.data_type) }) : l.push(r);
  }
  return { filters: t, text: l.join(" ") };
}
function We(e, s) {
  return e == null || e === "" ? "" : typeof e == "boolean" ? e ? "Yes" : "No" : s?.data_type === "relation" ? Sa(String(e)) : String(e);
}
function Ln(e, s) {
  const t = he[e.op], l = s?.label || se(e.attr);
  return t ? t.arity === "none" ? { field: l, op: t.label, value: "" } : t.arity === "two" ? { field: l, op: t.label, value: `${We(e.value, s)} – ${We(e.value2, s)}` } : t.arity === "list" ? { field: l, op: t.label, value: (Array.isArray(e.value) ? e.value : []).map((r) => We(r, s)).join(", ") } : { field: l, op: t.label, value: We(e.value, s) } : { field: l, op: e.op, value: "" };
}
const En = { class: "crm-reference-input" }, On = {
  key: 0,
  class: "crm-reference-values",
  "aria-label": "Selected references"
}, Dn = ["aria-label", "onClick"], Bn = {
  key: 2,
  class: "crm-reference-compose"
}, Fn = ["disabled"], Pn = ["value"], qn = ["disabled", "placeholder", "aria-label", "onKeyup"], Wn = ["disabled"], Gt = /* @__PURE__ */ ie({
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
    const t = e, l = s, r = j(() => rt(t.modelValue)), i = T(""), h = T(""), k = j(() => t.target.kind === "principal" ? t.target.kinds || [] : []), N = j(() => t.target.kind === "component" ? String(t.target.class || "") : ""), $ = j(() => N.value || h.value || k.value[0] || "");
    function _(m) {
      if (t.cardinality === "many") {
        const f = r.value.filter((M) => !(M.kind === m.kind && M.type === m.type && M.id === m.id));
        l("update:modelValue", [...f, m]);
      } else l("update:modelValue", m);
    }
    function g(m) {
      if (!m) {
        t.cardinality === "one" && l("update:modelValue", void 0);
        return;
      }
      const f = String(t.target.object_type || m.object_type);
      _({ kind: "record", type: f, id: m.record_id, label: Ne(m, Ve(t.attributes || [], f)) });
    }
    function c() {
      const m = i.value.trim(), f = $.value.trim();
      !m || !f || t.target.kind === "record" || (_({ kind: t.target.kind, type: f, id: m }), i.value = "");
    }
    function y(m) {
      const f = r.value.filter((M, E) => E !== m);
      l("update:modelValue", t.cardinality === "many" ? f : void 0);
    }
    return (m, f) => (n(), o("div", En, [
      r.value.length ? (n(), o("div", On, [
        (n(!0), o(D, null, q(r.value, (M, E) => (n(), o("span", {
          key: `${M.kind}:${M.type}:${M.id}`,
          class: "crm-reference-chip"
        }, [
          a("span", null, d(M.label || p(se)(M.id)), 1),
          a("small", null, d(p(se)(M.type)), 1),
          e.disabled ? A("", !0) : (n(), o("button", {
            key: 0,
            type: "button",
            "aria-label": `Remove ${M.label || M.id}`,
            onClick: (O) => y(E)
          }, [
            S(p(x), { icon: "tabler:x" })
          ], 8, Dn))
        ]))), 128))
      ])) : A("", !0),
      e.target.kind === "record" && (e.cardinality === "many" || !r.value.length) ? (n(), te(Za, {
        key: 1,
        "crm-id": e.crmId,
        "object-type": e.target.object_type,
        attributes: e.attributes,
        disabled: e.disabled,
        "model-value": e.cardinality === "one" ? r.value[0]?.id : "",
        placeholder: `Search ${p(se)(e.target.object_type || "records")}…`,
        onSelect: g
      }, null, 8, ["crm-id", "object-type", "attributes", "disabled", "model-value", "placeholder"])) : e.target.kind !== "record" && (e.cardinality === "many" || !r.value.length) ? (n(), o("div", Bn, [
        e.target.kind === "principal" && k.value.length > 1 ? Ue((n(), o("select", {
          key: 0,
          "onUpdate:modelValue": f[0] || (f[0] = (M) => h.value = M),
          class: "crm-input",
          disabled: e.disabled,
          "aria-label": "Principal type"
        }, [
          f[2] || (f[2] = a("option", { value: "" }, "Choose type…", -1)),
          (n(!0), o(D, null, q(k.value, (M) => (n(), o("option", {
            key: M,
            value: M
          }, d(p(se)(M)), 9, Pn))), 128))
        ], 8, Fn)), [
          [$a, h.value]
        ]) : A("", !0),
        Ue(a("input", {
          "onUpdate:modelValue": f[1] || (f[1] = (M) => i.value = M),
          class: "crm-input",
          disabled: e.disabled,
          placeholder: e.target.kind === "component" ? "Component ID" : "Directory ID",
          "aria-label": e.target.kind === "component" ? "Component ID" : "Directory ID",
          onKeyup: Xe(He(c, ["prevent"]), ["enter"])
        }, null, 40, qn), [
          [et, i.value]
        ]),
        a("button", {
          type: "button",
          class: "crm-button",
          disabled: e.disabled || !i.value.trim() || !$.value,
          onClick: c
        }, [
          S(p(x), { icon: "tabler:plus" }),
          f[3] || (f[3] = K("Add", -1))
        ], 8, Wn)
      ])) : A("", !0)
    ]));
  }
}), Un = { class: "crm-filterbar" }, zn = ["aria-expanded", "aria-controls"], Kn = {
  key: 0,
  class: "crm-filter-count"
}, Yn = ["id"], Hn = {
  key: 0,
  class: "crm-filter-empty"
}, Gn = ["value", "onChange"], Qn = ["value"], Jn = ["value", "onChange"], Zn = ["value"], Xn = {
  key: 0,
  class: "crm-filter-novalue"
}, el = ["value", "onChange"], tl = ["value", "onChange"], al = ["value"], nl = ["onChange"], ll = ["value", "selected"], rl = ["type", "value", "onInput"], ol = ["type", "value", "onInput"], sl = ["type", "value", "onInput"], il = ["onClick"], cl = { class: "crm-filter-actions" }, ul = { class: "crm-filter-chips" }, dl = ["onClick"], vl = { class: "crm-filter-chip-field" }, ml = { class: "crm-filter-chip-op" }, bl = {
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
    const t = e, l = s, r = T(!1), i = Et(), h = j(() => zt(t.fields)), k = j(() => t.modelValue.filter(Ht)), N = j(() => k.value.length);
    function $(V) {
      return Ye(t.fields, V.attr);
    }
    function _(V) {
      return Kt($(V)?.data_type || "text");
    }
    function g(V) {
      return $(V)?.config?.choices || [];
    }
    function c(V) {
      return Array.isArray(V) ? V.map(String) : [];
    }
    function y(V) {
      return Ln(V, $(V));
    }
    function m(V) {
      const R = $(V)?.data_type || "text", w = he[V.op].arity;
      return w === "none" ? "none" : R === "boolean" ? "bool" : R === "select" || R === "multi_select" ? w === "list" ? "choices-multi" : "choices-single" : R === "relation" ? "relation" : R === "number" || R === "currency" ? w === "two" ? "number-range" : "number" : R === "date" ? w === "two" ? "date-range" : "date" : "text";
    }
    function f(V) {
      l("update:modelValue", V);
    }
    function M(V, R) {
      f(t.modelValue.map((w) => w.id === V ? { ...w, ...R } : w));
    }
    function E(V, R) {
      const w = Ye(t.fields, R);
      if (!w) return;
      const L = At(w);
      f(t.modelValue.map((P) => P.id === V ? { ...L, id: V } : P));
    }
    function O(V, R) {
      const w = t.modelValue.find((L) => L.id === V);
      w && M(V, xn(w, R, $(w)));
    }
    function W(V, R) {
      M(V, { value: R });
    }
    function H(V, R) {
      M(V, { value2: R });
    }
    function J(V, R) {
      const w = R.target;
      M(V, { value: [...w.selectedOptions].map((L) => L.value) });
    }
    function ne() {
      const V = h.value[0];
      V && (f([...t.modelValue, At(V)]), r.value = !0);
    }
    function Y(V) {
      f(t.modelValue.filter((R) => R.id !== V));
    }
    function Z() {
      f([]);
    }
    function z(V, R) {
      V.currentTarget.contains(V.relatedTarget) || R();
    }
    return (V, R) => (n(), o("div", Un, [
      a("div", {
        class: "crm-filter-add",
        onFocusout: R[1] || (R[1] = (w) => z(w, () => r.value = !1))
      }, [
        a("button", {
          class: ee(["crm-button", { active: r.value || N.value > 0 }]),
          "aria-expanded": r.value,
          "aria-controls": p(i),
          onClick: R[0] || (R[0] = (w) => r.value = !r.value)
        }, [
          S(p(x), { icon: "tabler:filter" }),
          R[2] || (R[2] = K("Filter", -1)),
          N.value ? (n(), o("b", Kn, d(N.value), 1)) : A("", !0)
        ], 10, zn),
        r.value ? (n(), o("div", {
          key: 0,
          id: p(i),
          class: "crm-filter-menu",
          role: "group",
          "aria-label": "Filter conditions"
        }, [
          e.modelValue.length ? A("", !0) : (n(), o("div", Hn, "No conditions yet.")),
          (n(!0), o(D, null, q(e.modelValue, (w) => (n(), o("div", {
            key: w.id,
            class: "crm-filter-row"
          }, [
            a("select", {
              class: "crm-input",
              value: w.attr,
              "aria-label": "Filter field",
              onChange: (L) => E(w.id, L.target.value)
            }, [
              (n(!0), o(D, null, q(h.value, (L) => (n(), o("option", {
                key: L.attr,
                value: L.attr
              }, d(L.label || p(se)(L.attr)), 9, Qn))), 128))
            ], 40, Gn),
            a("select", {
              class: "crm-input",
              value: w.op,
              "aria-label": "Filter operator",
              onChange: (L) => O(w.id, L.target.value)
            }, [
              (n(!0), o(D, null, q(_(w), (L) => (n(), o("option", {
                key: L,
                value: L
              }, d(p(he)[L].label), 9, Zn))), 128))
            ], 40, Jn),
            m(w) === "none" ? (n(), o("span", Xn)) : m(w) === "bool" ? (n(), o("select", {
              key: 1,
              class: "crm-input",
              value: String(w.value === !0),
              "aria-label": "Filter value",
              onChange: (L) => W(w.id, L.target.value === "true")
            }, [...R[3] || (R[3] = [
              a("option", { value: "true" }, "Yes", -1),
              a("option", { value: "false" }, "No", -1)
            ])], 40, el)) : m(w) === "choices-single" ? (n(), o("select", {
              key: 2,
              class: "crm-input",
              value: String(w.value ?? ""),
              "aria-label": "Filter value",
              onChange: (L) => W(w.id, L.target.value)
            }, [
              R[4] || (R[4] = a("option", {
                value: "",
                disabled: ""
              }, "Select…", -1)),
              (n(!0), o(D, null, q(g(w), (L) => (n(), o("option", {
                key: L,
                value: L
              }, d(L), 9, al))), 128))
            ], 40, tl)) : m(w) === "choices-multi" ? (n(), o("select", {
              key: 3,
              class: "crm-input crm-multi",
              multiple: "",
              "aria-label": "Filter values",
              onChange: (L) => J(w.id, L)
            }, [
              (n(!0), o(D, null, q(g(w), (L) => (n(), o("option", {
                key: L,
                value: L,
                selected: c(w.value).includes(L)
              }, d(L), 9, ll))), 128))
            ], 40, nl)) : m(w) === "relation" && p(Le)($(w)) ? (n(), te(Gt, {
              key: 4,
              class: "crm-filter-relation",
              "crm-id": e.crmId,
              target: p(Le)($(w)),
              cardinality: "one",
              "model-value": w.value,
              attributes: e.fields,
              "onUpdate:modelValue": (L) => W(w.id, L ?? "")
            }, null, 8, ["crm-id", "target", "model-value", "attributes", "onUpdate:modelValue"])) : m(w) === "number-range" || m(w) === "date-range" ? (n(), o(D, { key: 5 }, [
              a("input", {
                class: "crm-input",
                type: m(w) === "date-range" ? "date" : "number",
                value: w.value ?? "",
                "aria-label": "Filter range start",
                onInput: (L) => W(w.id, L.target.value)
              }, null, 40, rl),
              R[5] || (R[5] = a("span", { class: "crm-filter-dash" }, "–", -1)),
              a("input", {
                class: "crm-input",
                type: m(w) === "date-range" ? "date" : "number",
                value: w.value2 ?? "",
                "aria-label": "Filter range end",
                onInput: (L) => H(w.id, L.target.value)
              }, null, 40, ol)
            ], 64)) : (n(), o("input", {
              key: 6,
              class: "crm-input",
              type: m(w) === "number" ? "number" : m(w) === "date" ? "date" : "text",
              value: w.value ?? "",
              placeholder: "Value",
              "aria-label": "Filter value",
              onInput: (L) => W(w.id, L.target.value)
            }, null, 40, sl)),
            a("button", {
              class: "crm-icon-button danger",
              title: "Remove condition",
              "aria-label": "Remove condition",
              onClick: (L) => Y(w.id)
            }, [
              S(p(x), { icon: "tabler:x" })
            ], 8, il)
          ]))), 128)),
          a("div", cl, [
            a("button", {
              class: "crm-button",
              onClick: ne
            }, [
              S(p(x), { icon: "tabler:plus" }),
              R[6] || (R[6] = K("Add condition", -1))
            ]),
            e.modelValue.length ? (n(), o("button", {
              key: 0,
              class: "crm-button danger-text",
              onClick: Z
            }, "Clear all")) : A("", !0)
          ])
        ], 8, Yn)) : A("", !0)
      ], 32),
      a("div", ul, [
        (n(!0), o(D, null, q(k.value, (w) => (n(), o("button", {
          key: w.id,
          class: "crm-filter-chip",
          onClick: (L) => Y(w.id)
        }, [
          a("span", vl, d(y(w).field), 1),
          a("span", ml, d(y(w).op), 1),
          y(w).value ? (n(), o("span", bl, d(y(w).value), 1)) : A("", !0),
          S(p(x), { icon: "tabler:x" })
        ], 8, dl))), 128))
      ])
    ]));
  }
}), yl = {
  key: 0,
  class: "crm-rels"
}, pl = ["href"], hl = ["onClick"], gl = {
  key: 2,
  class: "crm-rel plain"
}, kl = {
  key: 1,
  class: "crm-muted"
}, _l = {
  key: 1,
  class: "crm-muted",
  "aria-hidden": "true"
}, $l = {
  key: 2,
  class: "crm-struct"
}, wl = { class: "crm-struct-grid" }, Cl = {
  key: 0,
  class: "crm-flag"
}, jl = {
  key: 1,
  class: "crm-flag-blank",
  "aria-hidden": "true"
}, Sl = {
  key: 4,
  class: "crm-chips"
}, Il = ["href"], Rl = ["href"], Oe = /* @__PURE__ */ ie({
  __name: "ValueDisplay",
  props: {
    value: { type: [String, Number, Boolean, null, Array, Object], default: void 0 },
    attribute: { default: void 0 },
    compact: { type: Boolean },
    names: { default: void 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = j(() => t.attribute?.data_type === "relation"), i = j(() => r.value ? ot(t.value, t.names, Le(t.attribute)) : []), h = j(() => t.attribute?.data_type === "boolean"), k = j(() => st(t.value, t.attribute)), N = j(() => Array.isArray(t.value) && t.value.every((y) => y === null || typeof y != "object")), $ = j(() => Pt(t.value, t.attribute)), _ = j(() => $.value ? qt(t.value) : []), g = j(() => {
      const y = `${_.value.length} field${_.value.length === 1 ? "" : "s"}`, m = t.attribute?.label?.trim();
      return m ? `${m} — ${y}` : y;
    }), c = j(() => (!r.value && N.value ? t.value : t.attribute?.data_type === "select" && t.value ? [t.value] : []).map((m) => ({ key: String(m), label: Ia(m) })));
    return (y, m) => r.value ? (n(), o("span", yl, [
      i.value.length ? (n(!0), o(D, { key: 0 }, q(i.value, (f) => (n(), o(D, {
        key: `${f.kind}:${f.type}:${f.id}`
      }, [
        f.href ? (n(), o("a", {
          key: 0,
          class: "crm-rel",
          href: f.href,
          target: "_blank",
          rel: "noopener"
        }, d(f.label), 9, pl)) : f.route ? (n(), o("button", {
          key: 1,
          type: "button",
          class: "crm-rel",
          onClick: He((M) => l("navigate", f.route), ["stop"])
        }, d(f.label), 9, hl)) : (n(), o("span", gl, d(f.label), 1))
      ], 64))), 128)) : (n(), o("span", kl, "—"))
    ])) : $.value && e.compact ? (n(), o("span", _l, "—")) : $.value ? (n(), o("details", $l, [
      a("summary", null, d(g.value), 1),
      a("dl", wl, [
        (n(!0), o(D, null, q(_.value, (f) => (n(), o("div", {
          key: f.label
        }, [
          a("dt", null, d(f.label), 1),
          a("dd", null, d(f.text), 1)
        ]))), 128))
      ])
    ])) : h.value && e.compact ? (n(), o(D, { key: 3 }, [
      e.value === !0 ? (n(), o("span", Cl, d(e.attribute?.label || "Yes"), 1)) : (n(), o("span", jl))
    ], 64)) : c.value.length ? (n(), o("span", Sl, [
      (n(!0), o(D, null, q(c.value, (f) => (n(), o("span", {
        key: f.key,
        class: "crm-chip"
      }, d(f.label), 1))), 128))
    ])) : e.attribute?.data_type === "email" && e.value ? (n(), o("a", {
      key: 5,
      class: "crm-link",
      href: `mailto:${e.value}`
    }, d(k.value), 9, Il)) : e.attribute?.data_type === "url" && e.value ? (n(), o("a", {
      key: 6,
      class: "crm-link",
      href: String(e.value),
      target: "_blank",
      rel: "noopener"
    }, d(k.value), 9, Rl)) : h.value && typeof e.value == "boolean" ? (n(), o("span", {
      key: 7,
      class: ee(["crm-boolean", { on: e.value === !0 }])
    }, [
      m[0] || (m[0] = a("span", null, null, -1)),
      K(d(k.value), 1)
    ], 2)) : (n(), o("span", {
      key: 8,
      class: ee({ "crm-muted": k.value === "—", "crm-value-compact": e.compact })
    }, d(k.value), 3));
  }
}), xl = { class: "crm-field" }, Ml = { class: "crm-field-label" }, Vl = {
  key: 0,
  "aria-label": "required"
}, Al = {
  key: 0,
  class: "crm-field-help"
}, Tl = ["value", "disabled"], Nl = ["value"], Ll = ["value", "disabled"], El = ["value"], Ol = {
  key: 3,
  class: "crm-switch"
}, Dl = ["checked", "disabled"], Bl = {
  key: 5,
  class: "crm-inline-error",
  role: "alert"
}, Fl = ["type", "value", "required", "min", "max", "minlength", "maxlength", "pattern", "disabled"], Pl = /* @__PURE__ */ ie({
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
    const t = e, l = s, r = j(() => t.attribute.config || {});
    function i(_) {
      const g = _.target;
      t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? l("update:modelValue", g.value === "" ? void 0 : Number(g.value)) : t.attribute.data_type === "datetime" ? l("update:modelValue", g.value === "" ? void 0 : `${g.value}:00`) : l("update:modelValue", g.value);
    }
    function h(_) {
      const g = _.target;
      l("update:modelValue", [...g.selectedOptions].map((c) => c.value));
    }
    const k = j(() => Le(t.attribute)), N = j(() => t.attribute.data_type === "email" ? "email" : t.attribute.data_type === "url" ? "url" : t.attribute.data_type === "date" ? "date" : t.attribute.data_type === "time" ? "time" : t.attribute.data_type === "datetime" ? "datetime-local" : t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? "number" : "text"), $ = j(() => t.attribute.data_type === "datetime" && typeof t.modelValue == "string" ? t.modelValue.slice(0, 16) : t.modelValue ?? "");
    return (_, g) => (n(), o("label", xl, [
      a("span", Ml, [
        K(d(e.attribute.label || e.attribute.attr), 1),
        r.value.required ? (n(), o("b", Vl, "*")) : A("", !0)
      ]),
      r.value.help || r.value.description ? (n(), o("span", Al, d(r.value.help || r.value.description), 1)) : A("", !0),
      e.attribute.data_type === "select" ? (n(), o("select", {
        key: 1,
        class: "crm-input",
        value: e.modelValue ?? "",
        disabled: e.disabled,
        onChange: i
      }, [
        g[2] || (g[2] = a("option", { value: "" }, "Select…", -1)),
        (n(!0), o(D, null, q(r.value.choices || [], (c) => (n(), o("option", {
          key: c,
          value: c
        }, d(c), 9, Nl))), 128))
      ], 40, Tl)) : e.attribute.data_type === "multi_select" ? (n(), o("select", {
        key: 2,
        class: "crm-input crm-multi",
        multiple: "",
        value: Array.isArray(e.modelValue) ? e.modelValue : [],
        disabled: e.disabled,
        onChange: h
      }, [
        (n(!0), o(D, null, q(r.value.choices || [], (c) => (n(), o("option", {
          key: c,
          value: c
        }, d(c), 9, El))), 128))
      ], 40, Ll)) : e.attribute.data_type === "boolean" ? (n(), o("label", Ol, [
        a("input", {
          type: "checkbox",
          checked: e.modelValue === !0,
          disabled: e.disabled,
          onChange: g[0] || (g[0] = (c) => l("update:modelValue", c.target.checked))
        }, null, 40, Dl),
        g[3] || (g[3] = a("span", null, null, -1)),
        a("em", null, d(e.modelValue === !0 ? "Yes" : "No"), 1)
      ])) : e.attribute.data_type === "relation" && k.value ? (n(), te(Gt, {
        key: 4,
        "crm-id": e.crmId,
        target: k.value,
        cardinality: r.value.cardinality === "many" ? "many" : "one",
        "model-value": e.modelValue,
        attributes: e.attributes,
        disabled: e.disabled,
        "onUpdate:modelValue": g[1] || (g[1] = (c) => l("update:modelValue", c))
      }, null, 8, ["crm-id", "target", "cardinality", "model-value", "attributes", "disabled"])) : e.attribute.data_type === "relation" ? (n(), o("span", Bl, "This relation has no typed target.")) : (n(), o("input", {
        key: 6,
        class: "crm-input",
        type: N.value,
        value: $.value,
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
}), ql = { class: "crm-dialog-head" }, Wl = {
  key: 0,
  class: "crm-inline-error",
  role: "alert"
}, Ul = { class: "crm-dialog-foot" }, zl = ["disabled"], Kl = ["disabled"], Qt = /* @__PURE__ */ ie({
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
    const t = e, l = s, r = wa({ ...t.record?.values || {} }), i = T(""), h = () => l("close"), k = { content: { class: "crm-dialog-content" } }, N = j(() => t.attributes.filter((g) => Wt(g).form !== !1));
    function $(g, c) {
      c === void 0 || c === "" ? delete r[g] : r[g] = c;
    }
    function _() {
      const g = N.value.find((c) => c.config?.required && (r[c.attr] === void 0 || r[c.attr] === ""));
      if (g) {
        i.value = `${g.label || g.attr} is required.`;
        return;
      }
      i.value = "", l("save", { ...r });
    }
    return (g, c) => (n(), te(p(Qa), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: k,
      "aria-label": e.title,
      "onUpdate:visible": c[0] || (c[0] = (y) => {
        y || h();
      })
    }, {
      default: lt(() => [
        a("header", ql, [
          a("div", null, [
            a("h2", null, d(e.title), 1),
            c[1] || (c[1] = a("p", null, "Fields follow this object’s CRM schema.", -1))
          ]),
          a("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: h
          }, [
            S(p(x), { icon: "tabler:x" })
          ])
        ]),
        a("form", {
          class: "crm-dialog-body crm-form-grid crm-record-form",
          onSubmit: He(_, ["prevent"])
        }, [
          (n(!0), o(D, null, q(N.value, (y) => (n(), te(Pl, {
            key: y.attr,
            class: ee(`crm-field-span-${p(Ra)(y)}`),
            "crm-id": e.crmId,
            attribute: y,
            attributes: e.schema,
            "model-value": r[y.attr],
            "onUpdate:modelValue": (m) => $(y.attr, m)
          }, null, 8, ["class", "crm-id", "attribute", "attributes", "model-value", "onUpdate:modelValue"]))), 128))
        ], 32),
        i.value ? (n(), o("div", Wl, d(i.value), 1)) : A("", !0),
        a("footer", Ul, [
          a("button", {
            type: "button",
            class: "crm-button",
            disabled: e.saving,
            onClick: h
          }, "Cancel", 8, zl),
          a("button", {
            type: "button",
            class: "crm-button primary",
            disabled: e.saving,
            onClick: _
          }, [
            S(p(x), {
              icon: e.saving ? "tabler:loader-2" : "tabler:check",
              class: ee({ spin: e.saving })
            }, null, 8, ["icon", "class"]),
            K(d(e.saving ? "Saving…" : "Save"), 1)
          ], 8, Kl)
        ])
      ]),
      _: 1
    }, 8, ["aria-label"]));
  }
}), Yl = { class: "crm-page" }, Hl = { class: "crm-page-head" }, Gl = { class: "crm-page-title" }, Ql = { class: "crm-page-tools" }, Jl = {
  key: 0,
  class: "crm-search crm-command"
}, Zl = ["placeholder"], Xl = {
  key: 0,
  class: "crm-command-scoped",
  title: "Typed scope tokens are applied as filters"
}, er = ["aria-expanded", "aria-controls"], tr = ["id"], ar = ["checked", "disabled", "onChange"], nr = {
  class: "crm-segment",
  "aria-label": "View layout"
}, lr = ["aria-pressed"], rr = ["aria-pressed"], or = ["aria-pressed"], sr = { class: "crm-page-primary" }, ir = ["title"], cr = {
  key: 0,
  class: "crm-viewsbar",
  role: "tablist",
  "aria-label": "Saved views"
}, ur = ["aria-selected"], dr = ["aria-selected", "onClick"], vr = { class: "crm-vtab-save" }, mr = ["disabled"], br = {
  key: 1,
  class: "crm-state"
}, fr = {
  key: 2,
  class: "crm-state error",
  role: "alert"
}, yr = { class: "crm-table-wrap" }, pr = { class: "crm-table" }, hr = ["onClick"], gr = ["onClick"], kr = { class: "crm-avatar" }, _r = {
  key: 1,
  class: "crm-cell"
}, $r = ["aria-label", "onClick"], wr = {
  key: 0,
  class: "crm-empty"
}, Cr = { class: "crm-empty-icon" }, jr = {
  key: 0,
  class: "crm-gridfoot"
}, Sr = { class: "crm-mono" }, Ir = ["disabled"], Rr = {
  key: 1,
  class: "crm-foot-meta"
}, xr = { class: "crm-mono" }, Mr = {
  key: 4,
  class: "crm-board"
}, Vr = ["onDrop"], Ar = { class: "crm-board-cards" }, Tr = ["draggable", "onDragstart", "onClick"], Nr = { class: "crm-avatar" }, Lr = { key: 0 }, Er = { key: 0 }, Or = ["onClick"], Dr = {
  key: 5,
  class: "crm-feed"
}, Br = { class: "crm-activity-icon" }, Fr = ["onClick"], Pr = ["datetime"], qr = {
  key: 0,
  class: "crm-empty"
}, Wr = { class: "crm-empty-icon" }, xe = 50, Je = 30, Ur = /* @__PURE__ */ ie({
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
    }, r = e, i = s, h = T([]), k = T({}), N = T([]), $ = T({}), _ = T("table"), g = T(""), c = T(""), y = T([]), m = T(!0), f = T(!1), M = T(""), E = T(!1), O = T(!1), W = T(!1), H = Et(), J = T(!1), ne = T(""), Y = T(""), Z = T([]), z = T({ attr: "", dir: "asc" }), V = T([]), R = T(0), w = T(0), L = T(0);
    let P = {};
    const C = j(() => Ve(r.attributes, r.object.type)), F = j(() => it(C.value)), ve = j(() => xa(C.value)), Ce = j(() => [...r.views.filter((v) => v.object_type === r.object.type), ...Z.value]), re = j(() => [...Vn(V.value, C.value), ...y.value]), X = j(() => Ma(r.pipelines, r.object)), je = j(() => Object.fromEntries(C.value.map((v) => [v.attr, v]))), Se = j(() => new Set(C.value.map((v) => v.attr))), Fe = j(() => r.views.find((v) => v.object_type === r.object.type && (v.layout === "table" || !v.layout) && Array.isArray(v.spec?.columns) && (v.spec?.columns?.length || 0) > 0)), U = j(() => {
      const v = Fe.value?.spec?.columns?.filter((u) => Se.value.has(u));
      return v && v.length ? v : Va(C.value);
    }), I = T(null), Q = j(() => {
      const v = I.value ? I.value.filter((u) => Se.value.has(u)) : [];
      return v.length ? v : U.value;
    }), fe = j(() => Object.fromEntries(h.value.map((v) => [v.record_id, v]))), Ie = j(() => re.value.length > 0 || c.value.trim() !== ""), Re = j(() => h.value.length), mt = j(() => Re.value < R.value), aa = j(() => Object.values($.value).reduce((v, u) => v + u.total, 0)), bt = j(() => {
      const v = (u) => u === 1 ? pe(r.object).toLowerCase() : r.object.label.toLowerCase();
      return _.value === "board" ? `${aa.value} in ${X.value?.label || "pipeline"}` : Ie.value ? `${R.value} of ${w.value} ${v(R.value)}` : `${w.value} ${v(w.value)}`;
    }), na = j(() => `${Re.value ? 1 : 0}–${Re.value} of ${R.value}`), ft = j(() => {
      const v = z.value.attr;
      return v ? je.value[v]?.label || l[v] || v : "";
    }), yt = j(() => Ce.value.length > 0 || J.value);
    function pt() {
      const u = (P[r.crmId] || {})[r.object.type];
      return u && typeof u == "object" ? u : {};
    }
    async function Ge(v) {
      const u = { ...P[r.crmId] || {} };
      u[r.object.type] = { ...pt(), ...v }, P = { ...P, [r.crmId]: u }, await Oa(P);
    }
    async function ht(v) {
      try {
        await Ge(v);
      } catch (u) {
        ae.toast({ severity: "error", summary: "Could not save view preferences", detail: oe(u, "Profile write failed.") });
      }
    }
    function la(v) {
      if (v === F.value?.attr) return;
      const u = I.value ? [...I.value] : [...Q.value], b = u.indexOf(v);
      b >= 0 ? u.splice(b, 1) : u.push(v), I.value = u, ht({ columns: u });
    }
    function ra(v) {
      v.currentTarget.contains(v.relatedTarget) || (W.value = !1);
    }
    function gt(v) {
      if (!v) return "";
      for (const u of ve.value) {
        const b = v.values[u.attr];
        if (!(b == null || b === "")) {
          if (u.data_type === "relation") {
            const B = ot(b, k.value, u.config?.target);
            if (B.length) return B.map((G) => G.label).join(", ");
          }
          return st(b, u);
        }
      }
      return "";
    }
    function ge(v, u = "") {
      return v ? Ne(v, C.value) : u;
    }
    async function Pe(v, u) {
      Ke(v, r.object.type, u, r.attributes);
      const b = C.value.filter((G) => G.data_type === "relation"), B = /* @__PURE__ */ new Set();
      for (const G of v) for (const de of b) for (const ce of Ea(G.values[de.attr])) u[ce] || B.add(ce);
      B.size && Ke(await Me(r.crmId, [...B]), "", u, r.attributes);
    }
    async function ue(v = {}) {
      const u = v.background ? Math.max(xe, h.value.length) : xe;
      v.background || (m.value = !0, M.value = "", L.value = 0);
      try {
        const [b, B, G] = await Promise.all([
          St(r.crmId, r.object.type, { filters: re.value, sort: z.value.attr ? z.value : void 0, search: c.value, limit: u, offset: 0 }),
          Bt(r.crmId, r.object.type),
          tt(r.crmId, void 0, 100)
        ]);
        h.value = b.rows, R.value = b.total, w.value = B, N.value = G, L.value = Math.max(0, b.rows.length - xe), M.value = "";
        const de = {};
        await Pe(b.rows, de), k.value = de, _.value === "board" && await kt();
      } catch (b) {
        v.background || (M.value = oe(b, `${r.object.label} could not load.`));
      } finally {
        v.background || (m.value = !1);
      }
    }
    async function oa() {
      if (!(f.value || !mt.value)) {
        f.value = !0;
        try {
          L.value += xe;
          const v = await St(r.crmId, r.object.type, { filters: re.value, sort: z.value.attr ? z.value : void 0, search: c.value, limit: xe, offset: L.value });
          h.value = [...h.value, ...v.rows], R.value = v.total;
          const u = { ...k.value };
          await Pe(v.rows, u), k.value = u;
        } catch (v) {
          ae.toast({ severity: "error", summary: "Could not load more", detail: oe(v, "CRM query failed.") });
        } finally {
          f.value = !1;
        }
      }
    }
    async function kt() {
      if (!X.value) {
        $.value = {};
        return;
      }
      const v = await It(r.crmId, X.value.collection_id, { limit: Je, offset: 0 }), u = Object.values(v).flatMap((ce) => ce.records.map((ke) => ke.record_id)), b = u.length ? await Me(r.crmId, u) : [], B = Object.fromEntries(b.map((ce) => [ce.record_id, ce])), G = {};
      for (const ce of jt(X.value)) {
        const ke = v[ce.stage_id] || { records: [], total: 0 };
        G[ce.stage_id] = { rows: ke.records.map((ye) => B[ye.record_id]).filter(Boolean), total: ke.total };
      }
      const de = { ...k.value };
      await Pe(b, de), $.value = G, k.value = de;
    }
    async function sa(v) {
      const u = $.value[v.stage_id];
      if (!X.value || !u || u.rows.length >= u.total) return;
      const b = await It(r.crmId, X.value.collection_id, { limit: Je, offset: u.rows.length }), B = (b[v.stage_id]?.records || []).map((ye) => ye.record_id), G = B.length ? await Me(r.crmId, B) : [], de = Object.fromEntries(G.map((ye) => [ye.record_id, ye])), ce = B.map((ye) => de[ye]).filter(Boolean), ke = { ...k.value };
      await Pe(ce, ke), $.value = { ...$.value, [v.stage_id]: { rows: [...u.rows, ...ce], total: b[v.stage_id]?.total || u.total } }, k.value = ke;
    }
    function ia(v) {
      z.value = { attr: v, dir: z.value.attr === v && z.value.dir === "asc" ? "desc" : "asc" }, ht({ sort: z.value }), ue();
    }
    async function ca(v) {
      O.value = !0;
      const u = Ta(r.object.type);
      try {
        await ze(r.crmId, jn(u, r.object.type, C.value, v)), ae.toast({ severity: "success", summary: `${pe(r.object)} created`, detail: Ne({ record_id: u, values: v }, C.value) }), E.value = !1, await ue(), i("navigate", $e(r.object.type, u));
      } catch (b) {
        ae.toast({ severity: "error", summary: "Could not create record", detail: oe(b, "CRM write failed.") });
      } finally {
        O.value = !1;
      }
    }
    async function ua(v, u) {
      if (!X.value) return;
      const b = Object.entries($.value).find(([, B]) => B.rows.some((G) => G.record_id === v.record_id))?.[0];
      if (b !== u.stage_id)
        try {
          await ze(r.crmId, [{ type: we.membershipSet, body: { collection_id: X.value.collection_id, record_id: v.record_id, stage_id: u.stage_id, position: ($.value[u.stage_id]?.total || 0) + 1, ...b ? { from_stage_id: b } : {} } }]), ae.toast({ severity: "success", summary: "Stage updated", detail: ge(v) }), await ue();
        } catch (B) {
          ae.toast({ severity: "error", summary: "Could not move record", detail: oe(B, "CRM write failed.") });
        }
    }
    function da(v) {
      return String(v.payload?.title || v.activity_type || "Activity");
    }
    function va(v) {
      Y.value = v.view_id, g.value = "", y.value = [], c.value = "", V.value = v.layout === "board" ? [] : An(v.spec?.filters, C.value);
      const u = Array.isArray(v.spec?.columns) ? v.spec.columns.filter((b) => Se.value.has(b)) : [];
      u.length && (I.value = u.slice(), Ge({ columns: u })), v.spec?.sort?.attr && (z.value = { attr: v.spec.sort.attr, dir: v.spec.sort.dir === "desc" ? "desc" : "asc" }), v.layout === "board" && X.value ? _.value = "board" : v.layout === "timeline" ? _.value = "timeline" : _.value = "table", ue();
    }
    function ma() {
      Y.value = "", V.value = [], g.value = "", y.value = [], c.value = "", ue();
    }
    function _t() {
      const v = ne.value.trim();
      v && (ba(v), ne.value = "", J.value = !1);
    }
    async function ba(v) {
      const u = `private:${r.object.type}:${Na(v) || "view"}`, b = _.value === "board" ? { columns: Q.value, sort: z.value } : { filters: re.value, columns: Q.value, sort: z.value }, B = { view_id: u, object_type: r.object.type, name: v, layout: _.value, spec: b };
      _.value === "board" && X.value && (B.collection_id = X.value.collection_id);
      try {
        const G = [...Z.value.filter((de) => de.view_id !== u), B];
        Z.value = G, await Ge({ views: G }), ae.toast({ severity: "success", summary: "View saved", detail: v });
      } catch (G) {
        ae.toast({ severity: "error", summary: "Could not save view", detail: oe(G, "CRM write failed.") });
      }
    }
    async function $t() {
      try {
        P = await La();
      } catch (b) {
        P = {}, ae.toast({ severity: "error", summary: "Could not load view preferences", detail: oe(b, "Profile read failed.") });
      }
      const v = pt();
      Z.value = Array.isArray(v.views) ? v.views.filter((b) => b && b.object_type === r.object.type && b.view_id.startsWith(`private:${r.object.type}:`)) : [], Array.isArray(v.columns) && v.columns.length && (I.value = v.columns.slice());
      const u = Fe.value?.spec?.sort;
      v.sort?.attr ? z.value = { attr: v.sort.attr, dir: v.sort.dir === "desc" ? "desc" : "asc" } : u?.attr && (Se.value.has(u.attr) || t.includes(u.attr)) ? z.value = { attr: u.attr, dir: u.dir === "desc" ? "desc" : "asc" } : z.value = { attr: F.value?.attr || "", dir: "asc" };
    }
    function fa() {
      const { filters: v, text: u } = Nn(g.value, C.value);
      y.value = v, c.value = u;
    }
    function ya() {
      fa(), ue();
    }
    me(() => _.value, (v) => {
      v === "board" && kt();
    }), me(() => r.object.type, async () => {
      _.value = "table", g.value = "", c.value = "", y.value = [], W.value = !1, V.value = [], I.value = null, Y.value = "", await $t(), await ue();
    }), me(() => JSON.stringify(re.value), () => ue()), me(() => r.revision, () => {
      ue({ background: !0 });
    });
    let Ae;
    return me(g, () => {
      Ae && clearTimeout(Ae), Ae = setTimeout(ya, 250);
    }), Ot(() => {
      Ae && clearTimeout(Ae);
    }), De(async () => {
      await $t(), await ue();
    }), (v, u) => (n(), o("section", Yl, [
      a("header", Hl, [
        a("div", Gl, [
          u[17] || (u[17] = a("span", { class: "crm-eyebrow" }, "Records", -1)),
          a("h1", null, d(e.object.label), 1)
        ]),
        a("div", Ql, [
          _.value !== "board" ? (n(), o("label", Jl, [
            S(p(x), { icon: "tabler:search" }),
            Ue(a("input", {
              "onUpdate:modelValue": u[0] || (u[0] = (b) => g.value = b),
              type: "search",
              placeholder: `Search ${e.object.label.toLowerCase()} · attr:value…`,
              "aria-label": "Search and scope"
            }, null, 8, Zl), [
              [et, g.value]
            ]),
            y.value.length ? (n(), o("kbd", Xl, d(y.value.length) + " scoped", 1)) : A("", !0)
          ])) : A("", !0),
          _.value !== "board" ? (n(), te(fl, {
            key: 1,
            modelValue: V.value,
            "onUpdate:modelValue": u[1] || (u[1] = (b) => V.value = b),
            "crm-id": e.crmId,
            fields: C.value
          }, null, 8, ["modelValue", "crm-id", "fields"])) : A("", !0),
          yt.value ? A("", !0) : (n(), o("button", {
            key: 2,
            type: "button",
            class: "crm-icon-button",
            title: "Save view",
            "aria-label": "Save view",
            onClick: u[2] || (u[2] = (b) => J.value = !0)
          }, [
            S(p(x), { icon: "tabler:bookmark-plus" })
          ])),
          _.value === "table" ? (n(), o("div", {
            key: 3,
            class: "crm-colpicker",
            onFocusout: ra
          }, [
            a("button", {
              class: ee(["crm-icon-button", { active: W.value }]),
              title: "Columns",
              "aria-label": "Columns",
              "aria-expanded": W.value,
              "aria-controls": p(H),
              onClick: u[3] || (u[3] = (b) => W.value = !W.value)
            }, [
              S(p(x), { icon: "tabler:columns-3" })
            ], 10, er),
            W.value ? (n(), o("div", {
              key: 0,
              id: p(H),
              class: "crm-colmenu",
              role: "group",
              "aria-label": "Visible columns"
            }, [
              u[18] || (u[18] = a("span", { class: "crm-colmenu-label" }, "Columns", -1)),
              (n(!0), o(D, null, q(C.value, (b) => (n(), o("label", {
                key: b.attr,
                class: "crm-colopt"
              }, [
                a("input", {
                  type: "checkbox",
                  checked: Q.value.includes(b.attr),
                  disabled: b.attr === F.value?.attr,
                  onChange: (B) => la(b.attr)
                }, null, 40, ar),
                a("span", null, d(b.label || b.attr), 1)
              ]))), 128))
            ], 8, tr)) : A("", !0)
          ], 32)) : A("", !0),
          a("div", nr, [
            a("button", {
              class: ee({ active: _.value === "table" }),
              "aria-label": "Table view",
              "aria-pressed": _.value === "table",
              onClick: u[4] || (u[4] = (b) => _.value = "table")
            }, [
              S(p(x), { icon: "tabler:table" })
            ], 10, lr),
            X.value ? (n(), o("button", {
              key: 0,
              class: ee({ active: _.value === "board" }),
              "aria-label": "Board view",
              "aria-pressed": _.value === "board",
              onClick: u[5] || (u[5] = (b) => _.value = "board")
            }, [
              S(p(x), { icon: "tabler:layout-kanban" })
            ], 10, rr)) : A("", !0),
            a("button", {
              class: ee({ active: _.value === "timeline" }),
              "aria-label": "Timeline view",
              "aria-pressed": _.value === "timeline",
              onClick: u[6] || (u[6] = (b) => _.value = "timeline")
            }, [
              S(p(x), { icon: "tabler:timeline-event" })
            ], 10, or)
          ])
        ]),
        a("div", sr, [
          a("span", {
            class: "crm-count",
            title: bt.value
          }, d(bt.value), 9, ir),
          e.canWrite ? (n(), o("button", {
            key: 0,
            class: "crm-button primary",
            onClick: u[7] || (u[7] = (b) => E.value = !0)
          }, [
            S(p(x), { icon: "tabler:plus" }),
            K("New " + d(p(pe)(e.object)), 1)
          ])) : A("", !0)
        ])
      ]),
      yt.value ? (n(), o("div", cr, [
        a("button", {
          class: ee(["crm-vtab", { active: !Y.value }]),
          role: "tab",
          "aria-selected": !Y.value,
          onClick: ma
        }, "All " + d(e.object.label.toLowerCase()), 11, ur),
        (n(!0), o(D, null, q(Ce.value, (b) => (n(), o("button", {
          key: b.view_id,
          class: ee(["crm-vtab", { active: Y.value === b.view_id }]),
          role: "tab",
          "aria-selected": Y.value === b.view_id,
          onClick: (B) => va(b)
        }, d(b.name), 11, dr))), 128)),
        a("div", vr, [
          J.value ? (n(), o(D, { key: 1 }, [
            Ue(a("input", {
              "onUpdate:modelValue": u[9] || (u[9] = (b) => ne.value = b),
              class: "crm-input",
              placeholder: "Name this view",
              "aria-label": "View name",
              onKeyup: [
                Xe(_t, ["enter"]),
                u[10] || (u[10] = Xe((b) => J.value = !1, ["esc"]))
              ]
            }, null, 544), [
              [et, ne.value]
            ]),
            a("button", {
              class: "crm-button primary small",
              disabled: !ne.value.trim(),
              onClick: _t
            }, [
              S(p(x), { icon: "tabler:device-floppy" }),
              u[20] || (u[20] = K("Save", -1))
            ], 8, mr),
            a("button", {
              class: "crm-button small",
              onClick: u[11] || (u[11] = (b) => J.value = !1)
            }, "Cancel")
          ], 64)) : (n(), o("button", {
            key: 0,
            class: "crm-vtab add",
            onClick: u[8] || (u[8] = (b) => J.value = !0)
          }, [
            S(p(x), { icon: "tabler:plus" }),
            u[19] || (u[19] = K("Save view", -1))
          ]))
        ])
      ])) : A("", !0),
      m.value ? (n(), o("div", br, [
        S(p(x), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        K(" Loading " + d(e.object.label.toLowerCase()) + "…", 1)
      ])) : M.value ? (n(), o("div", fr, [
        S(p(x), { icon: "tabler:alert-circle" }),
        a("div", null, [
          a("strong", null, d(e.object.label) + " could not load", 1),
          a("span", null, d(M.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: u[12] || (u[12] = (b) => ue())
        }, "Try again")
      ])) : _.value === "table" ? (n(), o(D, { key: 3 }, [
        a("div", yr, [
          a("table", pr, [
            a("thead", null, [
              a("tr", null, [
                (n(!0), o(D, null, q(Q.value, (b) => (n(), o("th", { key: b }, [
                  a("button", {
                    onClick: (B) => ia(b)
                  }, [
                    K(d(je.value[b]?.label || b), 1),
                    z.value.attr === b ? (n(), te(p(x), {
                      key: 0,
                      icon: z.value.dir === "asc" ? "tabler:chevron-up" : "tabler:chevron-down"
                    }, null, 8, ["icon"])) : A("", !0)
                  ], 8, hr)
                ]))), 128)),
                u[21] || (u[21] = a("th", { "aria-label": "Open" }, null, -1))
              ])
            ]),
            a("tbody", null, [
              (n(!0), o(D, null, q(h.value, (b) => (n(), o("tr", {
                key: b.record_id
              }, [
                (n(!0), o(D, null, q(Q.value, (B) => (n(), o("td", { key: B }, [
                  B === F.value?.attr ? (n(), o("button", {
                    key: 0,
                    type: "button",
                    class: "crm-name-cell crm-row-link",
                    onClick: (G) => i("navigate", p($e)(e.object.type, b.record_id))
                  }, [
                    a("span", kr, d(p(Ee)(ge(b))), 1),
                    a("strong", null, d(ge(b)), 1)
                  ], 8, gr)) : (n(), o("span", _r, [
                    S(Oe, {
                      value: b.values[B],
                      attribute: je.value[B],
                      names: k.value,
                      compact: "",
                      onNavigate: u[13] || (u[13] = (G) => i("navigate", G))
                    }, null, 8, ["value", "attribute", "names"])
                  ]))
                ]))), 128)),
                a("td", null, [
                  a("button", {
                    type: "button",
                    class: "crm-row-open",
                    "aria-label": `Open ${ge(b)}`,
                    onClick: (B) => i("navigate", p($e)(e.object.type, b.record_id))
                  }, [
                    S(p(x), {
                      icon: "tabler:chevron-right",
                      class: "crm-row-arrow"
                    })
                  ], 8, $r)
                ])
              ]))), 128))
            ])
          ]),
          h.value.length ? A("", !0) : (n(), o("div", wr, [
            a("span", Cr, [
              S(p(x), { icon: "tabler:address-book-off" })
            ]),
            a("h2", null, d(Ie.value ? "No matching records" : `No ${e.object.label.toLowerCase()} yet`), 1),
            a("p", null, d(Ie.value ? "Try a different search or clear the filters." : `Create the first ${p(pe)(e.object).toLowerCase()} to get started.`), 1),
            !Ie.value && e.canWrite ? (n(), o("button", {
              key: 0,
              class: "crm-button primary",
              onClick: u[14] || (u[14] = (b) => E.value = !0)
            }, [
              S(p(x), { icon: "tabler:plus" }),
              K("New " + d(p(pe)(e.object)), 1)
            ])) : A("", !0)
          ]))
        ]),
        h.value.length ? (n(), o("footer", jr, [
          a("span", Sr, d(na.value), 1),
          mt.value ? (n(), o("button", {
            key: 0,
            class: "crm-button",
            disabled: f.value,
            onClick: oa
          }, [
            f.value ? (n(), te(p(x), {
              key: 0,
              icon: "tabler:loader-2",
              class: "spin"
            })) : A("", !0),
            K("Load " + d(Math.min(xe, R.value - Re.value)) + " more", 1)
          ], 8, Ir)) : A("", !0),
          u[23] || (u[23] = a("span", { class: "crm-grow" }, null, -1)),
          ft.value ? (n(), o("span", Rr, [
            u[22] || (u[22] = K("sorted by ", -1)),
            a("span", xr, d(ft.value) + " " + d(z.value.dir), 1)
          ])) : A("", !0)
        ])) : A("", !0)
      ], 64)) : _.value === "board" && X.value ? (n(), o("div", Mr, [
        (n(!0), o(D, null, q(p(jt)(X.value), (b) => (n(), o("section", {
          key: b.stage_id,
          class: "crm-board-column",
          onDragover: u[15] || (u[15] = He(() => {
          }, ["prevent"])),
          onDrop: (B) => e.canWrite && B.dataTransfer?.getData("text/plain") && fe.value[B.dataTransfer.getData("text/plain")] && ua(fe.value[B.dataTransfer.getData("text/plain")], b)
        }, [
          a("header", null, [
            a("span", null, d(b.label), 1),
            a("b", null, d($.value[b.stage_id]?.total ?? 0), 1)
          ]),
          a("div", Ar, [
            (n(!0), o(D, null, q($.value[b.stage_id]?.rows || [], (B) => (n(), o("button", {
              key: B.record_id,
              class: "crm-board-card",
              draggable: e.canWrite,
              onDragstart: (G) => e.canWrite && G.dataTransfer?.setData("text/plain", B.record_id),
              onClick: (G) => i("navigate", p($e)(e.object.type, B.record_id))
            }, [
              a("span", Nr, d(p(Ee)(ge(B))), 1),
              a("span", null, [
                a("strong", null, d(ge(B)), 1),
                gt(B) ? (n(), o("small", Lr, d(gt(B)), 1)) : A("", !0)
              ])
            ], 40, Tr))), 128)),
            ($.value[b.stage_id]?.rows || []).length ? ($.value[b.stage_id]?.total ?? 0) > ($.value[b.stage_id]?.rows.length ?? 0) ? (n(), o("button", {
              key: 1,
              class: "crm-button ghost small crm-lane-more",
              onClick: (B) => sa(b)
            }, "Load " + d(Math.min(Je, ($.value[b.stage_id]?.total ?? 0) - ($.value[b.stage_id]?.rows.length ?? 0))) + " more", 9, Or)) : A("", !0) : (n(), o("p", Er, "No records in " + d(b.label), 1))
          ])
        ], 40, Vr))), 128))
      ])) : (n(), o("div", Dr, [
        (n(!0), o(D, null, q(N.value, (b) => (n(), o("article", {
          key: b.activity_id,
          class: "crm-feed-item"
        }, [
          a("span", Br, [
            S(p(x), {
              icon: b.activity_type === "call" ? "tabler:phone" : b.activity_type === "email" ? "tabler:mail" : b.activity_type === "meeting" ? "tabler:calendar" : "tabler:note"
            }, null, 8, ["icon"])
          ]),
          a("div", null, [
            a("strong", null, d(da(b)), 1),
            a("p", null, [
              b.record_id && fe.value[b.record_id] ? (n(), o("button", {
                key: 0,
                onClick: (B) => i("navigate", p($e)(e.object.type, b.record_id))
              }, d(ge(fe.value[b.record_id], b.record_id)), 9, Fr)) : A("", !0),
              a("span", null, d(b.activity_type), 1)
            ])
          ]),
          a("time", {
            datetime: b.occurred_at
          }, d(p(Aa)(b.occurred_at)), 9, Pr)
        ]))), 128)),
        N.value.length ? A("", !0) : (n(), o("div", qr, [
          a("span", Wr, [
            S(p(x), { icon: "tabler:timeline-event" })
          ]),
          u[24] || (u[24] = a("h2", null, "No activity yet", -1)),
          u[25] || (u[25] = a("p", null, "Calls, emails, meetings, and notes will appear here.", -1))
        ]))
      ])),
      E.value ? (n(), te(Qt, {
        key: 6,
        "crm-id": e.crmId,
        title: `New ${p(pe)(e.object)}`,
        attributes: C.value,
        schema: e.attributes,
        saving: O.value,
        onClose: u[16] || (u[16] = (b) => E.value = !1),
        onSave: ca
      }, null, 8, ["crm-id", "title", "attributes", "schema", "saving"])) : A("", !0)
    ]));
  }
}), zr = 8e3, Tt = /* @__PURE__ */ new Map();
function Kr(e) {
  if (customElements.get(e)) return Promise.resolve();
  const s = Tt.get(e);
  if (s) return s;
  const t = Promise.resolve().then(() => ja(e, { timeoutMs: zr })).then(() => {
  }).catch((l) => {
    console.warn(`CRM record panel <${e}> is unavailable.`, l);
  });
  return Tt.set(e, t), t;
}
const Yr = {
  meeting: "Meeting",
  call: "Call",
  email: "Email",
  note: "Note",
  task: "Task"
}, Hr = {
  meeting: "tabler:calendar-event",
  call: "tabler:phone",
  email: "tabler:mail",
  note: "tabler:note",
  task: "tabler:checkbox"
}, Gr = {
  in: "Inbound",
  inbound: "Inbound",
  out: "Outbound",
  outbound: "Outbound"
}, Qr = {
  scheduled: "Scheduled",
  completed: "Completed",
  rescheduled: "Rescheduled",
  no_show: "No show",
  canceled: "Canceled",
  cancelled: "Canceled"
}, Jr = "meeting";
function le(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Be(e) {
  return le(e).toLowerCase();
}
function dt(e) {
  return Yr[Be(e)] || se(le(e)) || "Activity";
}
function Zr(e) {
  return Hr[Be(e)] || "tabler:point";
}
function Xr(e) {
  const s = Be(e);
  return s ? Gr[s] || se(s) : "";
}
function eo(e) {
  const s = Be(e);
  return s ? Qr[s] || se(s) : "";
}
function to(e) {
  const s = typeof e == "number" ? e : Number.parseFloat(le(e));
  if (!Number.isFinite(s) || s <= 0) return "";
  const t = Math.round(s / 60);
  if (t < 1) return "Under a minute";
  if (t < 60) return `${t} min`;
  const l = Math.floor(t / 60), r = t % 60;
  return r === 0 ? `${l} hr` : `${l} hr ${r} min`;
}
function ao(e) {
  return le(e.payload?.title) || dt(e.activity_type);
}
function no(e) {
  const t = (le(e).split("@")[0] ?? "").split(/[._+-]+/).filter((l) => l !== "");
  return t.length ? t.map((l) => l.charAt(0).toUpperCase() + l.slice(1)).join(" ") : le(e);
}
function lo(e, s = "") {
  const t = e.payload?.attendee_emails, l = Array.isArray(t) ? t : [], r = le(s).toLowerCase(), i = /* @__PURE__ */ new Set(), h = [];
  for (const k of l) {
    const N = le(typeof k == "string" ? k : k?.email), $ = N.toLowerCase();
    !N || $ === r || i.has($) || (i.add($), h.push({ name: no(N), email: N }));
  }
  return h;
}
function Jt(e) {
  const s = e, t = le(s.external_id);
  if (!t) return "";
  const l = le(s.source);
  return l && t.startsWith(`${l}:`) ? t.slice(l.length + 1) : t;
}
function vt(e) {
  return Be(e.activity_type) === Jr;
}
function ro(e) {
  const s = [];
  for (const t of e) {
    if (!vt(t)) continue;
    const l = Jt(t);
    l && !s.includes(l) && s.push(l);
  }
  return s;
}
function oo(e, s) {
  const t = Math.max(1, Math.floor(s)), l = [];
  for (let r = 0; r < e.length; r += t) l.push(e.slice(r, r + t));
  return l;
}
function so(e) {
  const s = {};
  if (!Array.isArray(e)) return s;
  for (const t of e) {
    const l = t ?? {}, r = le(l.meeting_id);
    if (!r) continue;
    const i = Array.isArray(l.refs) ? l.refs : [];
    for (const h of i) {
      const k = le(h?.external_id);
      k && (s[k] = r);
    }
  }
  return s;
}
function io(e) {
  const s = le(e);
  return s ? `/meetings/${encodeURIComponent(s)}` : "";
}
function co(e, s) {
  if (!vt(e)) return "";
  const t = Jt(e);
  return t ? io(s[t] || "") : "";
}
function uo(e) {
  const s = e, t = [{ key: "type", label: dt(e.activity_type) }], l = to(s.duration_sec);
  l && t.push({ key: "duration", label: l, icon: "tabler:clock" });
  const r = Xr(s.direction);
  r && t.push({ key: "direction", label: r, icon: "tabler:arrows-left-right" });
  const i = eo(s.outcome);
  return i && t.push({ key: "outcome", label: i, icon: "tabler:flag" }), s.has_transcript === !0 && t.push({ key: "transcript", label: "Transcript", icon: "tabler:file-text" }), e.due_at && e.done !== !0 && t.push({ key: "due", label: "Open", icon: "tabler:hourglass" }), t;
}
function vo(e) {
  const s = le(e.source);
  return s ? se(s.toLowerCase()) : "";
}
const mo = ["title", "attendee_emails"];
function bo(e) {
  const s = e.payload;
  if (!Rt(s)) return [];
  const t = {};
  for (const [l, r] of Object.entries(s))
    mo.includes(l) || r == null || r === "" || Array.isArray(r) && r.length === 0 || Rt(r) && Object.keys(r).length === 0 || (t[l] = r);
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
function yo(e, s, t) {
  const l = e.direction === "outgoing" ? t : e.type;
  return Ve(s, l).find((i) => i.attr === e.attr)?.label?.trim() || se(e.attr);
}
function ea(e, s) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const h = t.get(i.type);
    h ? h.push(i) : t.set(i.type, [i]);
  }
  const l = s.map((i) => i.type).filter((i) => t.has(i)), r = [...t.keys()].filter((i) => !l.includes(i));
  return [...l, ...r].map((i) => ({
    type: i,
    label: s.find((h) => h.type === i)?.label || se(i),
    rows: t.get(i) || []
  }));
}
const ta = 5;
function po(e, s, t = ta) {
  const l = [];
  for (const r of ea(e, s))
    for (const i of r.rows.slice(0, t)) l.includes(i.id) || l.push(i.id);
  return l;
}
const ho = {
  key: 0,
  class: "crm-card crm-fields-card"
}, go = { class: "crm-fields-kind" }, ko = { class: "crm-fields" }, _o = {
  key: 1,
  class: "crm-card crm-more-card"
}, $o = { class: "crm-more-summary" }, wo = { class: "crm-fields" }, Co = /* @__PURE__ */ ie({
  __name: "RecordFields",
  props: {
    record: {},
    fields: {},
    names: {},
    stated: { default: () => [] }
  },
  emits: ["navigate"],
  setup(e, { emit: s }) {
    const t = e, l = s, r = j(() => Da(t.fields)), i = j(() => Ba(r.value.reading, t.record.values, t.stated)), h = j(() => Fa(r.value.reading, r.value.system, t.record.values));
    function k(N) {
      return Pt(t.record.values[N.attr], N);
    }
    return (N, $) => (n(), o(D, null, [
      i.value.length ? (n(), o("section", ho, [
        (n(!0), o(D, null, q(i.value, (_) => (n(), o("div", {
          key: _.key,
          class: "crm-fields-group"
        }, [
          a("p", go, d(_.label), 1),
          a("dl", ko, [
            (n(!0), o(D, null, q(_.fields, (g) => (n(), o("div", {
              key: g.attr,
              class: ee({ stacked: k(g) })
            }, [
              a("dt", null, d(g.label || g.attr), 1),
              a("dd", null, [
                S(Oe, {
                  value: e.record.values[g.attr],
                  attribute: g,
                  names: e.names,
                  onNavigate: $[0] || ($[0] = (c) => l("navigate", c))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ]))), 128))
      ])) : A("", !0),
      h.value.length ? (n(), o("section", _o, [
        a("details", null, [
          a("summary", $o, [
            S(p(x), {
              icon: "tabler:chevron-right",
              class: "crm-more-caret",
              "aria-hidden": "true"
            }),
            $[2] || ($[2] = a("span", null, "More fields", -1)),
            a("small", null, d(h.value.length), 1)
          ]),
          a("dl", wo, [
            (n(!0), o(D, null, q(h.value, (_) => (n(), o("div", {
              key: _.attr,
              class: ee({ stacked: k(_) })
            }, [
              a("dt", null, d(_.label || _.attr), 1),
              a("dd", null, [
                S(Oe, {
                  value: e.record.values[_.attr],
                  attribute: _,
                  names: e.names,
                  onNavigate: $[1] || ($[1] = (g) => l("navigate", g))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ])
      ])) : A("", !0)
    ], 64));
  }
}), jo = { class: "crm-card crm-timeline-card" }, So = { class: "crm-card-head" }, Io = { key: 0 }, Ro = {
  key: 0,
  class: "crm-inline-error",
  role: "status",
  "data-test": "link-error"
}, xo = {
  key: 1,
  class: "crm-timeline"
}, Mo = { class: "crm-activity-icon" }, Vo = { class: "crm-timeline-body" }, Ao = { class: "crm-timeline-head" }, To = ["datetime"], No = { class: "crm-timeline-facts" }, Lo = {
  key: 0,
  class: "crm-fact",
  "data-test": "activity-source"
}, Eo = {
  key: 0,
  class: "crm-timeline-people"
}, Oo = ["title"], Do = {
  key: 0,
  class: "crm-muted"
}, Bo = {
  key: 0,
  class: "crm-timeline-anchor",
  "data-test": "activity-anchor"
}, Fo = ["onClick"], Po = { key: 1 }, qo = {
  key: 1,
  class: "crm-timeline-details",
  "data-test": "activity-details"
}, Wo = {
  key: 2,
  class: "crm-empty-copy"
}, Uo = ["disabled"], zo = 100, Nt = 3, Ko = /* @__PURE__ */ ie({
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
    let h = 0;
    function k(c) {
      const y = Zt(c, t.recordId);
      if (!y) return { name: "", route: "" };
      const m = t.names[y];
      return { name: m?.name || ct(y), route: m?.type ? $e(m.type, y) : "" };
    }
    const N = j(() => t.activities.map((c) => {
      const y = lo(c, t.selfEmail), m = k(c);
      return {
        id: c.activity_id,
        title: ao(c),
        icon: Zr(c.activity_type),
        occurredAt: c.occurred_at || "",
        when: Ut(c.occurred_at) || "Date unavailable",
        facts: uo(c),
        people: y.slice(0, Nt),
        hidden: Math.max(0, y.length - Nt),
        href: co(c, r.value),
        source: vo(c),
        details: bo(c),
        anchorName: m.name,
        anchorRoute: m.route
      };
    })), $ = j(() => {
      const c = t.activities.length;
      if (!c) return "";
      const y = new Set(t.activities.map((f) => f.activity_type)), m = y.size === 1 ? dt([...y][0]).toLowerCase() : "activity";
      return m === "activity" ? `${c} ${c === 1 ? "entry" : "entries"}` : `${c} ${m}${c === 1 ? "" : "s"}`;
    });
    async function _(c) {
      const y = ++h;
      i.value = "";
      const m = ro(c);
      if (!m.length || !wt) {
        r.value = {};
        return;
      }
      try {
        const f = {};
        for (const M of oo(m, zo)) {
          const { data: E } = await wt.get(`/api/v1/meetings?limit=${M.length}&external_ids=${encodeURIComponent(M.join(","))}`);
          if (E?.success !== !0) throw new Error(typeof E?.error == "string" && E.error ? E.error : "The meetings behind these calls could not be read.");
          Object.assign(f, so(E.items));
        }
        if (y !== h) return;
        r.value = f;
      } catch (f) {
        if (y !== h) return;
        r.value = {}, i.value = f instanceof Error && f.message ? f.message : "The meetings behind these calls could not be read.";
      }
    }
    me(() => t.activities, (c) => {
      c.some(vt) ? _(c) : (h++, r.value = {}, i.value = "");
    }, { immediate: !0 });
    function g(c, y) {
      if (!(y.button !== 0 || y.metaKey || y.ctrlKey || y.shiftKey || y.altKey))
        try {
          ae.navigate(c), y.preventDefault();
        } catch {
        }
    }
    return (c, y) => (n(), o("section", jo, [
      a("header", So, [
        a("div", null, [
          y[1] || (y[1] = a("h2", null, "Activity", -1)),
          $.value ? (n(), o("p", Io, d($.value), 1)) : A("", !0)
        ])
      ]),
      i.value ? (n(), o("p", Ro, d(i.value) + " The history below is the CRM's own record, without the links that open each call. ", 1)) : A("", !0),
      N.value.length ? (n(), o("ol", xo, [
        (n(!0), o(D, null, q(N.value, (m) => (n(), o("li", {
          key: m.id
        }, [
          (n(), te(Dt(m.href ? "a" : "div"), {
            class: ee(["crm-timeline-row", { open: !!m.href }]),
            href: m.href || void 0,
            onClick: (f) => m.href && g(m.href, f)
          }, {
            default: lt(() => [
              a("span", Mo, [
                S(p(x), {
                  icon: m.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              a("span", Vo, [
                a("span", Ao, [
                  a("strong", null, d(m.title), 1),
                  a("time", {
                    datetime: m.occurredAt
                  }, d(m.when), 9, To)
                ]),
                a("span", No, [
                  (n(!0), o(D, null, q(m.facts, (f) => (n(), o("span", {
                    key: f.key,
                    class: "crm-fact"
                  }, [
                    f.icon ? (n(), te(p(x), {
                      key: 0,
                      icon: f.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : A("", !0),
                    K(d(f.label), 1)
                  ]))), 128)),
                  m.source ? (n(), o("span", Lo, [
                    S(p(x), {
                      icon: "tabler:plug-connected",
                      "aria-hidden": "true"
                    }),
                    K(d(m.source), 1)
                  ])) : A("", !0)
                ]),
                m.people.length ? (n(), o("span", Eo, [
                  (n(!0), o(D, null, q(m.people, (f) => (n(), o("span", {
                    key: f.email,
                    title: f.email
                  }, d(f.name), 9, Oo))), 128)),
                  m.hidden ? (n(), o("span", Do, "+" + d(m.hidden) + " more", 1)) : A("", !0)
                ])) : A("", !0)
              ]),
              m.href ? (n(), te(p(x), {
                key: 0,
                icon: "tabler:arrow-up-right",
                class: "crm-timeline-go",
                "aria-hidden": "true"
              })) : A("", !0)
            ]),
            _: 2
          }, 1032, ["class", "href", "onClick"])),
          m.anchorName ? (n(), o("p", Bo, [
            S(p(x), {
              icon: "tabler:corner-down-right",
              "aria-hidden": "true"
            }),
            m.anchorRoute ? (n(), o("button", {
              key: 0,
              type: "button",
              onClick: (f) => l("navigate", m.anchorRoute)
            }, d(m.anchorName), 9, Fo)) : (n(), o("span", Po, d(m.anchorName), 1))
          ])) : A("", !0),
          m.details.length ? (n(), o("details", qo, [
            a("summary", null, [
              S(p(x), {
                icon: "tabler:chevron-right",
                class: "crm-more-caret",
                "aria-hidden": "true"
              }),
              y[2] || (y[2] = a("span", null, "Details", -1))
            ]),
            a("dl", null, [
              (n(!0), o(D, null, q(m.details, (f) => (n(), o("div", {
                key: f.label
              }, [
                a("dt", null, d(f.label), 1),
                a("dd", null, d(f.text), 1)
              ]))), 128))
            ])
          ])) : A("", !0)
        ]))), 128))
      ])) : (n(), o("p", Wo, "Nothing has been logged against this record yet.")),
      e.hasMore ? (n(), o("button", {
        key: 3,
        class: "crm-button crm-timeline-more",
        type: "button",
        disabled: e.loadingMore,
        onClick: y[0] || (y[0] = (m) => l("more"))
      }, d(e.loadingMore ? "Loading…" : "Show earlier activity"), 9, Uo)) : A("", !0)
    ]));
  }
}), Yo = {
  key: 0,
  class: "crm-card crm-related-card"
}, Ho = { class: "crm-card-head" }, Go = { class: "crm-related-kind" }, Qo = ["onClick"], Jo = { class: "crm-avatar" }, Zo = ["onClick"], Xo = /* @__PURE__ */ ie({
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
    const t = e, l = s, r = ta, i = T(/* @__PURE__ */ new Set()), h = j(() => ea(Xt(t.record, t.fields), t.objects).map((c) => ({
      ...c,
      visible: i.value.has(c.type) ? c.rows : c.rows.slice(0, r),
      hidden: i.value.has(c.type) ? 0 : Math.max(0, c.rows.length - r)
    }))), k = j(() => h.value.reduce((c, y) => c + y.rows.length, 0));
    function N(c) {
      return t.objects.find((y) => y.type === c)?.label || se(c);
    }
    function $(c) {
      return t.names[c.id]?.name || N(c.type);
    }
    function _(c) {
      return yo(c, t.attributes, t.objectType);
    }
    function g(c) {
      i.value = new Set(i.value).add(c);
      const y = h.value.find((m) => m.type === c);
      y && l("hydrate", y.rows.map((m) => m.id));
    }
    return (c, y) => k.value ? (n(), o("section", Yo, [
      a("header", Ho, [
        a("div", null, [
          y[0] || (y[0] = a("h2", null, "Related", -1)),
          a("p", null, d(k.value) + " connected record" + d(k.value === 1 ? "" : "s"), 1)
        ])
      ]),
      (n(!0), o(D, null, q(h.value, (m) => (n(), o("div", {
        key: m.type,
        class: "crm-related-group"
      }, [
        a("p", Go, [
          K(d(m.label), 1),
          a("span", null, d(m.rows.length), 1)
        ]),
        (n(!0), o(D, null, q(m.visible, (f) => (n(), o("button", {
          key: `${f.direction}:${f.attr}:${f.id}`,
          class: "crm-related",
          type: "button",
          onClick: (M) => l("navigate", p($e)(f.type, f.id))
        }, [
          a("span", Jo, d(p(Ee)($(f))), 1),
          a("span", null, [
            a("strong", null, d($(f)), 1),
            a("small", null, d(_(f)), 1)
          ]),
          S(p(x), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, Qo))), 128)),
        m.hidden ? (n(), o("button", {
          key: 0,
          class: "crm-related-more",
          type: "button",
          onClick: (f) => g(m.type)
        }, " Show " + d(m.hidden) + " more ", 9, Zo)) : A("", !0)
      ]))), 128))
    ])) : A("", !0);
  }
}), es = {
  key: 0,
  class: "crm-state"
}, ts = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, as = {
  key: 2,
  class: "crm-state"
}, ns = {
  key: 3,
  class: "crm-record"
}, ls = { class: "crm-record-hero" }, rs = { class: "crm-avatar large" }, os = { class: "crm-record-title" }, ss = { class: "crm-eyebrow" }, is = { class: "crm-hero-facts" }, cs = {
  key: 0,
  class: "crm-hero-fact"
}, us = {
  key: 1,
  class: "crm-hero-fact"
}, ds = {
  key: 2,
  class: "crm-hero-fact"
}, vs = { class: "crm-record-actions" }, ms = {
  key: 1,
  class: "crm-pill"
}, bs = { class: "crm-record-layout" }, fs = { class: "crm-record-main" }, ys = { class: "crm-card-head" }, ps = { class: "crm-record-side" }, Lt = 50, hs = /* @__PURE__ */ ie({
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
    const t = e, l = s, r = T(null), i = T([]), h = T(Lt), k = T(!1), N = T([]), $ = T({}), _ = T(!0), g = T(!1), c = T(!1), y = T(""), m = j(() => Ve(t.attributes, t.object.type)), f = j(() => r.value ? Ne(r.value, m.value) : ct(t.recordId)), M = j(() => r.value ? Pa(m.value, r.value.values) : {}), E = j(() => Ut(fo(i.value))), O = j(() => [it(m.value)?.attr, M.value.status?.attr].filter((P) => !!P)), W = j(() => i.value.length >= h.value), H = j(() => {
      const P = r.value?.values || {}, C = m.value.find((F) => F.data_type === "email" && qa(P[F.attr]));
      return C ? String(P[C.attr] ?? "") : "";
    }), J = T(/* @__PURE__ */ new Set()), ne = j(() => N.value.filter((P) => J.value.has(P.tag)));
    async function Y(P) {
      await Promise.all(P.map(async (C) => {
        await Kr(C.tag), customElements.get(C.tag) && J.value.add(C.tag);
      }));
    }
    async function Z(P, C) {
      const F = po(Xt(P, m.value), t.objects);
      for (const Ce of C) {
        const re = Zt(Ce, t.recordId);
        re && !F.includes(re) && F.push(re);
      }
      const ve = {};
      F.length && Ke(await Me(t.crmId, F), t.object.type, ve, t.attributes), $.value = ve;
    }
    async function z(P) {
      const C = P.filter((F) => !$.value[F]);
      if (C.length)
        try {
          const F = { ...$.value };
          Ke(await Me(t.crmId, C), t.object.type, F, t.attributes), $.value = F;
        } catch (F) {
          ae.toast({ severity: "error", summary: "Could not read connected record names", detail: oe(F, "CRM query failed.") });
        }
    }
    async function V(P = {}) {
      P.background || (_.value = !0, y.value = "");
      try {
        const [C, F, ve] = await Promise.all([
          Wa(t.crmId, t.recordId),
          tt(t.crmId, t.recordId, h.value),
          Ua(t.crmId, t.object.type)
        ]);
        r.value = C, i.value = F, N.value = ve, Y(ve), await Z(C, F), y.value = "";
      } catch (C) {
        P.background || (y.value = oe(C, "Record could not load."));
      } finally {
        P.background || (_.value = !1);
      }
    }
    async function R() {
      if (k.value) return;
      k.value = !0;
      const P = h.value + Lt;
      try {
        i.value = await tt(t.crmId, t.recordId, P), h.value = P, await Z(r.value, i.value);
      } catch (C) {
        ae.toast({ severity: "error", summary: "Could not load earlier activity", detail: oe(C, "CRM query failed.") });
      } finally {
        k.value = !1;
      }
    }
    async function w(P) {
      if (!r.value) return;
      const C = Sn(t.recordId, t.object.type, m.value, r.value.values, P);
      if (!C.length) {
        c.value = !1;
        return;
      }
      g.value = !0;
      try {
        await ze(t.crmId, C), ae.toast({ severity: "success", summary: "Record saved", detail: f.value }), c.value = !1, await V();
      } catch (F) {
        ae.toast({ severity: "error", summary: "Could not save record", detail: oe(F, "CRM write failed.") });
      } finally {
        g.value = !1;
      }
    }
    async function L() {
      if (await ae.confirm({ header: `Delete ${pe(t.object).toLowerCase()}`, message: `Delete ${f.value}? This cannot be undone.`, icon: "tabler:trash", acceptLabel: "Delete", rejectLabel: "Cancel", acceptClass: "p-button-danger" }))
        try {
          await ze(t.crmId, [{ type: we.recordDeleted, body: { record_id: t.recordId, object_type: t.object.type } }]), ae.toast({ severity: "success", summary: "Record deleted", detail: f.value }), l("back");
        } catch (C) {
          ae.toast({ severity: "error", summary: "Could not delete record", detail: oe(C, "CRM write failed.") });
        }
    }
    return me(() => t.revision, () => {
      V({ background: !0 });
    }), De(() => V()), (P, C) => _.value ? (n(), o("div", es, [
      S(p(x), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      C[9] || (C[9] = K(" Loading record…", -1))
    ])) : y.value ? (n(), o("div", ts, [
      S(p(x), { icon: "tabler:alert-circle" }),
      a("div", null, [
        C[10] || (C[10] = a("strong", null, "Record could not load", -1)),
        a("span", null, d(y.value), 1)
      ]),
      a("button", {
        class: "crm-button",
        onClick: C[0] || (C[0] = (F) => V())
      }, "Try again")
    ])) : r.value ? (n(), o("article", ns, [
      a("header", ls, [
        a("button", {
          class: "crm-icon-button",
          "aria-label": "Back",
          onClick: C[2] || (C[2] = (F) => l("back"))
        }, [
          S(p(x), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        a("span", rs, d(p(Ee)(f.value)), 1),
        a("div", os, [
          a("span", ss, d(p(pe)(e.object)), 1),
          a("h1", null, d(f.value), 1),
          a("div", is, [
            M.value.relation ? (n(), o("span", cs, [
              a("small", null, d(M.value.relation.label || M.value.relation.attr), 1),
              S(Oe, {
                value: r.value.values[M.value.relation.attr],
                attribute: M.value.relation,
                names: $.value,
                onNavigate: C[3] || (C[3] = (F) => l("navigate", F))
              }, null, 8, ["value", "attribute", "names"])
            ])) : A("", !0),
            M.value.status ? (n(), o("span", us, [
              a("small", null, d(M.value.status.label || M.value.status.attr), 1),
              S(Oe, {
                value: r.value.values[M.value.status.attr],
                attribute: M.value.status,
                names: $.value
              }, null, 8, ["value", "attribute", "names"])
            ])) : A("", !0),
            E.value ? (n(), o("span", ds, [
              C[12] || (C[12] = a("small", null, "Last touch", -1)),
              a("span", null, d(E.value), 1)
            ])) : A("", !0)
          ])
        ]),
        a("div", vs, [
          e.canWrite ? (n(), o(D, { key: 0 }, [
            a("button", {
              class: "crm-button danger-text",
              onClick: L
            }, [
              S(p(x), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              C[13] || (C[13] = K("Delete", -1))
            ]),
            a("button", {
              class: "crm-button primary",
              onClick: C[4] || (C[4] = (F) => c.value = !0)
            }, [
              S(p(x), {
                icon: "tabler:edit",
                "aria-hidden": "true"
              }),
              C[14] || (C[14] = K("Edit", -1))
            ])
          ], 64)) : (n(), o("span", ms, [
            S(p(x), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            C[15] || (C[15] = K("Read-only", -1))
          ]))
        ])
      ]),
      a("div", bs, [
        a("div", fs, [
          S(Co, {
            record: r.value,
            fields: m.value,
            names: $.value,
            stated: O.value,
            onNavigate: C[5] || (C[5] = (F) => l("navigate", F))
          }, null, 8, ["record", "fields", "names", "stated"]),
          S(Xo, {
            record: r.value,
            fields: m.value,
            attributes: e.attributes,
            objects: e.objects,
            names: $.value,
            "object-type": e.object.type,
            onNavigate: C[6] || (C[6] = (F) => l("navigate", F)),
            onHydrate: z
          }, null, 8, ["record", "fields", "attributes", "objects", "names", "object-type"]),
          (n(!0), o(D, null, q(ne.value, (F) => (n(), o("section", {
            key: F.tag,
            class: "crm-card crm-panel-card"
          }, [
            a("header", ys, [
              a("div", null, [
                a("h2", null, d(F.title), 1)
              ])
            ]),
            (n(), te(Dt(F.tag), {
              class: "crm-panel-body",
              "record-id": e.recordId,
              "crm-id": e.crmId,
              "object-type": e.object.type
            }, null, 8, ["record-id", "crm-id", "object-type"]))
          ]))), 128))
        ]),
        a("div", ps, [
          S(Ko, {
            activities: i.value,
            "self-email": H.value,
            "record-id": e.recordId,
            names: $.value,
            "has-more": W.value,
            "loading-more": k.value,
            onMore: R,
            onNavigate: C[7] || (C[7] = (F) => l("navigate", F))
          }, null, 8, ["activities", "self-email", "record-id", "names", "has-more", "loading-more"])
        ])
      ]),
      c.value ? (n(), te(Qt, {
        key: 0,
        "crm-id": e.crmId,
        title: `Edit ${f.value}`,
        attributes: m.value,
        schema: e.attributes,
        record: r.value,
        saving: g.value,
        onClose: C[8] || (C[8] = (F) => c.value = !1),
        onSave: w
      }, null, 8, ["crm-id", "title", "attributes", "schema", "record", "saving"])) : A("", !0)
    ])) : (n(), o("div", as, [
      S(p(x), { icon: "tabler:file-off" }),
      C[11] || (C[11] = a("div", null, [
        a("strong", null, "Record not found"),
        a("span", null, "It may have been removed.")
      ], -1)),
      a("button", {
        class: "crm-button",
        onClick: C[1] || (C[1] = (F) => l("back"))
      }, "Back to " + d(e.object.label), 1)
    ]));
  }
}), gs = { class: "crm-page crm-review" }, ks = { class: "crm-review-bar" }, _s = { class: "crm-chip" }, $s = {
  key: 0,
  class: "crm-state"
}, ws = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Cs = {
  key: 2,
  class: "crm-empty"
}, js = { class: "crm-empty-icon" }, Ss = {
  key: 3,
  class: "crm-review-wrap"
}, Is = {
  key: 0,
  class: "crm-review-group"
}, Rs = { class: "crm-card-head" }, xs = { class: "crm-merge-grid" }, Ms = { class: "crm-merge-who" }, Vs = { class: "crm-avatar small" }, As = { class: "crm-flag" }, Ts = { class: "crm-merge-id" }, Ns = { class: "crm-merge-vals" }, Ls = {
  key: 0,
  class: "crm-muted"
}, Es = { class: "crm-conf-line" }, Os = ["disabled"], Ds = { class: "crm-review-foot" }, Bs = 50, Fs = /* @__PURE__ */ ie({
  __name: "ReviewQueue",
  props: {
    crmId: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean }
  },
  setup(e) {
    const s = e, t = T([]), l = T({}), r = T(!0), i = T(""), h = j(() => Object.fromEntries(s.objects.map((E) => [E.type, E.label]))), k = j(() => {
      const E = t.value.length;
      return `${E} merge suggestion${E === 1 ? "" : "s"}`;
    }), N = j(() => !t.value.length);
    function $(E) {
      const O = l.value[E];
      return O ? Ne(O, Ve(s.attributes, O.object_type)) : ct(E);
    }
    function _(E) {
      const O = l.value[E];
      if (!O) return [];
      const W = Ve(s.attributes, O.object_type), H = it(W)?.attr, J = W.filter((Y) => Y.attr !== H && za(Y) === "main" && Wt(Y).list !== !1), ne = [];
      for (const Y of J) {
        const Z = O.values[Y.attr];
        if (Z == null || Z === "") continue;
        const z = Y.data_type === "relation" ? ot(Z, void 0, Le(Y)).map((V) => V.label).join(", ") : st(Z, Y);
        if (z && z !== "—" && ne.push({ attr: Y.attr, label: Y.label, value: z }), ne.length === 4) break;
      }
      return ne;
    }
    function g(E) {
      return Xa(E.confidence ?? 0);
    }
    function c(E) {
      return en(E.confidence ?? 0);
    }
    function y(E) {
      return `${c(E)} confidence`;
    }
    function m(E) {
      return tn(E.reason || "");
    }
    async function f() {
      r.value = !0, i.value = "";
      try {
        const E = await Ft(s.crmId, { limit: Bs });
        t.value = E.rows;
        const O = /* @__PURE__ */ new Set();
        for (const H of E.rows)
          O.add(H.left_id), O.add(H.right_id);
        const W = {};
        if (O.size) for (const H of await Me(s.crmId, [...O])) W[H.record_id] = H;
        l.value = W;
      } catch (E) {
        i.value = oe(E, "Review queue could not load.");
      } finally {
        r.value = !1;
      }
    }
    function M() {
      ae.navigate("/inbox");
    }
    return me(() => s.crmId, f), De(f), (E, O) => (n(), o("section", gs, [
      a("header", ks, [
        O[1] || (O[1] = a("div", null, [
          a("span", { class: "crm-eyebrow" }, "Queues"),
          a("h1", null, "Needs review")
        ], -1)),
        a("span", _s, d(k.value), 1),
        O[2] || (O[2] = a("span", { class: "crm-grow" }, null, -1)),
        a("button", {
          class: "crm-button",
          onClick: M
        }, [
          S(p(x), { icon: "tabler:inbox" }),
          O[0] || (O[0] = K("Open review inbox", -1))
        ])
      ]),
      r.value ? (n(), o("div", $s, [
        S(p(x), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        O[3] || (O[3] = K(" Loading review queue…", -1))
      ])) : i.value ? (n(), o("div", ws, [
        S(p(x), { icon: "tabler:alert-circle" }),
        a("div", null, [
          O[4] || (O[4] = a("strong", null, "Review queue could not load", -1)),
          a("span", null, d(i.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: f
        }, "Try again")
      ])) : N.value ? (n(), o("div", Cs, [
        a("span", js, [
          S(p(x), { icon: "tabler:checks" })
        ]),
        O[5] || (O[5] = a("h2", null, "Nothing to review", -1)),
        O[6] || (O[6] = a("p", null, "Possible duplicate records appear here when identity resolution finds a match.", -1))
      ])) : (n(), o("div", Ss, [
        t.value.length ? (n(), o("section", Is, [
          O[10] || (O[10] = a("h2", { class: "crm-review-h" }, "Merge suggestions", -1)),
          (n(!0), o(D, null, q(t.value, (W) => (n(), o("article", {
            key: `${W.left_id}:${W.right_id}`,
            class: "crm-card crm-merge"
          }, [
            a("header", Rs, [
              a("div", null, [
                O[7] || (O[7] = a("h2", null, "Possible duplicate", -1)),
                a("p", null, d(h.value[W.object_type] || W.object_type), 1)
              ]),
              a("span", {
                class: ee(["crm-pill", `tone-${c(W)}`])
              }, d(g(W)) + "% · " + d(m(W)), 3)
            ]),
            a("div", xs, [
              (n(!0), o(D, null, q([{ id: W.left_id, tag: "Record A" }, { id: W.right_id, tag: "Record B" }], (H) => (n(), o("div", {
                key: H.id,
                class: "crm-merge-col"
              }, [
                a("div", Ms, [
                  a("span", Vs, d(p(Ee)($(H.id))), 1),
                  a("strong", null, d($(H.id)), 1),
                  a("span", As, d(H.tag), 1)
                ]),
                a("code", Ts, d(H.id), 1),
                a("dl", Ns, [
                  (n(!0), o(D, null, q(_(H.id), (J) => (n(), o("div", {
                    key: J.attr
                  }, [
                    a("dt", null, d(J.label), 1),
                    a("dd", null, d(J.value), 1)
                  ]))), 128)),
                  _(H.id).length ? A("", !0) : (n(), o("p", Ls, "No hydrated field values."))
                ])
              ]))), 128))
            ]),
            a("div", Es, [
              a("span", {
                class: ee(["crm-meter", `tone-${c(W)}`])
              }, [
                a("i", {
                  style: Ca({ width: g(W) + "%" })
                }, null, 4)
              ], 2),
              a("span", null, d(y(W)), 1),
              O[9] || (O[9] = a("span", { class: "crm-grow" }, null, -1)),
              a("button", {
                class: "crm-button primary",
                disabled: !e.canWrite,
                onClick: M
              }, [
                S(p(x), { icon: "tabler:external-link" }),
                O[8] || (O[8] = K("Resolve in inbox", -1))
              ], 8, Os)
            ])
          ]))), 128))
        ])) : A("", !0),
        a("p", Ds, [
          S(p(x), { icon: "tabler:info-circle" }),
          O[11] || (O[11] = K(" Decisions are recorded through the review inbox so the durable Block resumes correctly.", -1))
        ])
      ]))
    ]));
  }
}), Ps = ["data-route", "data-record-id"], qs = {
  key: 0,
  class: "crm-state full"
}, Ws = {
  key: 1,
  class: "crm-chooser full",
  "aria-label": "Create your CRM workspace"
}, Us = { class: "crm-chooser-card" }, zs = { class: "crm-chooser-mark" }, Ks = {
  key: 2,
  class: "crm-chooser full"
}, Ys = {
  key: 3,
  class: "crm-chooser full",
  role: "dialog",
  "aria-label": "Choose a CRM workspace"
}, Hs = { class: "crm-chooser-card" }, Gs = { class: "crm-chooser-mark" }, Qs = { class: "crm-chooser-list" }, Js = ["onClick"], Zs = { class: "crm-object-icon" }, Xs = {
  key: 4,
  class: "crm-state full error",
  role: "alert"
}, ei = { class: "crm-content" }, ti = {
  key: 2,
  class: "crm-state full",
  "data-test": "unresolved-record"
}, ai = {
  key: 5,
  class: "crm-state full",
  "data-test": "unknown-object"
}, ni = {
  key: 6,
  class: "crm-state full"
}, li = 300, ri = 2e3, oi = 3e4, si = /* @__PURE__ */ ie({
  __name: "CrmSurface",
  setup(e) {
    const s = pa(), t = ha(), l = T(null), r = T(!0), i = T(""), h = T(!1), k = T(!1), N = T(!0), $ = T(null), _ = T(""), g = T(0);
    let c, y = null, m, f = 0, M = Date.now();
    function E(U) {
      return U ? JSON.stringify([U.crm_id, U.workspace_label, U.can_write, U.objects, U.attributes, U.pipelines, U.views]) : "";
    }
    async function O() {
      const U = f;
      try {
        const I = await xt(ve.value);
        if (U !== f) return;
        if (Mt(I)) {
          h.value = !0, k.value = I.can_create, l.value = null, c?.();
          return;
        }
        if (E(I) === E(l.value)) return;
        l.value = I, N.value = I.can_write;
      } catch {
      }
    }
    async function W() {
      const U = f, I = l.value?.crm_id;
      if (!I) return;
      try {
        await Ha(I);
      } catch {
        return;
      }
      if (U !== f) return;
      g.value++;
      const Q = Date.now();
      Q - M < oi || (M = Q, O());
    }
    const H = vn(() => {
      W();
    }, { quietMs: li, maxWaitMs: ri }), J = /* @__PURE__ */ new Set(["review", "model"]), ne = T(null);
    me(() => s.value?.route, (U) => {
      const I = String(U ?? "").replace(/^\/+|\/+$/g, "");
      y && I !== y || (ne.value = I, y = null);
    });
    const Y = j(() => {
      const U = String(ne.value ?? s.value?.route ?? "").replace(/^\/+|\/+$/g, "");
      return U === s.value?.entryId ? "" : U;
    }), Z = j(() => Y.value.split("/").filter(Boolean)), z = j(() => J.has(Z.value[0]) ? Z.value[0] : "records"), V = j(() => z.value === "records" ? Z.value[0] ?? "" : ""), R = j(() => {
      const U = l.value?.objects || [];
      return z.value !== "records" || V.value === "" ? U[0] : U.find((I) => I.type === V.value);
    }), w = j(() => V.value !== "" && (l.value?.objects || []).length > 0 && !R.value ? V.value : ""), L = j(() => R.value !== void 0 && R.value.type === V.value ? Ka(Z.value) : { kind: "none" }), P = j(() => L.value.kind === "record" ? L.value.recordId : void 0), C = j(() => L.value.kind === "unresolvable" ? L.value.segment : ""), F = j(() => String(s.value?.entryId || "").trim() || String(s.value?.componentId || "").trim()), ve = j(() => _.value || F.value), Ce = j(() => l.value?.workspace_label || "");
    function re(U) {
      const I = U.replace(/^\//, "");
      y = I, s.value?.entryId || t("navigate", { route: I }), ne.value = I, m && clearTimeout(m), m = setTimeout(() => {
        y = null;
      }, 1e3);
    }
    async function X() {
      const U = ++f;
      r.value = !0, i.value = "", $.value = null, h.value = !1, c?.(), c = void 0;
      try {
        const I = await xt(ve.value);
        if (U !== f) return;
        if (Mt(I)) {
          h.value = !0, k.value = I.can_create, l.value = null;
          return;
        }
        l.value = I, N.value = I.can_write;
        const Q = Ct(`kickside.thread.${I.crm_id}`, () => H.signal()), fe = I.crm_id, Ie = Ct(`component.${fe}`, (Re) => {
          rn(Re, fe)?.event === "component.deleted" && je();
        });
        c = () => {
          Q(), Ie();
        };
      } catch (I) {
        if (U !== f) return;
        I instanceof Ya ? ($.value = I.candidates, l.value = null) : i.value = oe(I, "CRM could not be opened.");
      } finally {
        U === f && (r.value = !1);
      }
    }
    function je() {
      _.value = "", X();
    }
    function Se(U) {
      _.value = U.id, X();
    }
    function Fe(U) {
      U.crm_id !== l.value?.crm_id && (_.value = U.crm_id, X());
    }
    return De(X), Ot(() => {
      f++, c?.(), H.cancel(), m && clearTimeout(m);
    }), (U, I) => (n(), o("main", {
      class: "crm-app",
      "data-route": Y.value,
      "data-record-id": P.value || ""
    }, [
      r.value ? (n(), o("div", qs, [
        S(p(x), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        I[4] || (I[4] = K(" Opening CRM…", -1))
      ])) : h.value && k.value ? (n(), o("section", Ws, [
        a("div", Us, [
          a("span", zs, [
            S(p(x), {
              icon: "tabler:address-book",
              "aria-hidden": "true"
            })
          ]),
          I[5] || (I[5] = a("h1", null, "Create your CRM", -1)),
          I[6] || (I[6] = a("p", null, "Start with one workspace. Its objects, fields, and pipelines stay configuration-driven.", -1)),
          S(an, {
            mode: "initial",
            onCreated: Se
          })
        ])
      ])) : h.value ? (n(), o("section", Ks, [
        S(dn, {
          icon: "tabler:address-book",
          title: "No CRM workspace is available",
          hint: "An administrator can create a CRM workspace and share it with you."
        })
      ])) : $.value ? (n(), o("section", Ys, [
        a("div", Hs, [
          a("span", Gs, [
            S(p(x), {
              icon: "tabler:versions",
              "aria-hidden": "true"
            })
          ]),
          I[7] || (I[7] = a("h1", null, "Choose a workspace", -1)),
          I[8] || (I[8] = a("p", null, "You can reach more than one CRM. Pick which one to open.", -1)),
          a("div", Qs, [
            (n(!0), o(D, null, q($.value, (Q) => (n(), o("button", {
              key: Q.crm_id,
              onClick: (fe) => Fe(Q)
            }, [
              a("span", Zs, [
                S(p(x), {
                  icon: "tabler:address-book",
                  "aria-hidden": "true"
                })
              ]),
              a("span", null, [
                a("strong", null, d(Q.label), 1),
                a("small", null, d(Q.component_id), 1)
              ]),
              S(p(x), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ], 8, Js))), 128))
          ])
        ])
      ])) : i.value || !l.value ? (n(), o("div", Xs, [
        S(p(x), { icon: "tabler:alert-circle" }),
        a("div", null, [
          I[9] || (I[9] = a("strong", null, "CRM could not open", -1)),
          a("span", null, d(i.value || "No CRM data was returned."), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: X
        }, "Try again")
      ])) : (n(), o(D, { key: 5 }, [
        S(wn, {
          "crm-id": l.value.crm_id,
          objects: l.value.objects,
          "active-object": R.value?.type,
          "active-surface": z.value,
          "workspace-label": Ce.value,
          "can-write": N.value,
          revision: g.value,
          onNavigate: re
        }, null, 8, ["crm-id", "objects", "active-object", "active-surface", "workspace-label", "can-write", "revision"]),
        a("section", ei, [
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
            onChanged: I[0] || (I[0] = (Q) => l.value = Q),
            onDeleted: je
          }, null, 8, ["crm-id", "initial", "can-write", "can-delete"])) : R.value && C.value ? (n(), o("div", ti, [
            S(p(x), { icon: "tabler:file-off" }),
            a("div", null, [
              I[10] || (I[10] = a("strong", null, "Record not found", -1)),
              a("span", null, "This address does not name a record in " + d(R.value.label) + ".", 1)
            ]),
            a("button", {
              class: "crm-button",
              onClick: I[1] || (I[1] = (Q) => re(R.value.type))
            }, "Back to " + d(R.value.label), 1)
          ])) : R.value && P.value ? (n(), te(hs, {
            key: P.value,
            "crm-id": l.value.crm_id,
            "record-id": P.value,
            object: R.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": N.value,
            revision: g.value,
            onBack: I[2] || (I[2] = (Q) => re(R.value.type)),
            onNavigate: re
          }, null, 8, ["crm-id", "record-id", "object", "objects", "attributes", "can-write", "revision"])) : R.value ? (n(), te(Ur, {
            key: R.value.type,
            "crm-id": l.value.crm_id,
            object: R.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            pipelines: l.value.pipelines,
            views: l.value.views,
            "can-write": N.value,
            revision: g.value,
            onNavigate: re
          }, null, 8, ["crm-id", "object", "objects", "attributes", "pipelines", "views", "can-write", "revision"])) : w.value ? (n(), o("div", ai, [
            S(p(x), { icon: "tabler:category-off" }),
            a("div", null, [
              I[11] || (I[11] = a("strong", null, "Not found", -1)),
              a("span", null, "This CRM has nothing called “" + d(w.value) + "”.", 1)
            ]),
            l.value.objects[0] ? (n(), o("button", {
              key: 0,
              class: "crm-button",
              onClick: I[3] || (I[3] = (Q) => re(l.value.objects[0].type))
            }, "Back to " + d(l.value.objects[0].label), 1)) : A("", !0)
          ])) : (n(), o("div", ni, [
            S(p(x), { icon: "tabler:category-off" }),
            I[12] || (I[12] = a("div", null, [
              a("strong", null, "No CRM objects"),
              a("span", null, "Define objects in System settings under CRM to begin.")
            ], -1))
          ]))
        ])
      ], 64))
    ], 8, Ps));
  }
}), pi = {
  rootComponent: si,
  plugins: [ga]
};
export {
  pi as mountConfig
};
//# sourceMappingURL=surface-mount-DHkmWUdy.js.map

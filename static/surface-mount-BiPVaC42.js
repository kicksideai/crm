import { u as Da, a as Fa, P as Ba } from "./wc-runtime-Be-ICKk2.js";
import { defineComponent as ce, ref as L, computed as g, watch as de, onMounted as Fe, openBlock as n, createElementBlock as s, createElementVNode as a, createVNode as x, unref as b, createTextVNode as H, toDisplayString as d, Fragment as W, renderList as Y, normalizeClass as te, createCommentVNode as R, createBlock as le, withDirectives as Qe, vModelSelect as Pa, withKeys as ut, withModifiers as et, vModelText as dt, useId as gt, reactive as Ua, withCtx as Qt, onBeforeUnmount as Jt, resolveDynamicComponent as Xt, normalizeStyle as Wa } from "vue";
import { Icon as T } from "@iconify/vue";
import { host as ne, loadByTagName as qa, api as Dt, on as Ka } from "@wippy-fe/proxy";
import { c as Zt, a as ea, r as kt, t as tt, f as xe, d as _t, s as Je, e as be, h as ie, g as Le, o as Re, i as Ya, j as za, O as Ft, k as Oe, l as Bt, n as Ga, p as Ha, q as Pt, w as Qa, u as $t, v as wt, x as ta, y as aa, z as Ja, A as Xa, B as Za, C as en, D as tn, E as ge, F as Ce, G as Ee, H as He, I as an, J as nn, K as Ut, L as vt, m as re, M as Wt, N as Ie, P as ln, Q as Xe, R as sn, S as rn, T as Ze, U as on, V as cn, W as un, X as qt, Y as dn, Z as vn, _ as mn, $ as na, a0 as Ct, a1 as fn, a2 as bn, a3 as yn, a4 as pn, a5 as hn, b as Kt, a6 as Yt, a7 as gn, a8 as kn } from "./crm-api-B9AQTeRo.js";
import { _ as _n } from "./RecordPickerControl.vue_vue_type_script_setup_true_lang-gclVfqUf.js";
import { s as $n, _ as wn } from "./CrmSettings.vue_vue_type_script_setup_true_lang-DuzRg2Nw.js";
import { c as Cn, a as jn, r as Sn } from "./model-COKQFUj6.js";
import { _ as xn } from "./CrmCreate.vue_vue_type_script_setup_true_lang-DwR5ZdoX.js";
function In(e, r) {
  let t, l = 0;
  function o() {
    t = void 0, l = 0, e();
  }
  return {
    signal() {
      const i = Date.now();
      t ? clearTimeout(t) : l = i + r.maxWaitMs, t = setTimeout(o, Math.max(0, Math.min(r.quietMs, l - i)));
    },
    cancel() {
      t && clearTimeout(t), t = void 0, l = 0;
    }
  };
}
const Rn = { class: "crm-rail" }, Mn = { class: "crm-brand" }, Nn = { class: "crm-brand-mark" }, Tn = { class: "crm-rail-scope" }, An = {
  class: "crm-rail-nav",
  "aria-label": "CRM objects"
}, Vn = ["onClick"], Ln = {
  key: 0,
  class: "crm-rail-count"
}, On = {
  class: "crm-rail-nav",
  "aria-label": "CRM queues"
}, En = {
  key: 0,
  class: "crm-rail-badge"
}, Dn = {
  class: "crm-rail-nav",
  "aria-label": "CRM data model"
}, Fn = /* @__PURE__ */ ce({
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
  setup(e, { emit: r }) {
    const t = e, l = r, o = L({}), i = L(0), p = g(() => t.activeSurface || "records");
    function I(y) {
      return y >= 1e3 ? `${(y / 1e3).toFixed(y >= 1e4 ? 0 : 1)}k` : String(y);
    }
    async function C() {
      const y = await Promise.all(t.objects.map(async ($) => {
        try {
          return [$.type, await Zt(t.crmId, $.type)];
        } catch {
          return null;
        }
      })), m = {};
      for (const $ of y) $ && (m[$[0]] = $[1]);
      o.value = m;
    }
    async function f() {
      try {
        i.value = (await ea(t.crmId, { limit: 1 })).total;
      } catch {
        i.value = 0;
      }
    }
    function N() {
      C(), f();
    }
    return de(() => [t.crmId, t.objects, t.revision], N), Fe(N), (y, m) => (n(), s("aside", Rn, [
      a("div", Mn, [
        a("span", Nn, [
          x(b(T), {
            icon: "tabler:address-book",
            "aria-hidden": "true"
          })
        ]),
        m[3] || (m[3] = a("div", { class: "crm-brand-text" }, [
          a("strong", null, "CRM"),
          a("small", null, "Workbench")
        ], -1))
      ]),
      a("div", Tn, [
        a("span", null, [
          m[4] || (m[4] = H("Workspace ", -1)),
          a("strong", null, d(e.workspaceLabel || "CRM"), 1)
        ])
      ]),
      m[8] || (m[8] = a("div", { class: "crm-rail-label" }, "Objects", -1)),
      a("nav", An, [
        (n(!0), s(W, null, Y(e.objects, ($) => (n(), s("button", {
          key: $.type,
          class: te({ active: p.value === "records" && e.activeObject === $.type }),
          onClick: (_) => l("navigate", $.type)
        }, [
          x(b(T), {
            icon: $.icon || "tabler:category",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          a("span", null, d($.label || $.type), 1),
          o.value[$.type] !== void 0 ? (n(), s("b", Ln, d(I(o.value[$.type])), 1)) : R("", !0)
        ], 10, Vn))), 128)),
        e.canWrite ? (n(), s("button", {
          key: 0,
          class: "crm-rail-add",
          onClick: m[0] || (m[0] = ($) => l("navigate", "model"))
        }, [
          x(b(T), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          m[5] || (m[5] = a("span", null, "New object", -1))
        ])) : R("", !0)
      ]),
      m[9] || (m[9] = a("div", { class: "crm-rail-label" }, "Queues", -1)),
      a("nav", On, [
        a("button", {
          class: te({ active: p.value === "review" }),
          onClick: m[1] || (m[1] = ($) => l("navigate", "review"))
        }, [
          x(b(T), {
            icon: "tabler:git-merge",
            "aria-hidden": "true"
          }),
          m[6] || (m[6] = a("span", null, "Needs review", -1)),
          i.value ? (n(), s("b", En, d(i.value), 1)) : R("", !0)
        ], 2)
      ]),
      m[10] || (m[10] = a("div", { class: "crm-rail-label" }, "Model", -1)),
      a("nav", Dn, [
        a("button", {
          class: te({ active: p.value === "model" }),
          onClick: m[2] || (m[2] = ($) => l("navigate", "model"))
        }, [
          x(b(T), {
            icon: "tabler:table-options",
            "aria-hidden": "true"
          }),
          m[7] || (m[7] = a("span", null, "Objects & fields", -1))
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
function Ke(e) {
  return `${e.kind}\0${e.type}\0${e.id}`;
}
function Bn(e) {
  return { kind: e.kind, type: e.type, id: e.id };
}
function mt(e, r, t, l, o) {
  return {
    type: e,
    body: {
      record_id: r,
      object_type: t,
      attr: l.attr,
      reference: Bn(o),
      ...l.config?.relation ? { relation: l.config.relation } : {}
    }
  };
}
function ft(e, r) {
  const t = /* @__PURE__ */ new Map(), l = new Set(e.filter((i) => i.data_type === "relation").map((i) => i.attr)), o = {};
  for (const [i, p] of Object.entries(r))
    l.has(i) ? t.set(i, kt(p)) : o[i] = p;
  for (const i of l) t.has(i) || t.set(i, []);
  return { scalars: o, relations: t };
}
function Pn(e, r, t, l) {
  const o = ft(t, l), i = [{ type: je.recordCreated, body: { record_id: e, object_type: r, values: o.scalars } }];
  for (const p of t)
    if (p.data_type === "relation")
      for (const I of o.relations.get(p.attr) || [])
        i.push(mt(je.relationLinked, e, r, p, I));
  return i;
}
function Un(e, r, t, l, o) {
  const i = ft(t, l), p = ft(t, o), I = {}, C = [], f = /* @__PURE__ */ new Set([...Object.keys(i.scalars), ...Object.keys(p.scalars)]);
  for (const y of f)
    JSON.stringify(i.scalars[y]) !== JSON.stringify(p.scalars[y]) && (p.scalars[y] === void 0 ? C.push(y) : I[y] = p.scalars[y]);
  const N = [];
  (Object.keys(I).length || C.length) && N.push({
    type: je.recordUpdated,
    body: { record_id: e, object_type: r, ...Object.keys(I).length ? { set: I } : {}, ...C.length ? { unset: C } : {} }
  });
  for (const y of t) {
    if (y.data_type !== "relation") continue;
    const m = i.relations.get(y.attr) || [], $ = p.relations.get(y.attr) || [], _ = new Set(m.map(Ke)), h = new Set($.map(Ke));
    for (const A of m)
      h.has(Ke(A)) || N.push(mt(je.relationUnlinked, e, r, y, A));
    for (const A of $)
      _.has(Ke(A)) || N.push(mt(je.relationLinked, e, r, y, A));
  }
  return N;
}
const ke = "$age", _e = "$last_activity", bt = [
  { key: ke, label: "Age" },
  { key: _e, label: "Last activity" }
], Wn = 6, qn = 30, Kn = 864e5, Yn = {
  stage: ["stage", "deal_stage", "dealstage", "pipeline_stage"],
  owner: ["owner", "owner_name", "deal_owner", "account_owner"],
  created: ["created", "created_at", "created_date", "create_date", "createdate"],
  next_step: ["next_step", "next_steps"],
  tech_stack: ["tech_stack", "technology_stack", "technologies"]
};
function zn(e, r) {
  return r.includes(be(e.label || "")) || r.includes(be(e.attr));
}
function Gn(e, r) {
  if (e.data_type !== "select" || !r) return !1;
  const t = new Set(Je(r).flatMap((o) => [be(o.stage_id), be(o.label)])), l = (e.config?.choices || []).map(Hn);
  return l.length > 0 && l.every((o) => t.has(be(o)));
}
function Hn(e) {
  return String(typeof e == "object" && e !== null ? e.value ?? "" : e ?? "");
}
function yt(e, r, t) {
  const l = r.filter((f) => _t(f) !== "hidden"), o = l.find((f) => xe(f).role === e);
  if (o) return o;
  const i = l.filter((f) => !xe(f).role || xe(f).role === "subtitle");
  if (e === "amount") return i.find((f) => f.data_type === "currency");
  if (e === "stage") {
    const f = i.find((N) => Gn(N, t));
    if (f) return f;
  }
  const p = Yn[e] || [], C = (e === "created" ? i.filter((f) => f.data_type === "date" || f.data_type === "datetime") : i).find((f) => zn(f, p));
  return C || e !== "owner" ? C : i.find((f) => f.data_type === "relation" && f.config?.target?.kind === "principal");
}
function Qn(e, r) {
  const t = tt(e), l = t ? [t.attr] : [], o = e.filter((i) => xe(i).list !== !1);
  if (r) {
    const i = (p) => {
      const I = yt(p, o, r);
      I && !l.includes(I.attr) && l.push(I.attr);
    };
    return i("stage"), i("amount"), i("owner"), l.push(ke, _e), i("next_step"), i("tech_stack"), l;
  }
  for (const i of o) {
    if (l.length >= Wn) break;
    _t(i) === "main" && !l.includes(i.attr) && l.push(i.attr);
  }
  return l;
}
function Ye(e, r) {
  return bt.find((t) => t.key === e)?.label || r.find((t) => t.attr === e)?.label || ie(e);
}
function la(e, r) {
  const t = r ? e.values[r.attr] : void 0;
  return typeof t == "string" && t ? t : e.created_at || "";
}
function sa(e, r = Date.now()) {
  const t = e ? new Date(e).getTime() : Number.NaN;
  return Number.isNaN(t) ? null : Math.max(0, Math.floor((r - t) / Kn));
}
const ze = (e, r) => `${e} ${r}${e === 1 ? "" : "s"}`;
function ra(e, r = Date.now()) {
  const t = sa(e, r);
  return t === null ? "" : t === 0 ? "Today" : t < 14 ? ze(t, "day") : t < 60 ? ze(Math.floor(t / 7), "week") : t < 730 ? ze(Math.floor(t / 30.44), "month") : ze(Math.floor(t / 365.25), "year");
}
function Jn(e, r = Date.now()) {
  const t = ra(e, r);
  return !t || t === "Today" ? t : `${t} ago`;
}
function oa(e) {
  const r = Number(e?.stale_after_days);
  return Number.isFinite(r) && r > 0 ? r : qn;
}
function Xn(e, r) {
  return r.some((t) => t.terminal !== void 0 || t.won !== void 0) ? e.terminal === !0 || e.won !== void 0 : [e.stage_id, e.label].some((t) => be(t).split("_").some((l) => ["won", "lost", "closed"].includes(l)));
}
function Zn(e, r, t, l, o = Date.now()) {
  if (!r || !t) return !1;
  const i = Je(r), p = be(String(e.values[t.attr] ?? "")), I = i.find((f) => be(f.stage_id) === p || be(f.label) === p);
  if (!I || Xn(I, i)) return !1;
  const C = sa(e.last_activity_at || la(e, l), o);
  return C !== null && C >= oa(r);
}
function el(e) {
  return e.includes(ke) || e.includes(_e);
}
const tl = { class: "crm-reference-input" }, al = {
  key: 0,
  class: "crm-reference-values",
  "aria-label": "Selected references"
}, nl = ["aria-label", "onClick"], ll = {
  key: 2,
  class: "crm-reference-compose"
}, sl = ["disabled"], rl = ["value"], ol = ["disabled", "placeholder", "aria-label", "onKeyup"], il = ["disabled"], ia = /* @__PURE__ */ ce({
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
  setup(e, { emit: r }) {
    const t = e, l = r, o = g(() => kt(t.modelValue)), i = L(""), p = L(""), I = g(() => t.target.kind === "principal" ? t.target.kinds || [] : []), C = g(() => t.target.kind === "component" ? String(t.target.class || "") : ""), f = g(() => C.value || p.value || I.value[0] || "");
    function N(_) {
      if (t.cardinality === "many") {
        const h = o.value.filter((A) => !(A.kind === _.kind && A.type === _.type && A.id === _.id));
        l("update:modelValue", [...h, _]);
      } else l("update:modelValue", _);
    }
    function y(_) {
      if (!_) {
        t.cardinality === "one" && l("update:modelValue", void 0);
        return;
      }
      const h = String(t.target.object_type || _.object_type);
      N({ kind: "record", type: h, id: _.record_id, label: Le(_, Re(t.attributes || [], h)) });
    }
    function m() {
      const _ = i.value.trim(), h = f.value.trim();
      !_ || !h || t.target.kind === "record" || (N({ kind: t.target.kind, type: h, id: _ }), i.value = "");
    }
    function $(_) {
      const h = o.value.filter((A, q) => q !== _);
      l("update:modelValue", t.cardinality === "many" ? h : void 0);
    }
    return (_, h) => (n(), s("div", tl, [
      o.value.length ? (n(), s("div", al, [
        (n(!0), s(W, null, Y(o.value, (A, q) => (n(), s("span", {
          key: `${A.kind}:${A.type}:${A.id}`,
          class: "crm-reference-chip"
        }, [
          a("span", null, d(A.label || b(ie)(A.id)), 1),
          a("small", null, d(b(ie)(A.type)), 1),
          e.disabled ? R("", !0) : (n(), s("button", {
            key: 0,
            type: "button",
            "aria-label": `Remove ${A.label || A.id}`,
            onClick: (F) => $(q)
          }, [
            x(b(T), { icon: "tabler:x" })
          ], 8, nl))
        ]))), 128))
      ])) : R("", !0),
      e.target.kind === "record" && (e.cardinality === "many" || !o.value.length) ? (n(), le(_n, {
        key: 1,
        "crm-id": e.crmId,
        "object-type": e.target.object_type,
        attributes: e.attributes,
        disabled: e.disabled,
        "model-value": e.cardinality === "one" ? o.value[0]?.id : "",
        placeholder: `Search ${b(ie)(e.target.object_type || "records")}…`,
        onSelect: y
      }, null, 8, ["crm-id", "object-type", "attributes", "disabled", "model-value", "placeholder"])) : e.target.kind !== "record" && (e.cardinality === "many" || !o.value.length) ? (n(), s("div", ll, [
        e.target.kind === "principal" && I.value.length > 1 ? Qe((n(), s("select", {
          key: 0,
          "onUpdate:modelValue": h[0] || (h[0] = (A) => p.value = A),
          class: "crm-input",
          disabled: e.disabled,
          "aria-label": "Principal type"
        }, [
          h[2] || (h[2] = a("option", { value: "" }, "Choose type…", -1)),
          (n(!0), s(W, null, Y(I.value, (A) => (n(), s("option", {
            key: A,
            value: A
          }, d(b(ie)(A)), 9, rl))), 128))
        ], 8, sl)), [
          [Pa, p.value]
        ]) : R("", !0),
        Qe(a("input", {
          "onUpdate:modelValue": h[1] || (h[1] = (A) => i.value = A),
          class: "crm-input",
          disabled: e.disabled,
          placeholder: e.target.kind === "component" ? "Component ID" : "Directory ID",
          "aria-label": e.target.kind === "component" ? "Component ID" : "Directory ID",
          onKeyup: ut(et(m, ["prevent"]), ["enter"])
        }, null, 40, ol), [
          [dt, i.value]
        ]),
        a("button", {
          type: "button",
          class: "crm-button",
          disabled: e.disabled || !i.value.trim() || !f.value,
          onClick: m
        }, [
          x(b(T), { icon: "tabler:plus" }),
          h[3] || (h[3] = H("Add", -1))
        ], 8, il)
      ])) : R("", !0)
    ]));
  }
}), cl = { class: "crm-filterbar" }, ul = ["aria-expanded", "aria-controls"], dl = {
  key: 0,
  class: "crm-filter-count"
}, vl = ["id"], ml = {
  key: 0,
  class: "crm-filter-empty"
}, fl = ["value", "onChange"], bl = ["value"], yl = ["value", "onChange"], pl = ["value"], hl = {
  key: 0,
  class: "crm-filter-novalue"
}, gl = ["value", "onChange"], kl = ["value", "onChange"], _l = ["value"], $l = ["onChange"], wl = ["value", "selected"], Cl = ["type", "value", "onInput"], jl = ["type", "value", "onInput"], Sl = ["type", "value", "onInput"], xl = ["onClick"], Il = { class: "crm-filter-actions" }, Rl = { class: "crm-filter-chips" }, Ml = ["onClick"], Nl = { class: "crm-filter-chip-field" }, Tl = { class: "crm-filter-chip-op" }, Al = {
  key: 0,
  class: "crm-filter-chip-value"
}, Vl = /* @__PURE__ */ ce({
  __name: "CrmFilterBar",
  props: {
    crmId: {},
    fields: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: r }) {
    const t = e, l = r, o = L(!1), i = gt(), p = g(() => Ya(t.fields)), I = g(() => t.modelValue.filter(za)), C = g(() => I.value.length);
    function f(O) {
      return Bt(t.fields, O.attr);
    }
    function N(O) {
      return Ga(f(O)?.data_type || "text");
    }
    function y(O) {
      return f(O)?.config?.choices || [];
    }
    function m(O) {
      return Array.isArray(O) ? O.map(String) : [];
    }
    function $(O) {
      return Ha(O, f(O));
    }
    function _(O) {
      const E = f(O)?.data_type || "text", w = Ft[O.op].arity;
      return w === "none" ? "none" : E === "boolean" ? "bool" : E === "select" || E === "multi_select" ? w === "list" ? "choices-multi" : "choices-single" : E === "relation" ? "relation" : E === "number" || E === "currency" ? w === "two" ? "number-range" : "number" : E === "date" ? w === "two" ? "date-range" : "date" : "text";
    }
    function h(O) {
      l("update:modelValue", O);
    }
    function A(O, E) {
      h(t.modelValue.map((w) => w.id === O ? { ...w, ...E } : w));
    }
    function q(O, E) {
      const w = Bt(t.fields, E);
      if (!w) return;
      const D = Pt(w);
      h(t.modelValue.map((B) => B.id === O ? { ...D, id: O } : B));
    }
    function F(O, E) {
      const w = t.modelValue.find((D) => D.id === O);
      w && A(O, Qa(w, E, f(w)));
    }
    function S(O, E) {
      A(O, { value: E });
    }
    function j(O, E) {
      A(O, { value2: E });
    }
    function k(O, E) {
      const w = E.target;
      A(O, { value: [...w.selectedOptions].map((D) => D.value) });
    }
    function P() {
      const O = p.value[0];
      O && (h([...t.modelValue, Pt(O)]), o.value = !0);
    }
    function J(O) {
      h(t.modelValue.filter((E) => E.id !== O));
    }
    function z() {
      h([]);
    }
    function Z(O, E) {
      O.currentTarget.contains(O.relatedTarget) || E();
    }
    return (O, E) => (n(), s("div", cl, [
      a("div", {
        class: "crm-filter-add",
        onFocusout: E[1] || (E[1] = (w) => Z(w, () => o.value = !1))
      }, [
        a("button", {
          class: te(["crm-button", { active: o.value || C.value > 0 }]),
          "aria-expanded": o.value,
          "aria-controls": b(i),
          onClick: E[0] || (E[0] = (w) => o.value = !o.value)
        }, [
          x(b(T), { icon: "tabler:filter" }),
          E[2] || (E[2] = H("Filter", -1)),
          C.value ? (n(), s("b", dl, d(C.value), 1)) : R("", !0)
        ], 10, ul),
        o.value ? (n(), s("div", {
          key: 0,
          id: b(i),
          class: "crm-filter-menu",
          role: "group",
          "aria-label": "Filter conditions"
        }, [
          e.modelValue.length ? R("", !0) : (n(), s("div", ml, "No conditions yet.")),
          (n(!0), s(W, null, Y(e.modelValue, (w) => (n(), s("div", {
            key: w.id,
            class: "crm-filter-row"
          }, [
            a("select", {
              class: "crm-input",
              value: w.attr,
              "aria-label": "Filter field",
              onChange: (D) => q(w.id, D.target.value)
            }, [
              (n(!0), s(W, null, Y(p.value, (D) => (n(), s("option", {
                key: D.attr,
                value: D.attr
              }, d(D.label || b(ie)(D.attr)), 9, bl))), 128))
            ], 40, fl),
            a("select", {
              class: "crm-input",
              value: w.op,
              "aria-label": "Filter operator",
              onChange: (D) => F(w.id, D.target.value)
            }, [
              (n(!0), s(W, null, Y(N(w), (D) => (n(), s("option", {
                key: D,
                value: D
              }, d(b(Ft)[D].label), 9, pl))), 128))
            ], 40, yl),
            _(w) === "none" ? (n(), s("span", hl)) : _(w) === "bool" ? (n(), s("select", {
              key: 1,
              class: "crm-input",
              value: String(w.value === !0),
              "aria-label": "Filter value",
              onChange: (D) => S(w.id, D.target.value === "true")
            }, [...E[3] || (E[3] = [
              a("option", { value: "true" }, "Yes", -1),
              a("option", { value: "false" }, "No", -1)
            ])], 40, gl)) : _(w) === "choices-single" ? (n(), s("select", {
              key: 2,
              class: "crm-input",
              value: String(w.value ?? ""),
              "aria-label": "Filter value",
              onChange: (D) => S(w.id, D.target.value)
            }, [
              E[4] || (E[4] = a("option", {
                value: "",
                disabled: ""
              }, "Select…", -1)),
              (n(!0), s(W, null, Y(y(w), (D) => (n(), s("option", {
                key: D,
                value: D
              }, d(D), 9, _l))), 128))
            ], 40, kl)) : _(w) === "choices-multi" ? (n(), s("select", {
              key: 3,
              class: "crm-input crm-multi",
              multiple: "",
              "aria-label": "Filter values",
              onChange: (D) => k(w.id, D)
            }, [
              (n(!0), s(W, null, Y(y(w), (D) => (n(), s("option", {
                key: D,
                value: D,
                selected: m(w.value).includes(D)
              }, d(D), 9, wl))), 128))
            ], 40, $l)) : _(w) === "relation" && b(Oe)(f(w)) ? (n(), le(ia, {
              key: 4,
              class: "crm-filter-relation",
              "crm-id": e.crmId,
              target: b(Oe)(f(w)),
              cardinality: "one",
              "model-value": w.value,
              attributes: e.fields,
              "onUpdate:modelValue": (D) => S(w.id, D ?? "")
            }, null, 8, ["crm-id", "target", "model-value", "attributes", "onUpdate:modelValue"])) : _(w) === "number-range" || _(w) === "date-range" ? (n(), s(W, { key: 5 }, [
              a("input", {
                class: "crm-input",
                type: _(w) === "date-range" ? "date" : "number",
                value: w.value ?? "",
                "aria-label": "Filter range start",
                onInput: (D) => S(w.id, D.target.value)
              }, null, 40, Cl),
              E[5] || (E[5] = a("span", { class: "crm-filter-dash" }, "–", -1)),
              a("input", {
                class: "crm-input",
                type: _(w) === "date-range" ? "date" : "number",
                value: w.value2 ?? "",
                "aria-label": "Filter range end",
                onInput: (D) => j(w.id, D.target.value)
              }, null, 40, jl)
            ], 64)) : (n(), s("input", {
              key: 6,
              class: "crm-input",
              type: _(w) === "number" ? "number" : _(w) === "date" ? "date" : "text",
              value: w.value ?? "",
              placeholder: "Value",
              "aria-label": "Filter value",
              onInput: (D) => S(w.id, D.target.value)
            }, null, 40, Sl)),
            a("button", {
              class: "crm-icon-button danger",
              title: "Remove condition",
              "aria-label": "Remove condition",
              onClick: (D) => J(w.id)
            }, [
              x(b(T), { icon: "tabler:x" })
            ], 8, xl)
          ]))), 128)),
          a("div", Il, [
            a("button", {
              class: "crm-button",
              onClick: P
            }, [
              x(b(T), { icon: "tabler:plus" }),
              E[6] || (E[6] = H("Add condition", -1))
            ]),
            e.modelValue.length ? (n(), s("button", {
              key: 0,
              class: "crm-button danger-text",
              onClick: z
            }, "Clear all")) : R("", !0)
          ])
        ], 8, vl)) : R("", !0)
      ], 32),
      a("div", Rl, [
        (n(!0), s(W, null, Y(I.value, (w) => (n(), s("button", {
          key: w.id,
          class: "crm-filter-chip",
          onClick: (D) => J(w.id)
        }, [
          a("span", Nl, d($(w).field), 1),
          a("span", Tl, d($(w).op), 1),
          $(w).value ? (n(), s("span", Al, d($(w).value), 1)) : R("", !0),
          x(b(T), { icon: "tabler:x" })
        ], 8, Ml))), 128))
      ])
    ]));
  }
}), Ll = {
  key: 0,
  class: "crm-rels"
}, Ol = ["href"], El = ["onClick"], Dl = {
  key: 2,
  class: "crm-rel plain"
}, Fl = {
  key: 1,
  class: "crm-muted"
}, Bl = {
  key: 1,
  class: "crm-muted",
  "aria-hidden": "true"
}, Pl = {
  key: 2,
  class: "crm-struct"
}, Ul = { class: "crm-struct-grid" }, Wl = {
  key: 0,
  class: "crm-flag"
}, ql = {
  key: 1,
  class: "crm-flag-blank",
  "aria-hidden": "true"
}, Kl = {
  key: 4,
  class: "crm-chips"
}, Yl = ["href"], zl = ["href"], De = /* @__PURE__ */ ce({
  __name: "ValueDisplay",
  props: {
    value: { type: [String, Number, Boolean, null, Array, Object], default: void 0 },
    attribute: { default: void 0 },
    compact: { type: Boolean },
    names: { default: void 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: r }) {
    const t = e, l = r, o = g(() => t.attribute?.data_type === "relation"), i = g(() => o.value ? $t(t.value, t.names, Oe(t.attribute)) : []), p = g(() => t.attribute?.data_type === "boolean"), I = g(() => wt(t.value, t.attribute)), C = g(() => Array.isArray(t.value) && t.value.every(($) => $ === null || typeof $ != "object")), f = g(() => ta(t.value, t.attribute)), N = g(() => f.value ? aa(t.value) : []), y = g(() => {
      const $ = `${N.value.length} field${N.value.length === 1 ? "" : "s"}`, _ = t.attribute?.label?.trim();
      return _ ? `${_} — ${$}` : $;
    }), m = g(() => (!o.value && C.value ? t.value : t.attribute?.data_type === "select" && t.value ? [t.value] : []).map((_) => ({ key: String(_), label: Ja(_) })));
    return ($, _) => o.value ? (n(), s("span", Ll, [
      i.value.length ? (n(!0), s(W, { key: 0 }, Y(i.value, (h) => (n(), s(W, {
        key: `${h.kind}:${h.type}:${h.id}`
      }, [
        h.href ? (n(), s("a", {
          key: 0,
          class: "crm-rel",
          href: h.href,
          target: "_blank",
          rel: "noopener"
        }, d(h.label), 9, Ol)) : h.route ? (n(), s("button", {
          key: 1,
          type: "button",
          class: "crm-rel",
          onClick: et((A) => l("navigate", h.route), ["stop"])
        }, d(h.label), 9, El)) : (n(), s("span", Dl, d(h.label), 1))
      ], 64))), 128)) : (n(), s("span", Fl, "—"))
    ])) : f.value && e.compact ? (n(), s("span", Bl, "—")) : f.value ? (n(), s("details", Pl, [
      a("summary", null, d(y.value), 1),
      a("dl", Ul, [
        (n(!0), s(W, null, Y(N.value, (h) => (n(), s("div", {
          key: h.label
        }, [
          a("dt", null, d(h.label), 1),
          a("dd", null, d(h.text), 1)
        ]))), 128))
      ])
    ])) : p.value && e.compact ? (n(), s(W, { key: 3 }, [
      e.value === !0 ? (n(), s("span", Wl, d(e.attribute?.label || "Yes"), 1)) : (n(), s("span", ql))
    ], 64)) : m.value.length ? (n(), s("span", Kl, [
      (n(!0), s(W, null, Y(m.value, (h) => (n(), s("span", {
        key: h.key,
        class: "crm-chip"
      }, d(h.label), 1))), 128))
    ])) : e.attribute?.data_type === "email" && e.value ? (n(), s("a", {
      key: 5,
      class: "crm-link",
      href: `mailto:${e.value}`
    }, d(I.value), 9, Yl)) : e.attribute?.data_type === "url" && e.value ? (n(), s("a", {
      key: 6,
      class: "crm-link",
      href: String(e.value),
      target: "_blank",
      rel: "noopener"
    }, d(I.value), 9, zl)) : p.value && typeof e.value == "boolean" ? (n(), s("span", {
      key: 7,
      class: te(["crm-boolean", { on: e.value === !0 }])
    }, [
      _[0] || (_[0] = a("span", null, null, -1)),
      H(d(I.value), 1)
    ], 2)) : (n(), s("span", {
      key: 8,
      class: te({ "crm-muted": I.value === "—", "crm-value-compact": e.compact })
    }, d(I.value), 3));
  }
}), Gl = { class: "crm-field" }, Hl = { class: "crm-field-label" }, Ql = {
  key: 0,
  "aria-label": "required"
}, Jl = {
  key: 0,
  class: "crm-field-help"
}, Xl = ["value", "disabled"], Zl = ["value"], es = ["value", "disabled"], ts = ["value"], as = {
  key: 3,
  class: "crm-switch"
}, ns = ["checked", "disabled"], ls = {
  key: 5,
  class: "crm-inline-error",
  role: "alert"
}, ss = ["type", "value", "required", "min", "max", "minlength", "maxlength", "pattern", "disabled"], rs = /* @__PURE__ */ ce({
  __name: "FieldInput",
  props: {
    crmId: {},
    attribute: {},
    attributes: {},
    modelValue: { type: [String, Number, Boolean, null, Array, Object] },
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: r }) {
    const t = e, l = r, o = g(() => t.attribute.config || {});
    function i(N) {
      const y = N.target;
      t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? l("update:modelValue", y.value === "" ? void 0 : Number(y.value)) : t.attribute.data_type === "datetime" ? l("update:modelValue", y.value === "" ? void 0 : `${y.value}:00`) : l("update:modelValue", y.value);
    }
    function p(N) {
      const y = N.target;
      l("update:modelValue", [...y.selectedOptions].map((m) => m.value));
    }
    const I = g(() => Oe(t.attribute)), C = g(() => t.attribute.data_type === "email" ? "email" : t.attribute.data_type === "url" ? "url" : t.attribute.data_type === "date" ? "date" : t.attribute.data_type === "time" ? "time" : t.attribute.data_type === "datetime" ? "datetime-local" : t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? "number" : "text"), f = g(() => t.attribute.data_type === "datetime" && typeof t.modelValue == "string" ? t.modelValue.slice(0, 16) : t.modelValue ?? "");
    return (N, y) => (n(), s("label", Gl, [
      a("span", Hl, [
        H(d(e.attribute.label || e.attribute.attr), 1),
        o.value.required ? (n(), s("b", Ql, "*")) : R("", !0)
      ]),
      o.value.help || o.value.description ? (n(), s("span", Jl, d(o.value.help || o.value.description), 1)) : R("", !0),
      e.attribute.data_type === "select" ? (n(), s("select", {
        key: 1,
        class: "crm-input",
        value: e.modelValue ?? "",
        disabled: e.disabled,
        onChange: i
      }, [
        y[2] || (y[2] = a("option", { value: "" }, "Select…", -1)),
        (n(!0), s(W, null, Y(o.value.choices || [], (m) => (n(), s("option", {
          key: m,
          value: m
        }, d(m), 9, Zl))), 128))
      ], 40, Xl)) : e.attribute.data_type === "multi_select" ? (n(), s("select", {
        key: 2,
        class: "crm-input crm-multi",
        multiple: "",
        value: Array.isArray(e.modelValue) ? e.modelValue : [],
        disabled: e.disabled,
        onChange: p
      }, [
        (n(!0), s(W, null, Y(o.value.choices || [], (m) => (n(), s("option", {
          key: m,
          value: m
        }, d(m), 9, ts))), 128))
      ], 40, es)) : e.attribute.data_type === "boolean" ? (n(), s("label", as, [
        a("input", {
          type: "checkbox",
          checked: e.modelValue === !0,
          disabled: e.disabled,
          onChange: y[0] || (y[0] = (m) => l("update:modelValue", m.target.checked))
        }, null, 40, ns),
        y[3] || (y[3] = a("span", null, null, -1)),
        a("em", null, d(e.modelValue === !0 ? "Yes" : "No"), 1)
      ])) : e.attribute.data_type === "relation" && I.value ? (n(), le(ia, {
        key: 4,
        "crm-id": e.crmId,
        target: I.value,
        cardinality: o.value.cardinality === "many" ? "many" : "one",
        "model-value": e.modelValue,
        attributes: e.attributes,
        disabled: e.disabled,
        "onUpdate:modelValue": y[1] || (y[1] = (m) => l("update:modelValue", m))
      }, null, 8, ["crm-id", "target", "cardinality", "model-value", "attributes", "disabled"])) : e.attribute.data_type === "relation" ? (n(), s("span", ls, "This relation has no typed target.")) : (n(), s("input", {
        key: 6,
        class: "crm-input",
        type: C.value,
        value: f.value,
        placeholder: "",
        required: o.value.required,
        min: o.value.min,
        max: o.value.max,
        minlength: o.value.min_length,
        maxlength: o.value.max_length,
        pattern: o.value.pattern,
        disabled: e.disabled,
        onInput: i
      }, null, 40, ss))
    ]));
  }
}), os = { class: "crm-dialog-head" }, is = {
  key: 0,
  class: "crm-inline-error",
  role: "alert"
}, cs = { class: "crm-dialog-foot" }, us = ["disabled"], ds = ["disabled"], ca = /* @__PURE__ */ ce({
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
  setup(e, { emit: r }) {
    const t = e, l = r, o = Ua({ ...t.record?.values || {} }), i = L(""), p = () => l("close"), I = { content: { class: "crm-dialog-content" } }, C = g(() => t.attributes.filter((y) => xe(y).form !== !1));
    function f(y, m) {
      m === void 0 || m === "" ? delete o[y] : o[y] = m;
    }
    function N() {
      const y = C.value.find((m) => m.config?.required && (o[m.attr] === void 0 || o[m.attr] === ""));
      if (y) {
        i.value = `${y.label || y.attr} is required.`;
        return;
      }
      i.value = "", l("save", { ...o });
    }
    return (y, m) => (n(), le(b($n), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: I,
      "aria-label": e.title,
      "onUpdate:visible": m[0] || (m[0] = ($) => {
        $ || p();
      })
    }, {
      default: Qt(() => [
        a("header", os, [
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
            x(b(T), { icon: "tabler:x" })
          ])
        ]),
        a("form", {
          class: "crm-dialog-body crm-form-grid crm-record-form",
          onSubmit: et(N, ["prevent"])
        }, [
          (n(!0), s(W, null, Y(C.value, ($) => (n(), le(rs, {
            key: $.attr,
            class: te(`crm-field-span-${b(Xa)($)}`),
            "crm-id": e.crmId,
            attribute: $,
            attributes: e.schema,
            "model-value": o[$.attr],
            "onUpdate:modelValue": (_) => f($.attr, _)
          }, null, 8, ["class", "crm-id", "attribute", "attributes", "model-value", "onUpdate:modelValue"]))), 128))
        ], 32),
        i.value ? (n(), s("div", is, d(i.value), 1)) : R("", !0),
        a("footer", cs, [
          a("button", {
            type: "button",
            class: "crm-button",
            disabled: e.saving,
            onClick: p
          }, "Cancel", 8, us),
          a("button", {
            type: "button",
            class: "crm-button primary",
            disabled: e.saving,
            onClick: N
          }, [
            x(b(T), {
              icon: e.saving ? "tabler:loader-2" : "tabler:check",
              class: te({ spin: e.saving })
            }, null, 8, ["icon", "class"]),
            H(d(e.saving ? "Saving…" : "Save"), 1)
          ], 8, ds)
        ])
      ]),
      _: 1
    }, 8, ["aria-label"]));
  }
}), vs = { class: "crm-page" }, ms = { class: "crm-page-head" }, fs = { class: "crm-page-title" }, bs = { class: "crm-page-actions" }, ys = {
  key: 0,
  class: "crm-search crm-command"
}, ps = ["placeholder"], hs = {
  key: 0,
  class: "crm-command-scoped",
  title: "Typed scope tokens are applied as filters"
}, gs = ["title"], ks = ["aria-expanded", "aria-controls"], _s = ["id"], $s = ["checked", "disabled", "onChange"], ws = {
  class: "crm-segment",
  "aria-label": "View layout"
}, Cs = ["aria-pressed"], js = ["aria-pressed"], Ss = ["aria-pressed"], xs = {
  class: "crm-viewsbar",
  role: "tablist",
  "aria-label": "Saved views"
}, Is = ["aria-selected"], Rs = ["aria-selected", "onClick"], Ms = { class: "crm-vtab-save" }, Ns = ["disabled"], Ts = {
  key: 0,
  class: "crm-state"
}, As = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Vs = { class: "crm-table-wrap" }, Ls = { class: "crm-table" }, Os = ["aria-sort"], Es = ["onClick"], Ds = ["onClick"], Fs = { class: "crm-avatar" }, Bs = { class: "crm-name-text" }, Ps = {
  key: 0,
  class: "crm-match",
  "data-test": "match-note"
}, Us = {
  key: 1,
  class: "crm-cell crm-when"
}, Ws = ["datetime", "title"], qs = ["datetime", "title"], Ks = {
  key: 2,
  class: "crm-muted"
}, Ys = ["title"], zs = {
  key: 2,
  class: "crm-cell"
}, Gs = ["aria-label", "onClick"], Hs = {
  key: 0,
  class: "crm-empty"
}, Qs = { class: "crm-empty-icon" }, Js = {
  key: 0,
  class: "crm-gridfoot"
}, Xs = { class: "crm-mono" }, Zs = ["disabled"], er = {
  key: 1,
  class: "crm-foot-meta",
  "data-test": "stale-note"
}, tr = {
  class: "crm-foot-meta",
  "data-test": "sort-label"
}, ar = {
  key: 3,
  class: "crm-board"
}, nr = ["onDrop"], lr = { class: "crm-board-cards" }, sr = ["draggable", "onDragstart", "onClick"], rr = { class: "crm-avatar" }, or = { key: 0 }, ir = { key: 0 }, cr = ["onClick"], ur = {
  key: 4,
  class: "crm-feed"
}, dr = { class: "crm-activity-icon" }, vr = ["onClick"], mr = ["datetime"], fr = {
  key: 0,
  class: "crm-empty"
}, br = { class: "crm-empty-icon" }, Se = 50, it = 30, yr = /* @__PURE__ */ ce({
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
  emits: ["navigate", "changed"],
  setup(e, { emit: r }) {
    const t = ["updated_at", "created_at", "record_id", _e], l = e, o = r, i = L([]), p = L({}), I = L([]), C = L({}), f = L("table"), N = L(""), y = L(""), m = L([]), $ = L(!0), _ = L(!1), h = L(""), A = L(!1), q = L(!1), F = L(!1), S = gt(), j = L(!1), k = L(""), P = L(""), J = L([]), z = L({ attr: "", dir: "asc" }), Z = L([]), O = L(0), E = L(0), w = L(0);
    let D = {};
    const B = g(() => Re(l.attributes, l.object.type)), M = g(() => tt(B.value)), K = g(() => Za(B.value)), fe = g(() => [...l.views.filter((c) => c.object_type === l.object.type), ...J.value]), ye = g(() => [...en(Z.value, B.value), ...m.value]), Q = g(() => tn(l.pipelines, l.object)), ve = g(() => Object.fromEntries(B.value.map((c) => [c.attr, c]))), Ne = g(() => /* @__PURE__ */ new Set([...B.value.map((c) => c.attr), ...bt.map((c) => c.key)])), at = g(() => new Set(B.value.map((c) => c.attr))), Be = g(() => l.views.find((c) => c.object_type === l.object.type && (c.layout === "table" || !c.layout) && Array.isArray(c.spec?.columns) && (c.spec?.columns?.length || 0) > 0)), G = g(() => {
      const c = Be.value?.spec?.columns?.filter((u) => Ne.value.has(u));
      return c && c.length ? c : Qn(B.value, Q.value);
    }), V = L(null), ee = g(() => {
      const c = V.value ? V.value.filter((u) => Ne.value.has(u)) : [];
      return c.length ? c : G.value;
    }), xt = g(() => [...B.value.map((c) => ({ key: c.attr, label: c.label || c.attr })), ...bt]), ha = g(() => yt("stage", B.value, Q.value)), nt = g(() => yt("created", B.value, Q.value)), lt = g(() => el(ee.value)), pe = L(null), Te = g(() => y.value.trim() !== ""), ue = g(() => Te.value ? pe.value : z.value.attr ? z.value : null), ga = g(() => ue.value ? `${ja(ue.value.attr)} ${ue.value.dir}` : Te.value ? "best match" : "last updated"), It = g(() => new Set(i.value.filter((c) => Zn(c, Q.value, ha.value, nt.value)).map((c) => c.record_id))), Rt = g(() => `No activity for ${oa(Q.value)} days or more while the stage is open`), ka = g(() => ee.value.includes(_e) ? _e : ke), Pe = g(() => Object.fromEntries(i.value.map((c) => [c.record_id, c]))), Ue = g(() => ye.value.length > 0 || y.value.trim() !== ""), We = g(() => i.value.length), Mt = g(() => We.value < O.value), _a = g(() => Object.values(C.value).reduce((c, u) => c + u.total, 0)), Nt = g(() => {
      const c = (u) => u === 1 ? ge(l.object).toLowerCase() : l.object.label.toLowerCase();
      return f.value === "board" ? `${_a.value} in ${Q.value?.label || "pipeline"}` : Ue.value ? `${O.value} of ${E.value} ${c(O.value)}` : `${E.value} ${c(E.value)}`;
    }), $a = g(() => `${We.value ? 1 : 0}–${We.value} of ${O.value}`);
    function Tt() {
      const u = (D[l.crmId] || {})[l.object.type];
      return u && typeof u == "object" ? u : {};
    }
    async function st(c) {
      const u = { ...D[l.crmId] || {} };
      u[l.object.type] = { ...Tt(), ...c }, D = { ...D, [l.crmId]: u }, await cn(D);
    }
    async function At(c) {
      try {
        await st(c);
      } catch (u) {
        ne.toast({ severity: "error", summary: "Could not save view preferences", detail: re(u, "Profile write failed.") });
      }
    }
    function wa(c) {
      if (c === M.value?.attr) return;
      const u = V.value ? [...V.value] : [...ee.value], v = u.indexOf(c);
      v >= 0 ? u.splice(v, 1) : u.push(c), V.value = u, At({ columns: u });
    }
    function Ca(c) {
      c.currentTarget.contains(c.relatedTarget) || (F.value = !1);
    }
    function Ae(c) {
      return c === _e ? c : c === ke ? nt.value?.attr || "created_at" : ve.value[c]?.data_type === "relation" ? "" : c;
    }
    function ja(c) {
      return c === Ae(ke) ? "created" : Ye(c, B.value).toLowerCase();
    }
    function rt(c) {
      return la(c, nt.value);
    }
    function ot(c) {
      const u = c.matched_in?.[0];
      if (!u || !Te.value) return null;
      const v = c.values[u], U = Array.isArray(v) ? an(v, y.value, ve.value[u]).join(", ") : nn(v, y.value);
      return { field: Ye(u, B.value), text: U };
    }
    function Vt(c) {
      if (!c) return "";
      for (const u of K.value) {
        const v = c.values[u.attr];
        if (!(v == null || v === "")) {
          if (u.data_type === "relation") {
            const U = $t(v, p.value, u.config?.target);
            if (U.length) return U.map((X) => X.label).join(", ");
          }
          return wt(v, u);
        }
      }
      return "";
    }
    function $e(c, u = "") {
      return c ? Le(c, B.value) : u;
    }
    async function qe(c, u) {
      Ze(c, l.object.type, u, l.attributes);
      const v = B.value.filter((X) => X.data_type === "relation"), U = /* @__PURE__ */ new Set();
      for (const X of c) for (const me of v) for (const oe of on(X.values[me.attr])) u[oe] || U.add(oe);
      U.size && Ze(await Ie(l.crmId, [...U]), "", u, l.attributes);
    }
    async function se(c = {}) {
      const u = c.background ? Math.max(Se, i.value.length) : Se;
      c.background || ($.value = !0, h.value = "", w.value = 0);
      try {
        const [v, U, X] = await Promise.all([
          Ut(l.crmId, l.object.type, { filters: ye.value, sort: ue.value ?? void 0, search: y.value, limit: u, offset: 0, lastActivity: lt.value }),
          Zt(l.crmId, l.object.type),
          vt(l.crmId, void 0, 100)
        ]);
        i.value = v.rows, O.value = v.total, E.value = U, I.value = X, w.value = Math.max(0, v.rows.length - Se), h.value = "";
        const me = {};
        await qe(v.rows, me), p.value = me, f.value === "board" && await Lt();
      } catch (v) {
        c.background || (h.value = re(v, `${l.object.label} could not load.`));
      } finally {
        c.background || ($.value = !1);
      }
    }
    async function Sa() {
      if (!(_.value || !Mt.value)) {
        _.value = !0;
        try {
          w.value += Se;
          const c = await Ut(l.crmId, l.object.type, { filters: ye.value, sort: ue.value ?? void 0, search: y.value, limit: Se, offset: w.value, lastActivity: lt.value });
          i.value = [...i.value, ...c.rows], O.value = c.total;
          const u = { ...p.value };
          await qe(c.rows, u), p.value = u;
        } catch (c) {
          ne.toast({ severity: "error", summary: "Could not load more", detail: re(c, "CRM query failed.") });
        } finally {
          _.value = !1;
        }
      }
    }
    async function Lt() {
      if (!Q.value) {
        C.value = {};
        return;
      }
      const c = await Wt(l.crmId, Q.value.collection_id, { limit: it, offset: 0 }), u = Object.values(c).flatMap((oe) => oe.records.map((we) => we.record_id)), v = u.length ? await Ie(l.crmId, u) : [], U = Object.fromEntries(v.map((oe) => [oe.record_id, oe])), X = {};
      for (const oe of Je(Q.value)) {
        const we = c[oe.stage_id] || { records: [], total: 0 };
        X[oe.stage_id] = { rows: we.records.map((he) => U[he.record_id]).filter(Boolean), total: we.total };
      }
      const me = { ...p.value };
      await qe(v, me), C.value = X, p.value = me;
    }
    async function xa(c) {
      const u = C.value[c.stage_id];
      if (!Q.value || !u || u.rows.length >= u.total) return;
      const v = await Wt(l.crmId, Q.value.collection_id, { limit: it, offset: u.rows.length }), U = (v[c.stage_id]?.records || []).map((he) => he.record_id), X = U.length ? await Ie(l.crmId, U) : [], me = Object.fromEntries(X.map((he) => [he.record_id, he])), oe = U.map((he) => me[he]).filter(Boolean), we = { ...p.value };
      await qe(oe, we), C.value = { ...C.value, [c.stage_id]: { rows: [...u.rows, ...oe], total: v[c.stage_id]?.total || u.total } }, p.value = we;
    }
    function Ia(c) {
      const u = { attr: c, dir: ue.value?.attr === c && ue.value.dir === "asc" ? "desc" : "asc" };
      if (Te.value) {
        pe.value = u, se();
        return;
      }
      z.value = u, At({ sort: z.value }), se();
    }
    function Ra() {
      pe.value = null, se();
    }
    async function Ma(c) {
      q.value = !0;
      const u = ln(l.object.type);
      try {
        await Xe(l.crmId, Pn(u, l.object.type, B.value, c)), ne.toast({ severity: "success", summary: `${ge(l.object)} created`, detail: Le({ record_id: u, values: c }, B.value) }), A.value = !1, await se(), o("changed"), o("navigate", Ce(l.object.type, u));
      } catch (v) {
        ne.toast({ severity: "error", summary: "Could not create record", detail: re(v, "CRM write failed.") });
      } finally {
        q.value = !1;
      }
    }
    async function Na(c, u) {
      if (!Q.value) return;
      const v = Object.entries(C.value).find(([, U]) => U.rows.some((X) => X.record_id === c.record_id))?.[0];
      if (v !== u.stage_id)
        try {
          await Xe(l.crmId, [{ type: je.membershipSet, body: { collection_id: Q.value.collection_id, record_id: c.record_id, stage_id: u.stage_id, position: (C.value[u.stage_id]?.total || 0) + 1, ...v ? { from_stage_id: v } : {} } }]), ne.toast({ severity: "success", summary: "Stage updated", detail: $e(c) }), await se(), o("changed");
        } catch (U) {
          ne.toast({ severity: "error", summary: "Could not move record", detail: re(U, "CRM write failed.") });
        }
    }
    function Ta(c) {
      return String(c.payload?.title || c.activity_type || "Activity");
    }
    function Aa(c) {
      P.value = c.view_id, N.value = "", m.value = [], y.value = "", pe.value = null, Z.value = c.layout === "board" ? [] : sn(c.spec?.filters, B.value);
      const u = Array.isArray(c.spec?.columns) ? c.spec.columns.filter((v) => Ne.value.has(v)) : [];
      u.length && (V.value = u.slice(), st({ columns: u })), c.spec?.sort?.attr && (z.value = { attr: c.spec.sort.attr, dir: c.spec.sort.dir === "desc" ? "desc" : "asc" }), c.layout === "board" && Q.value ? f.value = "board" : c.layout === "timeline" ? f.value = "timeline" : f.value = "table", se();
    }
    function Va() {
      P.value = "", Z.value = [], N.value = "", m.value = [], y.value = "", pe.value = null, se();
    }
    function Ot() {
      const c = k.value.trim();
      c && (La(c), k.value = "", j.value = !1);
    }
    async function La(c) {
      const u = `private:${l.object.type}:${be(c) || "view"}`, v = f.value === "board" ? { columns: ee.value, sort: z.value } : { filters: ye.value, columns: ee.value, sort: z.value }, U = { view_id: u, object_type: l.object.type, name: c, layout: f.value, spec: v };
      f.value === "board" && Q.value && (U.collection_id = Q.value.collection_id);
      try {
        const X = [...J.value.filter((me) => me.view_id !== u), U];
        J.value = X, await st({ views: X }), ne.toast({ severity: "success", summary: "View saved", detail: c });
      } catch (X) {
        ne.toast({ severity: "error", summary: "Could not save view", detail: re(X, "CRM write failed.") });
      }
    }
    async function Et() {
      try {
        D = await rn();
      } catch (v) {
        D = {}, ne.toast({ severity: "error", summary: "Could not load view preferences", detail: re(v, "Profile read failed.") });
      }
      const c = Tt();
      J.value = Array.isArray(c.views) ? c.views.filter((v) => v && v.object_type === l.object.type && v.view_id.startsWith(`private:${l.object.type}:`)) : [], Array.isArray(c.columns) && c.columns.length && (V.value = c.columns.slice());
      const u = Be.value?.spec?.sort;
      c.sort?.attr ? z.value = { attr: c.sort.attr, dir: c.sort.dir === "desc" ? "desc" : "asc" } : u?.attr && (at.value.has(u.attr) || t.includes(u.attr)) ? z.value = { attr: u.attr, dir: u.dir === "desc" ? "desc" : "asc" } : z.value = { attr: M.value?.attr || "", dir: "asc" };
    }
    function Oa() {
      const { filters: c, text: u } = un(N.value, B.value);
      m.value = c, u.trim() || (pe.value = null), y.value = u;
    }
    function Ea() {
      Oa(), se();
    }
    de(() => f.value, (c) => {
      c === "board" && Lt();
    }), de(() => l.object.type, async () => {
      f.value = "table", N.value = "", y.value = "", pe.value = null, m.value = [], F.value = !1, Z.value = [], V.value = null, P.value = "", await Et(), await se();
    }), de(() => JSON.stringify(ye.value), () => se()), de(lt, (c) => {
      c && !$.value && se({ background: !0 });
    }), de(() => l.revision, () => {
      se({ background: !0 });
    });
    let Ve;
    return de(N, () => {
      Ve && clearTimeout(Ve), Ve = setTimeout(Ea, 250);
    }), Jt(() => {
      Ve && clearTimeout(Ve);
    }), Fe(async () => {
      await Et(), await se();
    }), (c, u) => (n(), s("section", vs, [
      a("header", ms, [
        a("div", fs, [
          u[16] || (u[16] = a("span", { class: "crm-eyebrow" }, "Records", -1)),
          a("h1", null, d(e.object.label), 1)
        ]),
        a("div", bs, [
          f.value !== "board" ? (n(), s("label", ys, [
            x(b(T), { icon: "tabler:search" }),
            Qe(a("input", {
              "onUpdate:modelValue": u[0] || (u[0] = (v) => N.value = v),
              type: "search",
              placeholder: `Search ${e.object.label.toLowerCase()} · attr:value…`,
              "aria-label": "Search and scope"
            }, null, 8, ps), [
              [dt, N.value]
            ]),
            m.value.length ? (n(), s("kbd", hs, d(m.value.length) + " scoped", 1)) : R("", !0)
          ])) : R("", !0),
          f.value !== "board" ? (n(), le(Vl, {
            key: 1,
            modelValue: Z.value,
            "onUpdate:modelValue": u[1] || (u[1] = (v) => Z.value = v),
            "crm-id": e.crmId,
            fields: B.value
          }, null, 8, ["modelValue", "crm-id", "fields"])) : R("", !0),
          a("span", {
            class: "crm-count",
            title: Nt.value
          }, d(Nt.value), 9, gs),
          f.value === "table" ? (n(), s("div", {
            key: 2,
            class: "crm-colpicker",
            onFocusout: Ca
          }, [
            a("button", {
              class: te(["crm-icon-button", { active: F.value }]),
              title: "Columns",
              "aria-label": "Columns",
              "aria-expanded": F.value,
              "aria-controls": b(S),
              onClick: u[2] || (u[2] = (v) => F.value = !F.value)
            }, [
              x(b(T), { icon: "tabler:columns-3" })
            ], 10, ks),
            F.value ? (n(), s("div", {
              key: 0,
              id: b(S),
              class: "crm-colmenu",
              role: "group",
              "aria-label": "Visible columns"
            }, [
              u[17] || (u[17] = a("span", { class: "crm-colmenu-label" }, "Columns", -1)),
              (n(!0), s(W, null, Y(xt.value, (v) => (n(), s("label", {
                key: v.key,
                class: "crm-colopt"
              }, [
                a("input", {
                  type: "checkbox",
                  checked: ee.value.includes(v.key),
                  disabled: v.key === M.value?.attr,
                  onChange: (U) => wa(v.key)
                }, null, 40, $s),
                a("span", null, d(v.label), 1)
              ]))), 128))
            ], 8, _s)) : R("", !0)
          ], 32)) : R("", !0),
          a("div", ws, [
            a("button", {
              class: te({ active: f.value === "table" }),
              "aria-label": "Table view",
              "aria-pressed": f.value === "table",
              onClick: u[3] || (u[3] = (v) => f.value = "table")
            }, [
              x(b(T), { icon: "tabler:table" })
            ], 10, Cs),
            Q.value ? (n(), s("button", {
              key: 0,
              class: te({ active: f.value === "board" }),
              "aria-label": "Board view",
              "aria-pressed": f.value === "board",
              onClick: u[4] || (u[4] = (v) => f.value = "board")
            }, [
              x(b(T), { icon: "tabler:layout-kanban" })
            ], 10, js)) : R("", !0),
            a("button", {
              class: te({ active: f.value === "timeline" }),
              "aria-label": "Timeline view",
              "aria-pressed": f.value === "timeline",
              onClick: u[5] || (u[5] = (v) => f.value = "timeline")
            }, [
              x(b(T), { icon: "tabler:timeline-event" })
            ], 10, Ss)
          ]),
          e.canWrite ? (n(), s("button", {
            key: 3,
            class: "crm-button primary",
            onClick: u[6] || (u[6] = (v) => A.value = !0)
          }, [
            x(b(T), { icon: "tabler:plus" }),
            H("New " + d(b(ge)(e.object)), 1)
          ])) : R("", !0)
        ])
      ]),
      a("div", xs, [
        a("button", {
          class: te(["crm-vtab", { active: !P.value }]),
          role: "tab",
          "aria-selected": !P.value,
          onClick: Va
        }, "All " + d(e.object.label.toLowerCase()), 11, Is),
        (n(!0), s(W, null, Y(fe.value, (v) => (n(), s("button", {
          key: v.view_id,
          class: te(["crm-vtab", { active: P.value === v.view_id }]),
          role: "tab",
          "aria-selected": P.value === v.view_id,
          onClick: (U) => Aa(v)
        }, d(v.name), 11, Rs))), 128)),
        a("div", Ms, [
          j.value ? (n(), s(W, { key: 1 }, [
            Qe(a("input", {
              "onUpdate:modelValue": u[8] || (u[8] = (v) => k.value = v),
              class: "crm-input",
              placeholder: "Name this view",
              "aria-label": "View name",
              onKeyup: [
                ut(Ot, ["enter"]),
                u[9] || (u[9] = ut((v) => j.value = !1, ["esc"]))
              ]
            }, null, 544), [
              [dt, k.value]
            ]),
            a("button", {
              class: "crm-button primary small",
              disabled: !k.value.trim(),
              onClick: Ot
            }, [
              x(b(T), { icon: "tabler:device-floppy" }),
              u[19] || (u[19] = H("Save", -1))
            ], 8, Ns),
            a("button", {
              class: "crm-button small",
              onClick: u[10] || (u[10] = (v) => j.value = !1)
            }, "Cancel")
          ], 64)) : (n(), s("button", {
            key: 0,
            class: "crm-vtab add",
            onClick: u[7] || (u[7] = (v) => j.value = !0)
          }, [
            x(b(T), { icon: "tabler:plus" }),
            u[18] || (u[18] = H("Save view", -1))
          ]))
        ])
      ]),
      $.value ? (n(), s("div", Ts, [
        x(b(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        H(" Loading " + d(e.object.label.toLowerCase()) + "…", 1)
      ])) : h.value ? (n(), s("div", As, [
        x(b(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          a("strong", null, d(e.object.label) + " could not load", 1),
          a("span", null, d(h.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: u[11] || (u[11] = (v) => se())
        }, "Try again")
      ])) : f.value === "table" ? (n(), s(W, { key: 2 }, [
        a("div", Vs, [
          a("table", Ls, [
            a("thead", null, [
              a("tr", null, [
                (n(!0), s(W, null, Y(ee.value, (v) => (n(), s("th", {
                  key: v,
                  "aria-sort": ue.value && Ae(v) === ue.value.attr ? ue.value.dir === "asc" ? "ascending" : "descending" : void 0
                }, [
                  Ae(v) ? (n(), s("button", {
                    key: 0,
                    onClick: (U) => Ia(Ae(v))
                  }, [
                    H(d(b(Ye)(v, B.value)), 1),
                    ue.value?.attr === Ae(v) ? (n(), le(b(T), {
                      key: 0,
                      icon: ue.value.dir === "asc" ? "tabler:chevron-up" : "tabler:chevron-down"
                    }, null, 8, ["icon"])) : R("", !0)
                  ], 8, Es)) : (n(), s(W, { key: 1 }, [
                    H(d(b(Ye)(v, B.value)), 1)
                  ], 64))
                ], 8, Os))), 128)),
                u[20] || (u[20] = a("th", { "aria-label": "Open" }, null, -1))
              ])
            ]),
            a("tbody", null, [
              (n(!0), s(W, null, Y(i.value, (v) => (n(), s("tr", {
                key: v.record_id
              }, [
                (n(!0), s(W, null, Y(ee.value, (U) => (n(), s("td", { key: U }, [
                  U === M.value?.attr ? (n(), s("button", {
                    key: 0,
                    type: "button",
                    class: "crm-name-cell crm-row-link",
                    onClick: (X) => o("navigate", b(Ce)(e.object.type, v.record_id))
                  }, [
                    a("span", Fs, d(b(Ee)($e(v))), 1),
                    a("span", Bs, [
                      a("strong", null, d($e(v)), 1),
                      ot(v) ? (n(), s("small", Ps, "Found in " + d(ot(v).field) + ": " + d(ot(v).text), 1)) : R("", !0)
                    ])
                  ], 8, Ds)) : U === b(ke) || U === b(_e) ? (n(), s("span", Us, [
                    U === b(ke) ? (n(), s("time", {
                      key: 0,
                      datetime: rt(v),
                      title: b(He)(rt(v))
                    }, d(b(ra)(rt(v)) || "—"), 9, Ws)) : v.last_activity_at ? (n(), s("time", {
                      key: 1,
                      datetime: v.last_activity_at,
                      title: b(He)(v.last_activity_at)
                    }, d(b(Jn)(v.last_activity_at)), 9, qs)) : (n(), s("span", Ks, "None yet")),
                    U === ka.value && It.value.has(v.record_id) ? (n(), s("span", {
                      key: 3,
                      class: "crm-pill tone-medium",
                      title: Rt.value,
                      "data-test": "stale"
                    }, "Stale", 8, Ys)) : R("", !0)
                  ])) : (n(), s("span", zs, [
                    x(De, {
                      value: v.values[U],
                      attribute: ve.value[U],
                      names: p.value,
                      compact: "",
                      onNavigate: u[12] || (u[12] = (X) => o("navigate", X))
                    }, null, 8, ["value", "attribute", "names"])
                  ]))
                ]))), 128)),
                a("td", null, [
                  a("button", {
                    type: "button",
                    class: "crm-row-open",
                    "aria-label": `Open ${$e(v)}`,
                    onClick: (U) => o("navigate", b(Ce)(e.object.type, v.record_id))
                  }, [
                    x(b(T), {
                      icon: "tabler:chevron-right",
                      class: "crm-row-arrow"
                    })
                  ], 8, Gs)
                ])
              ]))), 128))
            ])
          ]),
          i.value.length ? R("", !0) : (n(), s("div", Hs, [
            a("span", Qs, [
              x(b(T), { icon: "tabler:address-book-off" })
            ]),
            a("h2", null, d(Ue.value ? "No matching records" : `No ${e.object.label.toLowerCase()} yet`), 1),
            a("p", null, d(Ue.value ? "Try a different search or clear the filters." : `Create the first ${b(ge)(e.object).toLowerCase()} to get started.`), 1),
            !Ue.value && e.canWrite ? (n(), s("button", {
              key: 0,
              class: "crm-button primary",
              onClick: u[13] || (u[13] = (v) => A.value = !0)
            }, [
              x(b(T), { icon: "tabler:plus" }),
              H("New " + d(b(ge)(e.object)), 1)
            ])) : R("", !0)
          ]))
        ]),
        i.value.length ? (n(), s("footer", Js, [
          a("span", Xs, d($a.value), 1),
          Mt.value ? (n(), s("button", {
            key: 0,
            class: "crm-button",
            disabled: _.value,
            onClick: Sa
          }, [
            _.value ? (n(), le(b(T), {
              key: 0,
              icon: "tabler:loader-2",
              class: "spin"
            })) : R("", !0),
            H("Load " + d(Math.min(Se, O.value - We.value)) + " more", 1)
          ], 8, Zs)) : R("", !0),
          u[22] || (u[22] = a("span", { class: "crm-grow" }, null, -1)),
          It.value.size ? (n(), s("span", er, [
            u[21] || (u[21] = a("b", null, "Stale", -1)),
            H(": " + d(Rt.value.toLowerCase()), 1)
          ])) : R("", !0),
          Te.value && pe.value ? (n(), s("button", {
            key: 2,
            class: "crm-button",
            onClick: Ra
          }, "Sort by best match")) : R("", !0),
          a("span", tr, "Sorted by " + d(ga.value), 1)
        ])) : R("", !0)
      ], 64)) : f.value === "board" && Q.value ? (n(), s("div", ar, [
        (n(!0), s(W, null, Y(b(Je)(Q.value), (v) => (n(), s("section", {
          key: v.stage_id,
          class: "crm-board-column",
          onDragover: u[14] || (u[14] = et(() => {
          }, ["prevent"])),
          onDrop: (U) => e.canWrite && U.dataTransfer?.getData("text/plain") && Pe.value[U.dataTransfer.getData("text/plain")] && Na(Pe.value[U.dataTransfer.getData("text/plain")], v)
        }, [
          a("header", null, [
            a("span", null, d(v.label), 1),
            a("b", null, d(C.value[v.stage_id]?.total ?? 0), 1)
          ]),
          a("div", lr, [
            (n(!0), s(W, null, Y(C.value[v.stage_id]?.rows || [], (U) => (n(), s("button", {
              key: U.record_id,
              class: "crm-board-card",
              draggable: e.canWrite,
              onDragstart: (X) => e.canWrite && X.dataTransfer?.setData("text/plain", U.record_id),
              onClick: (X) => o("navigate", b(Ce)(e.object.type, U.record_id))
            }, [
              a("span", rr, d(b(Ee)($e(U))), 1),
              a("span", null, [
                a("strong", null, d($e(U)), 1),
                Vt(U) ? (n(), s("small", or, d(Vt(U)), 1)) : R("", !0)
              ])
            ], 40, sr))), 128)),
            (C.value[v.stage_id]?.rows || []).length ? (C.value[v.stage_id]?.total ?? 0) > (C.value[v.stage_id]?.rows.length ?? 0) ? (n(), s("button", {
              key: 1,
              class: "crm-button ghost small crm-lane-more",
              onClick: (U) => xa(v)
            }, "Load " + d(Math.min(it, (C.value[v.stage_id]?.total ?? 0) - (C.value[v.stage_id]?.rows.length ?? 0))) + " more", 9, cr)) : R("", !0) : (n(), s("p", ir, "No records in " + d(v.label), 1))
          ])
        ], 40, nr))), 128))
      ])) : (n(), s("div", ur, [
        (n(!0), s(W, null, Y(I.value, (v) => (n(), s("article", {
          key: v.activity_id,
          class: "crm-feed-item"
        }, [
          a("span", dr, [
            x(b(T), {
              icon: v.activity_type === "call" ? "tabler:phone" : v.activity_type === "email" ? "tabler:mail" : v.activity_type === "meeting" ? "tabler:calendar" : "tabler:note"
            }, null, 8, ["icon"])
          ]),
          a("div", null, [
            a("strong", null, d(Ta(v)), 1),
            a("p", null, [
              v.record_id && Pe.value[v.record_id] ? (n(), s("button", {
                key: 0,
                onClick: (U) => o("navigate", b(Ce)(e.object.type, v.record_id))
              }, d($e(Pe.value[v.record_id], v.record_id)), 9, vr)) : R("", !0),
              a("span", null, d(v.activity_type), 1)
            ])
          ]),
          a("time", {
            datetime: v.occurred_at
          }, d(b(He)(v.occurred_at)), 9, mr)
        ]))), 128)),
        I.value.length ? R("", !0) : (n(), s("div", fr, [
          a("span", br, [
            x(b(T), { icon: "tabler:timeline-event" })
          ]),
          u[23] || (u[23] = a("h2", null, "No activity yet", -1)),
          u[24] || (u[24] = a("p", null, "Calls, emails, meetings, and notes will appear here.", -1))
        ]))
      ])),
      A.value ? (n(), le(ca, {
        key: 5,
        "crm-id": e.crmId,
        title: `New ${b(ge)(e.object)}`,
        attributes: B.value,
        schema: e.attributes,
        saving: q.value,
        onClose: u[15] || (u[15] = (v) => A.value = !1),
        onSave: Ma
      }, null, 8, ["crm-id", "title", "attributes", "schema", "saving"])) : R("", !0)
    ]));
  }
}), pr = 8e3, zt = /* @__PURE__ */ new Map();
function hr(e) {
  if (customElements.get(e)) return Promise.resolve();
  const r = zt.get(e);
  if (r) return r;
  const t = Promise.resolve().then(() => qa(e, { timeoutMs: pr })).then(() => {
  }).catch((l) => {
    console.warn(`CRM record panel <${e}> is unavailable.`, l);
  });
  return zt.set(e, t), t;
}
const gr = {
  meeting: "Meeting",
  call: "Call",
  email: "Email",
  note: "Note",
  task: "Task"
}, kr = {
  meeting: "tabler:calendar-event",
  call: "tabler:phone",
  email: "tabler:mail",
  note: "tabler:note",
  task: "tabler:checkbox"
}, _r = {
  in: "Inbound",
  inbound: "Inbound",
  out: "Outbound",
  outbound: "Outbound"
}, $r = {
  scheduled: "Scheduled",
  completed: "Completed",
  rescheduled: "Rescheduled",
  no_show: "No show",
  canceled: "Canceled",
  cancelled: "Canceled"
}, wr = "meeting";
function ae(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Me(e) {
  return ae(e).toLowerCase();
}
function jt(e) {
  return gr[Me(e)] || ie(ae(e)) || "Activity";
}
function Cr(e) {
  return kr[Me(e)] || "tabler:point";
}
function jr(e) {
  const r = Me(e);
  return r ? _r[r] || ie(r) : "";
}
function Sr(e) {
  const r = Me(e);
  return r ? $r[r] || ie(r) : "";
}
function xr(e) {
  const r = typeof e == "number" ? e : Number.parseFloat(ae(e));
  if (!Number.isFinite(r) || r <= 0) return "";
  const t = Math.round(r / 60);
  if (t < 1) return "Under a minute";
  if (t < 60) return `${t} min`;
  const l = Math.floor(t / 60), o = t % 60;
  return o === 0 ? `${l} hr` : `${l} hr ${o} min`;
}
function Ir(e) {
  return ae(e.payload?.title) || jt(e.activity_type);
}
function Rr(e) {
  const t = (ae(e).split("@")[0] ?? "").split(/[._+-]+/).filter((l) => l !== "");
  return t.length ? t.map((l) => l.charAt(0).toUpperCase() + l.slice(1)).join(" ") : ae(e);
}
function Mr(e, r = "") {
  const t = e.payload?.attendee_emails, l = Array.isArray(t) ? t : [], o = ae(r).toLowerCase(), i = /* @__PURE__ */ new Set(), p = [];
  for (const I of l) {
    const C = ae(typeof I == "string" ? I : I?.email), f = C.toLowerCase();
    !C || f === o || i.has(f) || (i.add(f), p.push({ name: Rr(C), email: C }));
  }
  return p;
}
function ua(e) {
  const r = e, t = ae(r.external_id);
  if (!t) return "";
  const l = ae(r.source);
  return l && t.startsWith(`${l}:`) ? t.slice(l.length + 1) : t;
}
function St(e) {
  return Me(e.activity_type) === wr;
}
function Nr(e) {
  const r = [];
  for (const t of e) {
    if (!St(t)) continue;
    const l = ua(t);
    l && !r.includes(l) && r.push(l);
  }
  return r;
}
function Tr(e, r) {
  const t = Math.max(1, Math.floor(r)), l = [];
  for (let o = 0; o < e.length; o += t) l.push(e.slice(o, o + t));
  return l;
}
function Ar(e) {
  const r = {};
  if (!Array.isArray(e)) return r;
  for (const t of e) {
    const l = t ?? {}, o = ae(l.meeting_id);
    if (!o) continue;
    const i = Array.isArray(l.refs) ? l.refs : [];
    for (const p of i) {
      const I = ae(p?.external_id);
      I && (r[I] = o);
    }
  }
  return r;
}
function Vr(e) {
  const r = ae(e);
  return r ? `/meetings/${encodeURIComponent(r)}` : "";
}
function Lr(e, r) {
  if (!St(e)) return "";
  const t = ua(e);
  return t ? Vr(r[t] || "") : "";
}
function Or(e) {
  const r = e, t = [{ key: "type", label: jt(e.activity_type) }], l = xr(r.duration_sec);
  l && t.push({ key: "duration", label: l, icon: "tabler:clock" });
  const o = jr(r.direction);
  o && t.push({ key: "direction", label: o, icon: "tabler:arrows-left-right" });
  const i = Sr(r.outcome);
  return i && t.push({ key: "outcome", label: i, icon: "tabler:flag" }), r.has_transcript === !0 && t.push({ key: "transcript", label: "Transcript", icon: "tabler:file-text" }), ma(e) && t.push({ key: "upcoming", label: "Upcoming", icon: "tabler:calendar-due" }), e.due_at && e.done !== !0 && t.push({ key: "due", label: "Open", icon: "tabler:hourglass" }), t;
}
function da(e) {
  const r = ae(e.source);
  return r ? ie(r.toLowerCase()) : "";
}
const Er = ["summary", "body_text", "body", "snippet", "description", "notes", "text"], pt = "source_url";
function va(e) {
  return Er.find((r) => ae(e.payload?.[r]) !== "") || "";
}
function Dr(e) {
  const r = va(e), t = r ? ae(e.payload?.[r]) : "";
  if (!/<\/?[a-z][^>]*>/i.test(t)) return t;
  const l = t.replace(/<br\s*\/?>|<\/(p|div|li|tr|h[1-6])>/gi, `$&
`), o = new DOMParser().parseFromString(l, "text/html");
  return o.querySelectorAll("style, script, template").forEach((i) => i.remove()), (o.body.textContent || "").replace(/[^\S\n]+/g, " ").replace(/ ?\n ?/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
const Ge = 220;
function Fr(e) {
  const r = e.replace(/\s+/g, " ").trim();
  return r.length <= Ge ? { text: r, more: e.includes(`
`) && e.split(`
`).length > 3 } : { text: `${r.slice(0, r.lastIndexOf(" ", Ge) > 0 ? r.lastIndexOf(" ", Ge) : Ge)}…`, more: !0 };
}
function ht(e) {
  const r = ae(e);
  return /^https?:\/\//i.test(r) ? r : "";
}
function Br(e) {
  const r = [], t = ht(e.recording_url);
  t && r.push({ key: "recording", label: "Play recording", href: t, icon: "tabler:player-play" });
  const l = ht(e.payload?.[pt]);
  return l && l !== t && r.push({ key: "source", label: `Open in ${da(e) || "source"}`, href: l, icon: "tabler:external-link" }), r;
}
function ma(e, r = Date.now()) {
  const t = new Date(e.occurred_at || "").getTime();
  return !Number.isNaN(t) && t > r;
}
function Pr(e) {
  const r = /* @__PURE__ */ new Map();
  for (const t of e) {
    const l = Me(t.activity_type) || "activity", o = r.get(l);
    o ? o.count += 1 : r.set(l, { key: l, label: jt(l), count: 1 });
  }
  return [...r.values()].sort((t, l) => l.count - t.count || t.label.localeCompare(l.label));
}
const Ur = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Wr = ["title", "attendee_emails"];
function qr(e) {
  const r = e.payload;
  if (!qt(r)) return [];
  const t = {}, l = va(e), o = ht(r[pt]) !== "";
  for (const [i, p] of Object.entries(r))
    Wr.includes(i) || i === l || o && i === pt || typeof p == "string" && Ur.test(p.trim()) || p == null || p === "" || Array.isArray(p) && p.length === 0 || qt(p) && Object.keys(p).length === 0 || (t[i] = p);
  return Object.keys(t).length ? aa(t).filter((i) => i.text !== "" && i.text !== "—") : [];
}
function fa(e, r) {
  const t = ae(e.record_id);
  return t && t !== ae(r) ? t : "";
}
function Kr(e) {
  for (const r of e) {
    const t = ae(r.occurred_at);
    if (t && !ma(r)) return t;
  }
  return "";
}
function ct(e, r, t) {
  if (!t.id || !t.type) return;
  const l = `${t.direction}|${t.attr}|${t.id}`;
  r.has(l) || (r.add(l), e.push(t));
}
function ba(e, r = []) {
  if (!e) return [];
  const t = [], l = /* @__PURE__ */ new Set();
  for (const o of e.associations?.outgoing || [])
    ct(t, l, { id: o.target.id, type: o.target.type, attr: o.attr, direction: "outgoing" });
  for (const o of r)
    if (o.data_type === "relation")
      for (const i of kt(e.values[o.attr]))
        i.kind === "record" && ct(t, l, { id: i.id, type: i.type, attr: o.attr, direction: "outgoing" });
  for (const o of e.associations?.incoming || [])
    ct(t, l, { id: o.source.id, type: o.source.type, attr: o.attr, direction: "incoming" });
  return t;
}
function Yr(e, r, t) {
  const l = e.direction === "outgoing" ? t : e.type;
  return Re(r, l).find((i) => i.attr === e.attr)?.label?.trim() || ie(e.attr);
}
function ya(e, r) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const p = t.get(i.type);
    p ? p.push(i) : t.set(i.type, [i]);
  }
  const l = r.map((i) => i.type).filter((i) => t.has(i)), o = [...t.keys()].filter((i) => !l.includes(i));
  return [...l, ...o].map((i) => ({
    type: i,
    label: r.find((p) => p.type === i)?.label || ie(i),
    rows: t.get(i) || []
  }));
}
const pa = 5;
function zr(e, r, t = pa) {
  const l = [];
  for (const o of ya(e, r))
    for (const i of o.rows.slice(0, t)) l.includes(i.id) || l.push(i.id);
  return l;
}
const Gr = {
  key: 0,
  class: "crm-card crm-fields-card"
}, Hr = { class: "crm-fields-kind" }, Qr = { class: "crm-fields" }, Jr = {
  key: 1,
  class: "crm-card crm-more-card"
}, Xr = { class: "crm-more-summary" }, Zr = { class: "crm-fields" }, eo = /* @__PURE__ */ ce({
  __name: "RecordFields",
  props: {
    record: {},
    fields: {},
    names: {},
    stated: { default: () => [] }
  },
  emits: ["navigate"],
  setup(e, { emit: r }) {
    const t = e, l = r, o = g(() => dn(t.fields)), i = g(() => vn(o.value.reading, t.record.values, t.stated)), p = g(() => mn(o.value.reading, o.value.system, t.record.values));
    function I(C) {
      return ta(t.record.values[C.attr], C);
    }
    return (C, f) => (n(), s(W, null, [
      i.value.length ? (n(), s("section", Gr, [
        (n(!0), s(W, null, Y(i.value, (N) => (n(), s("div", {
          key: N.key,
          class: "crm-fields-group"
        }, [
          a("p", Hr, d(N.label), 1),
          a("dl", Qr, [
            (n(!0), s(W, null, Y(N.fields, (y) => (n(), s("div", {
              key: y.attr,
              class: te({ stacked: I(y) })
            }, [
              a("dt", null, d(y.label || y.attr), 1),
              a("dd", null, [
                x(De, {
                  value: e.record.values[y.attr],
                  attribute: y,
                  names: e.names,
                  onNavigate: f[0] || (f[0] = (m) => l("navigate", m))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ]))), 128))
      ])) : R("", !0),
      p.value.length ? (n(), s("section", Jr, [
        a("details", null, [
          a("summary", Xr, [
            x(b(T), {
              icon: "tabler:chevron-right",
              class: "crm-more-caret",
              "aria-hidden": "true"
            }),
            f[2] || (f[2] = a("span", null, "More fields", -1)),
            a("small", null, d(p.value.length), 1)
          ]),
          a("dl", Zr, [
            (n(!0), s(W, null, Y(p.value, (N) => (n(), s("div", {
              key: N.attr,
              class: te({ stacked: I(N) })
            }, [
              a("dt", null, d(N.label || N.attr), 1),
              a("dd", null, [
                x(De, {
                  value: e.record.values[N.attr],
                  attribute: N,
                  names: e.names,
                  onNavigate: f[1] || (f[1] = (y) => l("navigate", y))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ])
      ])) : R("", !0)
    ], 64));
  }
}), to = { class: "crm-card crm-timeline-card" }, ao = { class: "crm-card-head" }, no = { key: 0 }, lo = {
  key: 0,
  class: "crm-inline-error",
  role: "status",
  "data-test": "link-error"
}, so = {
  key: 1,
  class: "crm-kinds",
  role: "group",
  "aria-label": "Show activity"
}, ro = ["aria-pressed"], oo = ["aria-pressed", "onClick"], io = {
  key: 2,
  class: "crm-timeline"
}, co = { class: "crm-activity-icon" }, uo = { class: "crm-timeline-body" }, vo = { class: "crm-timeline-head" }, mo = {
  key: 0,
  class: "crm-timeline-ago"
}, fo = ["datetime"], bo = { class: "crm-timeline-facts" }, yo = {
  key: 0,
  class: "crm-fact",
  "data-test": "activity-source"
}, po = {
  key: 0,
  class: "crm-timeline-people",
  "data-test": "activity-people"
}, ho = ["title"], go = {
  key: 0,
  class: "crm-muted"
}, ko = {
  key: 0,
  class: "crm-timeline-said",
  "data-test": "activity-body"
}, _o = ["id"], $o = ["aria-expanded", "aria-controls", "onClick"], wo = {
  key: 1,
  class: "crm-timeline-links",
  "data-test": "activity-links"
}, Co = ["href", "onClick"], jo = ["href"], So = {
  key: 2,
  class: "crm-timeline-anchor",
  "data-test": "activity-anchor"
}, xo = ["onClick"], Io = { key: 1 }, Ro = {
  key: 3,
  class: "crm-timeline-details",
  "data-test": "activity-details"
}, Mo = {
  key: 3,
  class: "crm-empty-copy"
}, No = ["disabled"], To = 100, Gt = 3, Ao = /* @__PURE__ */ ce({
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
  setup(e, { emit: r }) {
    const t = e, l = r, o = L({}), i = L("");
    let p = 0;
    function I(S) {
      const j = fa(S, t.recordId);
      if (!j) return { name: "", route: "" };
      const k = t.names[j];
      return { name: k?.name || Ct(j), route: k?.type ? Ce(k.type, j) : "" };
    }
    const C = L(""), f = g(() => Pr(t.activities)), N = g(() => {
      const S = f.value.some((j) => j.key === C.value) ? C.value : "";
      return S ? t.activities.filter((j) => (j.activity_type || "").trim().toLowerCase() === S) : t.activities;
    });
    de(() => t.recordId, () => {
      C.value = "", y.value = /* @__PURE__ */ new Set();
    });
    const y = L(/* @__PURE__ */ new Set()), m = gt();
    function $(S) {
      const j = new Set(y.value);
      j.delete(S) || j.add(S), y.value = j;
    }
    const _ = g(() => N.value.map((S) => {
      const j = Dr(S), k = Fr(j), P = He(S.occurred_at), J = na(S.occurred_at), z = Mr(S, t.selfEmail), Z = I(S);
      return {
        id: S.activity_id,
        title: Ir(S),
        icon: Cr(S.activity_type),
        occurredAt: S.occurred_at || "",
        when: P || "Date unavailable",
        ago: /ago|now/.test(J) ? J : "",
        facts: Or(S),
        people: z.slice(0, Gt),
        hidden: Math.max(0, z.length - Gt),
        href: Lr(S, o.value),
        source: da(S),
        body: j,
        excerpt: k.text,
        more: k.more,
        links: Br(S),
        details: qr(S),
        anchorName: Z.name,
        anchorRoute: Z.route
      };
    })), h = (S, j) => `${S} ${j.toLowerCase()}${S === 1 ? "" : j.toLowerCase() === "activity" ? " entries" : "s"}`, A = g(() => f.value.map((S) => h(S.count, S.label)).join(", "));
    async function q(S) {
      const j = ++p;
      i.value = "";
      const k = Nr(S);
      if (!k.length || !Dt) {
        o.value = {};
        return;
      }
      try {
        const P = {};
        for (const J of Tr(k, To)) {
          const { data: z } = await Dt.get(`/api/v1/meetings?limit=${J.length}&external_ids=${encodeURIComponent(J.join(","))}`);
          if (z?.success !== !0) throw new Error(typeof z?.error == "string" && z.error ? z.error : "The meetings behind these calls could not be read.");
          Object.assign(P, Ar(z.items));
        }
        if (j !== p) return;
        o.value = P;
      } catch (P) {
        if (j !== p) return;
        o.value = {}, i.value = P instanceof Error && P.message ? P.message : "The meetings behind these calls could not be read.";
      }
    }
    de(() => t.activities, (S) => {
      S.some(St) ? q(S) : (p++, o.value = {}, i.value = "");
    }, { immediate: !0 });
    function F(S, j) {
      if (!(j.button !== 0 || j.metaKey || j.ctrlKey || j.shiftKey || j.altKey))
        try {
          ne.navigate(S), j.preventDefault();
        } catch {
        }
    }
    return (S, j) => (n(), s("section", to, [
      a("header", ao, [
        a("div", null, [
          j[2] || (j[2] = a("h2", null, "Activity", -1)),
          A.value ? (n(), s("p", no, d(A.value), 1)) : R("", !0)
        ])
      ]),
      i.value ? (n(), s("p", lo, d(i.value) + " The history below is the CRM's own record, without the links that open each call. ", 1)) : R("", !0),
      f.value.length > 1 ? (n(), s("div", so, [
        a("button", {
          type: "button",
          class: "crm-kind",
          "aria-pressed": N.value.length === e.activities.length,
          onClick: j[0] || (j[0] = (k) => C.value = "")
        }, "All", 8, ro),
        (n(!0), s(W, null, Y(f.value, (k) => (n(), s("button", {
          key: k.key,
          type: "button",
          class: "crm-kind",
          "aria-pressed": C.value === k.key,
          onClick: (P) => C.value = C.value === k.key ? "" : k.key
        }, [
          H(d(k.label) + " ", 1),
          a("span", null, d(k.count), 1)
        ], 8, oo))), 128))
      ])) : R("", !0),
      _.value.length ? (n(), s("ol", io, [
        (n(!0), s(W, null, Y(_.value, (k) => (n(), s("li", {
          key: k.id
        }, [
          (n(), le(Xt(k.href ? "a" : "div"), {
            class: te(["crm-timeline-row", { open: !!k.href }]),
            href: k.href || void 0,
            onClick: (P) => k.href && F(k.href, P)
          }, {
            default: Qt(() => [
              a("span", co, [
                x(b(T), {
                  icon: k.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              a("span", uo, [
                a("span", vo, [
                  a("strong", null, d(k.title), 1),
                  k.ago ? (n(), s("span", mo, d(k.ago), 1)) : R("", !0)
                ]),
                a("time", {
                  class: "crm-timeline-when",
                  datetime: k.occurredAt
                }, d(k.when), 9, fo),
                a("span", bo, [
                  (n(!0), s(W, null, Y(k.facts, (P) => (n(), s("span", {
                    key: P.key,
                    class: "crm-fact"
                  }, [
                    P.icon ? (n(), le(b(T), {
                      key: 0,
                      icon: P.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : R("", !0),
                    H(d(P.label), 1)
                  ]))), 128)),
                  k.source ? (n(), s("span", yo, [
                    x(b(T), {
                      icon: "tabler:plug-connected",
                      "aria-hidden": "true"
                    }),
                    H(d(k.source), 1)
                  ])) : R("", !0)
                ]),
                k.people.length ? (n(), s("span", po, [
                  j[3] || (j[3] = a("span", { class: "crm-timeline-with" }, "With", -1)),
                  (n(!0), s(W, null, Y(k.people, (P) => (n(), s("span", {
                    key: P.email,
                    title: P.email
                  }, d(P.name), 9, ho))), 128)),
                  k.hidden ? (n(), s("span", go, "+" + d(k.hidden) + " more", 1)) : R("", !0)
                ])) : R("", !0)
              ]),
              k.href ? (n(), le(b(T), {
                key: 0,
                icon: "tabler:arrow-up-right",
                class: "crm-timeline-go",
                "aria-hidden": "true"
              })) : R("", !0)
            ]),
            _: 2
          }, 1032, ["class", "href", "onClick"])),
          k.body ? (n(), s("div", ko, [
            a("p", {
              id: `${b(m)}-${k.id}`,
              class: te({ full: y.value.has(k.id) })
            }, d(y.value.has(k.id) ? k.body : k.excerpt), 11, _o),
            k.more ? (n(), s("button", {
              key: 0,
              type: "button",
              class: "crm-text-button",
              "aria-expanded": y.value.has(k.id),
              "aria-controls": `${b(m)}-${k.id}`,
              onClick: (P) => $(k.id)
            }, d(y.value.has(k.id) ? "Show less" : "Show all"), 9, $o)) : R("", !0)
          ])) : R("", !0),
          k.href || k.links.length ? (n(), s("p", wo, [
            k.href ? (n(), s("a", {
              key: 0,
              href: k.href,
              onClick: (P) => F(k.href, P)
            }, [
              x(b(T), {
                icon: "tabler:calendar-event",
                "aria-hidden": "true"
              }),
              j[4] || (j[4] = H("Open meeting", -1))
            ], 8, Co)) : R("", !0),
            (n(!0), s(W, null, Y(k.links, (P) => (n(), s("a", {
              key: P.key,
              href: P.href,
              target: "_blank",
              rel: "noopener noreferrer"
            }, [
              x(b(T), {
                icon: P.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              H(d(P.label), 1)
            ], 8, jo))), 128))
          ])) : R("", !0),
          k.anchorName ? (n(), s("p", So, [
            x(b(T), {
              icon: "tabler:corner-down-right",
              "aria-hidden": "true"
            }),
            k.anchorRoute ? (n(), s("button", {
              key: 0,
              type: "button",
              onClick: (P) => l("navigate", k.anchorRoute)
            }, d(k.anchorName), 9, xo)) : (n(), s("span", Io, d(k.anchorName), 1))
          ])) : R("", !0),
          k.details.length ? (n(), s("details", Ro, [
            a("summary", null, [
              x(b(T), {
                icon: "tabler:chevron-right",
                class: "crm-more-caret",
                "aria-hidden": "true"
              }),
              j[5] || (j[5] = a("span", null, "Details", -1))
            ]),
            a("dl", null, [
              (n(!0), s(W, null, Y(k.details, (P) => (n(), s("div", {
                key: P.label
              }, [
                a("dt", null, d(P.label), 1),
                a("dd", null, d(P.text), 1)
              ]))), 128))
            ])
          ])) : R("", !0)
        ]))), 128))
      ])) : (n(), s("p", Mo, "Nothing has been logged against this record yet.")),
      e.hasMore ? (n(), s("button", {
        key: 4,
        class: "crm-button crm-timeline-more",
        type: "button",
        disabled: e.loadingMore,
        onClick: j[1] || (j[1] = (k) => l("more"))
      }, d(e.loadingMore ? "Loading…" : "Show earlier activity"), 9, No)) : R("", !0)
    ]));
  }
}), Vo = {
  key: 0,
  class: "crm-card crm-related-card"
}, Lo = { class: "crm-card-head" }, Oo = { class: "crm-related-kind" }, Eo = ["onClick"], Do = { class: "crm-avatar" }, Fo = ["onClick"], Bo = /* @__PURE__ */ ce({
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
  setup(e, { emit: r }) {
    const t = e, l = r, o = pa, i = L(/* @__PURE__ */ new Set()), p = g(() => ya(ba(t.record, t.fields), t.objects).map((m) => ({
      ...m,
      visible: i.value.has(m.type) ? m.rows : m.rows.slice(0, o),
      hidden: i.value.has(m.type) ? 0 : Math.max(0, m.rows.length - o)
    }))), I = g(() => p.value.reduce((m, $) => m + $.rows.length, 0));
    function C(m) {
      return t.objects.find(($) => $.type === m)?.label || ie(m);
    }
    function f(m) {
      return t.names[m.id]?.name || C(m.type);
    }
    function N(m) {
      return Yr(m, t.attributes, t.objectType);
    }
    function y(m) {
      i.value = new Set(i.value).add(m);
      const $ = p.value.find((_) => _.type === m);
      $ && l("hydrate", $.rows.map((_) => _.id));
    }
    return (m, $) => I.value ? (n(), s("section", Vo, [
      a("header", Lo, [
        a("div", null, [
          $[0] || ($[0] = a("h2", null, "Related", -1)),
          a("p", null, d(I.value) + " connected record" + d(I.value === 1 ? "" : "s"), 1)
        ])
      ]),
      (n(!0), s(W, null, Y(p.value, (_) => (n(), s("div", {
        key: _.type,
        class: "crm-related-group"
      }, [
        a("p", Oo, [
          H(d(_.label), 1),
          a("span", null, d(_.rows.length), 1)
        ]),
        (n(!0), s(W, null, Y(_.visible, (h) => (n(), s("button", {
          key: `${h.direction}:${h.attr}:${h.id}`,
          class: "crm-related",
          type: "button",
          onClick: (A) => l("navigate", b(Ce)(h.type, h.id))
        }, [
          a("span", Do, d(b(Ee)(f(h))), 1),
          a("span", null, [
            a("strong", null, d(f(h)), 1),
            a("small", null, d(N(h)), 1)
          ]),
          x(b(T), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, Eo))), 128)),
        _.hidden ? (n(), s("button", {
          key: 0,
          class: "crm-related-more",
          type: "button",
          onClick: (h) => y(_.type)
        }, " Show " + d(_.hidden) + " more ", 9, Fo)) : R("", !0)
      ]))), 128))
    ])) : R("", !0);
  }
}), Po = {
  key: 0,
  class: "crm-state"
}, Uo = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Wo = {
  key: 2,
  class: "crm-state"
}, qo = {
  key: 3,
  class: "crm-record"
}, Ko = { class: "crm-record-hero" }, Yo = { class: "crm-avatar large" }, zo = { class: "crm-record-title" }, Go = { class: "crm-eyebrow" }, Ho = { class: "crm-hero-facts" }, Qo = {
  key: 0,
  class: "crm-hero-fact"
}, Jo = {
  key: 1,
  class: "crm-hero-fact"
}, Xo = {
  key: 2,
  class: "crm-hero-fact"
}, Zo = { class: "crm-record-actions" }, ei = {
  key: 1,
  class: "crm-pill"
}, ti = { class: "crm-record-layout" }, ai = { class: "crm-record-main" }, ni = { class: "crm-card-head" }, li = { class: "crm-record-side" }, Ht = 50, si = /* @__PURE__ */ ce({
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
  emits: ["back", "navigate", "changed"],
  setup(e, { emit: r }) {
    const t = e, l = r, o = L(null), i = L([]), p = L(Ht), I = L(!1), C = L([]), f = L({}), N = L(!0), y = L(!1), m = L(!1), $ = L(""), _ = g(() => Re(t.attributes, t.object.type)), h = g(() => o.value ? Le(o.value, _.value) : Ct(t.recordId)), A = g(() => o.value ? fn(_.value, o.value.values) : {}), q = g(() => na(Kr(i.value))), F = g(() => [tt(_.value)?.attr, A.value.status?.attr].filter((B) => !!B)), S = g(() => i.value.length >= p.value), j = g(() => {
      const B = o.value?.values || {}, M = _.value.find((K) => K.data_type === "email" && bn(B[K.attr]));
      return M ? String(B[M.attr] ?? "") : "";
    }), k = L(/* @__PURE__ */ new Set()), P = g(() => C.value.filter((B) => k.value.has(B.tag)));
    async function J(B) {
      await Promise.all(B.map(async (M) => {
        await hr(M.tag), customElements.get(M.tag) && k.value.add(M.tag);
      }));
    }
    async function z(B, M) {
      const K = zr(ba(B, _.value), t.objects);
      for (const ye of M) {
        const Q = fa(ye, t.recordId);
        Q && !K.includes(Q) && K.push(Q);
      }
      const fe = {};
      K.length && Ze(await Ie(t.crmId, K), t.object.type, fe, t.attributes), f.value = fe;
    }
    async function Z(B) {
      const M = B.filter((K) => !f.value[K]);
      if (M.length)
        try {
          const K = { ...f.value };
          Ze(await Ie(t.crmId, M), t.object.type, K, t.attributes), f.value = K;
        } catch (K) {
          ne.toast({ severity: "error", summary: "Could not read connected record names", detail: re(K, "CRM query failed.") });
        }
    }
    async function O(B = {}) {
      B.background || (N.value = !0, $.value = "");
      try {
        const [M, K, fe] = await Promise.all([
          yn(t.crmId, t.recordId),
          vt(t.crmId, t.recordId, p.value),
          pn(t.crmId, t.object.type)
        ]);
        o.value = M, i.value = K, C.value = fe, J(fe), await z(M, K), $.value = "";
      } catch (M) {
        B.background || ($.value = re(M, "Record could not load."));
      } finally {
        B.background || (N.value = !1);
      }
    }
    async function E() {
      if (I.value) return;
      I.value = !0;
      const B = p.value + Ht;
      try {
        i.value = await vt(t.crmId, t.recordId, B), p.value = B, await z(o.value, i.value);
      } catch (M) {
        ne.toast({ severity: "error", summary: "Could not load earlier activity", detail: re(M, "CRM query failed.") });
      } finally {
        I.value = !1;
      }
    }
    async function w(B) {
      if (!o.value) return;
      const M = Un(t.recordId, t.object.type, _.value, o.value.values, B);
      if (!M.length) {
        m.value = !1;
        return;
      }
      y.value = !0;
      try {
        await Xe(t.crmId, M), ne.toast({ severity: "success", summary: "Record saved", detail: h.value }), m.value = !1, await O(), l("changed");
      } catch (K) {
        ne.toast({ severity: "error", summary: "Could not save record", detail: re(K, "CRM write failed.") });
      } finally {
        y.value = !1;
      }
    }
    async function D() {
      if (await ne.confirm({ header: `Delete ${ge(t.object).toLowerCase()}`, message: `Delete ${h.value}? This cannot be undone.`, icon: "tabler:trash", acceptLabel: "Delete", rejectLabel: "Cancel", acceptClass: "p-button-danger" }))
        try {
          await Xe(t.crmId, [{ type: je.recordDeleted, body: { record_id: t.recordId, object_type: t.object.type } }]), ne.toast({ severity: "success", summary: "Record deleted", detail: h.value }), l("changed"), l("back");
        } catch (M) {
          ne.toast({ severity: "error", summary: "Could not delete record", detail: re(M, "CRM write failed.") });
        }
    }
    return de(() => t.revision, () => {
      O({ background: !0 });
    }), Fe(() => O()), (B, M) => N.value ? (n(), s("div", Po, [
      x(b(T), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      M[9] || (M[9] = H(" Loading record…", -1))
    ])) : $.value ? (n(), s("div", Uo, [
      x(b(T), { icon: "tabler:alert-circle" }),
      a("div", null, [
        M[10] || (M[10] = a("strong", null, "Record could not load", -1)),
        a("span", null, d($.value), 1)
      ]),
      a("button", {
        class: "crm-button",
        onClick: M[0] || (M[0] = (K) => O())
      }, "Try again")
    ])) : o.value ? (n(), s("article", qo, [
      a("header", Ko, [
        a("button", {
          class: "crm-icon-button",
          "aria-label": "Back",
          onClick: M[2] || (M[2] = (K) => l("back"))
        }, [
          x(b(T), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        a("span", Yo, d(b(Ee)(h.value)), 1),
        a("div", zo, [
          a("span", Go, d(b(ge)(e.object)), 1),
          a("h1", null, d(h.value), 1),
          a("div", Ho, [
            A.value.relation ? (n(), s("span", Qo, [
              a("small", null, d(A.value.relation.label || A.value.relation.attr), 1),
              x(De, {
                value: o.value.values[A.value.relation.attr],
                attribute: A.value.relation,
                names: f.value,
                onNavigate: M[3] || (M[3] = (K) => l("navigate", K))
              }, null, 8, ["value", "attribute", "names"])
            ])) : R("", !0),
            A.value.status ? (n(), s("span", Jo, [
              a("small", null, d(A.value.status.label || A.value.status.attr), 1),
              x(De, {
                value: o.value.values[A.value.status.attr],
                attribute: A.value.status,
                names: f.value
              }, null, 8, ["value", "attribute", "names"])
            ])) : R("", !0),
            q.value ? (n(), s("span", Xo, [
              M[12] || (M[12] = a("small", null, "Last touch", -1)),
              a("span", null, d(q.value), 1)
            ])) : R("", !0)
          ])
        ]),
        a("div", Zo, [
          e.canWrite ? (n(), s(W, { key: 0 }, [
            a("button", {
              class: "crm-button danger-text",
              onClick: D
            }, [
              x(b(T), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              M[13] || (M[13] = H("Delete", -1))
            ]),
            a("button", {
              class: "crm-button primary",
              onClick: M[4] || (M[4] = (K) => m.value = !0)
            }, [
              x(b(T), {
                icon: "tabler:edit",
                "aria-hidden": "true"
              }),
              M[14] || (M[14] = H("Edit", -1))
            ])
          ], 64)) : (n(), s("span", ei, [
            x(b(T), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            M[15] || (M[15] = H("Read-only", -1))
          ]))
        ])
      ]),
      a("div", ti, [
        a("div", ai, [
          x(eo, {
            record: o.value,
            fields: _.value,
            names: f.value,
            stated: F.value,
            onNavigate: M[5] || (M[5] = (K) => l("navigate", K))
          }, null, 8, ["record", "fields", "names", "stated"]),
          x(Bo, {
            record: o.value,
            fields: _.value,
            attributes: e.attributes,
            objects: e.objects,
            names: f.value,
            "object-type": e.object.type,
            onNavigate: M[6] || (M[6] = (K) => l("navigate", K)),
            onHydrate: Z
          }, null, 8, ["record", "fields", "attributes", "objects", "names", "object-type"]),
          (n(!0), s(W, null, Y(P.value, (K) => (n(), s("section", {
            key: K.tag,
            class: "crm-card crm-panel-card"
          }, [
            a("header", ni, [
              a("div", null, [
                a("h2", null, d(K.title), 1)
              ])
            ]),
            (n(), le(Xt(K.tag), {
              class: "crm-panel-body",
              "record-id": e.recordId,
              "crm-id": e.crmId,
              "object-type": e.object.type
            }, null, 8, ["record-id", "crm-id", "object-type"]))
          ]))), 128))
        ]),
        a("div", li, [
          x(Ao, {
            activities: i.value,
            "self-email": j.value,
            "record-id": e.recordId,
            names: f.value,
            "has-more": S.value,
            "loading-more": I.value,
            onMore: E,
            onNavigate: M[7] || (M[7] = (K) => l("navigate", K))
          }, null, 8, ["activities", "self-email", "record-id", "names", "has-more", "loading-more"])
        ])
      ]),
      m.value ? (n(), le(ca, {
        key: 0,
        "crm-id": e.crmId,
        title: `Edit ${h.value}`,
        attributes: _.value,
        schema: e.attributes,
        record: o.value,
        saving: y.value,
        onClose: M[8] || (M[8] = (K) => m.value = !1),
        onSave: w
      }, null, 8, ["crm-id", "title", "attributes", "schema", "record", "saving"])) : R("", !0)
    ])) : (n(), s("div", Wo, [
      x(b(T), { icon: "tabler:file-off" }),
      M[11] || (M[11] = a("div", null, [
        a("strong", null, "Record not found"),
        a("span", null, "It may have been removed.")
      ], -1)),
      a("button", {
        class: "crm-button",
        onClick: M[1] || (M[1] = (K) => l("back"))
      }, "Back to " + d(e.object.label), 1)
    ]));
  }
}), ri = { class: "crm-page crm-review" }, oi = { class: "crm-review-bar" }, ii = { class: "crm-chip" }, ci = {
  key: 0,
  class: "crm-state"
}, ui = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, di = {
  key: 2,
  class: "crm-empty"
}, vi = { class: "crm-empty-icon" }, mi = {
  key: 3,
  class: "crm-review-wrap"
}, fi = {
  key: 0,
  class: "crm-review-group"
}, bi = { class: "crm-card-head" }, yi = { class: "crm-merge-grid" }, pi = { class: "crm-merge-who" }, hi = { class: "crm-avatar small" }, gi = { class: "crm-flag" }, ki = { class: "crm-merge-id" }, _i = { class: "crm-merge-vals" }, $i = {
  key: 0,
  class: "crm-muted"
}, wi = { class: "crm-conf-line" }, Ci = ["disabled"], ji = { class: "crm-review-foot" }, Si = 50, xi = /* @__PURE__ */ ce({
  __name: "ReviewQueue",
  props: {
    crmId: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean }
  },
  setup(e) {
    const r = e, t = L([]), l = L({}), o = L(!0), i = L(""), p = g(() => Object.fromEntries(r.objects.map((q) => [q.type, q.label]))), I = g(() => {
      const q = t.value.length;
      return `${q} merge suggestion${q === 1 ? "" : "s"}`;
    }), C = g(() => !t.value.length);
    function f(q) {
      const F = l.value[q];
      return F ? Le(F, Re(r.attributes, F.object_type)) : Ct(q);
    }
    function N(q) {
      const F = l.value[q];
      if (!F) return [];
      const S = Re(r.attributes, F.object_type), j = tt(S)?.attr, k = S.filter((J) => J.attr !== j && _t(J) === "main" && xe(J).list !== !1), P = [];
      for (const J of k) {
        const z = F.values[J.attr];
        if (z == null || z === "") continue;
        const Z = J.data_type === "relation" ? $t(z, void 0, Oe(J)).map((O) => O.label).join(", ") : wt(z, J);
        if (Z && Z !== "—" && P.push({ attr: J.attr, label: J.label, value: Z }), P.length === 4) break;
      }
      return P;
    }
    function y(q) {
      return Cn(q.confidence ?? 0);
    }
    function m(q) {
      return jn(q.confidence ?? 0);
    }
    function $(q) {
      return `${m(q)} confidence`;
    }
    function _(q) {
      return Sn(q.reason || "");
    }
    async function h() {
      o.value = !0, i.value = "";
      try {
        const q = await ea(r.crmId, { limit: Si });
        t.value = q.rows;
        const F = /* @__PURE__ */ new Set();
        for (const j of q.rows)
          F.add(j.left_id), F.add(j.right_id);
        const S = {};
        if (F.size) for (const j of await Ie(r.crmId, [...F])) S[j.record_id] = j;
        l.value = S;
      } catch (q) {
        i.value = re(q, "Review queue could not load.");
      } finally {
        o.value = !1;
      }
    }
    function A() {
      ne.navigate("/inbox");
    }
    return de(() => r.crmId, h), Fe(h), (q, F) => (n(), s("section", ri, [
      a("header", oi, [
        F[1] || (F[1] = a("div", null, [
          a("span", { class: "crm-eyebrow" }, "Queues"),
          a("h1", null, "Needs review")
        ], -1)),
        a("span", ii, d(I.value), 1),
        F[2] || (F[2] = a("span", { class: "crm-grow" }, null, -1)),
        a("button", {
          class: "crm-button",
          onClick: A
        }, [
          x(b(T), { icon: "tabler:inbox" }),
          F[0] || (F[0] = H("Open review inbox", -1))
        ])
      ]),
      o.value ? (n(), s("div", ci, [
        x(b(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        F[3] || (F[3] = H(" Loading review queue…", -1))
      ])) : i.value ? (n(), s("div", ui, [
        x(b(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          F[4] || (F[4] = a("strong", null, "Review queue could not load", -1)),
          a("span", null, d(i.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: h
        }, "Try again")
      ])) : C.value ? (n(), s("div", di, [
        a("span", vi, [
          x(b(T), { icon: "tabler:checks" })
        ]),
        F[5] || (F[5] = a("h2", null, "Nothing to review", -1)),
        F[6] || (F[6] = a("p", null, "Possible duplicate records appear here when identity resolution finds a match.", -1))
      ])) : (n(), s("div", mi, [
        t.value.length ? (n(), s("section", fi, [
          F[10] || (F[10] = a("h2", { class: "crm-review-h" }, "Merge suggestions", -1)),
          (n(!0), s(W, null, Y(t.value, (S) => (n(), s("article", {
            key: `${S.left_id}:${S.right_id}`,
            class: "crm-card crm-merge"
          }, [
            a("header", bi, [
              a("div", null, [
                F[7] || (F[7] = a("h2", null, "Possible duplicate", -1)),
                a("p", null, d(p.value[S.object_type] || S.object_type), 1)
              ]),
              a("span", {
                class: te(["crm-pill", `tone-${m(S)}`])
              }, d(y(S)) + "% · " + d(_(S)), 3)
            ]),
            a("div", yi, [
              (n(!0), s(W, null, Y([{ id: S.left_id, tag: "Record A" }, { id: S.right_id, tag: "Record B" }], (j) => (n(), s("div", {
                key: j.id,
                class: "crm-merge-col"
              }, [
                a("div", pi, [
                  a("span", hi, d(b(Ee)(f(j.id))), 1),
                  a("strong", null, d(f(j.id)), 1),
                  a("span", gi, d(j.tag), 1)
                ]),
                a("code", ki, d(j.id), 1),
                a("dl", _i, [
                  (n(!0), s(W, null, Y(N(j.id), (k) => (n(), s("div", {
                    key: k.attr
                  }, [
                    a("dt", null, d(k.label), 1),
                    a("dd", null, d(k.value), 1)
                  ]))), 128)),
                  N(j.id).length ? R("", !0) : (n(), s("p", $i, "No hydrated field values."))
                ])
              ]))), 128))
            ]),
            a("div", wi, [
              a("span", {
                class: te(["crm-meter", `tone-${m(S)}`])
              }, [
                a("i", {
                  style: Wa({ width: y(S) + "%" })
                }, null, 4)
              ], 2),
              a("span", null, d($(S)), 1),
              F[9] || (F[9] = a("span", { class: "crm-grow" }, null, -1)),
              a("button", {
                class: "crm-button primary",
                disabled: !e.canWrite,
                onClick: A
              }, [
                x(b(T), { icon: "tabler:external-link" }),
                F[8] || (F[8] = H("Resolve in inbox", -1))
              ], 8, Ci)
            ])
          ]))), 128))
        ])) : R("", !0),
        a("p", ji, [
          x(b(T), { icon: "tabler:info-circle" }),
          F[11] || (F[11] = H(" Decisions are recorded through the review inbox so the durable Block resumes correctly.", -1))
        ])
      ]))
    ]));
  }
}), Ii = ["data-route", "data-record-id"], Ri = {
  key: 0,
  class: "crm-state full"
}, Mi = {
  key: 1,
  class: "crm-chooser full",
  "aria-label": "Create your CRM workspace"
}, Ni = { class: "crm-chooser-card" }, Ti = { class: "crm-chooser-mark" }, Ai = { key: 1 }, Vi = {
  key: 2,
  class: "crm-chooser full",
  role: "dialog",
  "aria-label": "Choose a CRM workspace"
}, Li = { class: "crm-chooser-card" }, Oi = { class: "crm-chooser-mark" }, Ei = { class: "crm-chooser-list" }, Di = ["onClick"], Fi = { class: "crm-object-icon" }, Bi = {
  key: 3,
  class: "crm-state full error",
  role: "alert"
}, Pi = { class: "crm-content" }, Ui = {
  key: 2,
  class: "crm-state full",
  "data-test": "unresolved-record"
}, Wi = {
  key: 5,
  class: "crm-state full",
  "data-test": "unknown-object"
}, qi = {
  key: 6,
  class: "crm-state full"
}, Ki = 300, Yi = 2e3, zi = 3e4, Gi = /* @__PURE__ */ ce({
  __name: "CrmSurface",
  setup(e) {
    const r = Da(), t = Fa(), l = L(null), o = L(!0), i = L(""), p = L(!1), I = L(!1), C = L(!0), f = L(null), N = L(""), y = L(0);
    let m, $ = null, _, h = 0, A = Date.now();
    function q(G) {
      return G ? JSON.stringify([G.crm_id, G.workspace_label, G.can_write, G.objects, G.attributes, G.pipelines, G.views]) : "";
    }
    async function F() {
      const G = h;
      try {
        const V = await Kt(fe.value);
        if (G !== h) return;
        if (Yt(V)) {
          p.value = !0, I.value = V.can_create, l.value = null, m?.();
          return;
        }
        if (q(V) === q(l.value)) return;
        l.value = V, C.value = V.can_write;
      } catch {
      }
    }
    async function S() {
      const G = h, V = l.value?.crm_id;
      if (!V) return;
      try {
        await kn(V);
      } catch {
        return;
      }
      if (G !== h) return;
      y.value++;
      const ee = Date.now();
      ee - A < zi || (A = ee, F());
    }
    const j = In(() => {
      S();
    }, { quietMs: Ki, maxWaitMs: Yi }), k = /* @__PURE__ */ new Set(["review", "model"]), P = L(null);
    de(() => r.value?.route, (G) => {
      const V = String(G ?? "").replace(/^\/+|\/+$/g, "");
      $ && V !== $ || (P.value = V, $ = null);
    });
    const J = g(() => {
      const G = String(P.value ?? r.value?.route ?? "").replace(/^\/+|\/+$/g, "");
      return G === r.value?.entryId ? "" : G;
    }), z = g(() => J.value.split("/").filter(Boolean)), Z = g(() => k.has(z.value[0]) ? z.value[0] : "records"), O = g(() => Z.value === "records" ? z.value[0] ?? "" : ""), E = g(() => {
      const G = l.value?.objects || [];
      return Z.value !== "records" || O.value === "" ? G[0] : G.find((V) => V.type === O.value);
    }), w = g(() => O.value !== "" && (l.value?.objects || []).length > 0 && !E.value ? O.value : ""), D = g(() => E.value !== void 0 && E.value.type === O.value ? hn(z.value) : { kind: "none" }), B = g(() => D.value.kind === "record" ? D.value.recordId : void 0), M = g(() => D.value.kind === "unresolvable" ? D.value.segment : ""), K = g(() => String(r.value?.entryId || "").trim() || String(r.value?.componentId || "").trim()), fe = g(() => N.value || K.value), ye = g(() => l.value?.workspace_label || "");
    function Q(G) {
      const V = G.replace(/^\//, "");
      $ = V, r.value?.entryId || t("navigate", { route: V }), P.value = V, _ && clearTimeout(_), _ = setTimeout(() => {
        $ = null;
      }, 1e3);
    }
    async function ve() {
      const G = ++h;
      o.value = !0, i.value = "", f.value = null, p.value = !1;
      try {
        const V = await Kt(fe.value);
        if (G !== h) return;
        if (Yt(V)) {
          p.value = !0, I.value = V.can_create, l.value = null, m?.();
          return;
        }
        l.value = V, C.value = V.can_write, m?.(), m = Ka(`kickside.thread.${V.crm_id}`, () => j.signal());
      } catch (V) {
        if (G !== h) return;
        V instanceof gn ? (f.value = V.candidates, l.value = null) : i.value = re(V, "CRM could not be opened.");
      } finally {
        G === h && (o.value = !1);
      }
    }
    function Ne() {
      N.value = "", ve();
    }
    function at(G) {
      N.value = G.id, ve();
    }
    function Be(G) {
      G.crm_id !== l.value?.crm_id && (N.value = G.crm_id, ve());
    }
    return Fe(ve), Jt(() => {
      h++, m?.(), j.cancel(), _ && clearTimeout(_);
    }), (G, V) => (n(), s("main", {
      class: "crm-app",
      "data-route": J.value,
      "data-record-id": B.value || ""
    }, [
      o.value ? (n(), s("div", Ri, [
        x(b(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        V[4] || (V[4] = H(" Opening CRM…", -1))
      ])) : p.value ? (n(), s("section", Mi, [
        a("div", Ni, [
          a("span", Ti, [
            x(b(T), {
              icon: "tabler:address-book",
              "aria-hidden": "true"
            })
          ]),
          a("h1", null, d(I.value ? "Create your CRM" : "No CRM workspace is available"), 1),
          I.value ? (n(), s(W, { key: 0 }, [
            V[5] || (V[5] = a("p", null, "Start with one workspace. Its objects, fields, and pipelines stay configuration-driven.", -1)),
            x(xn, {
              mode: "initial",
              onCreated: at
            })
          ], 64)) : (n(), s("p", Ai, "An administrator can create a CRM workspace and share it with you."))
        ])
      ])) : f.value ? (n(), s("section", Vi, [
        a("div", Li, [
          a("span", Oi, [
            x(b(T), {
              icon: "tabler:versions",
              "aria-hidden": "true"
            })
          ]),
          V[6] || (V[6] = a("h1", null, "Choose a workspace", -1)),
          V[7] || (V[7] = a("p", null, "You can reach more than one CRM. Pick which one to open.", -1)),
          a("div", Ei, [
            (n(!0), s(W, null, Y(f.value, (ee) => (n(), s("button", {
              key: ee.crm_id,
              onClick: (xt) => Be(ee)
            }, [
              a("span", Fi, [
                x(b(T), {
                  icon: "tabler:address-book",
                  "aria-hidden": "true"
                })
              ]),
              a("span", null, [
                a("strong", null, d(ee.label), 1),
                a("small", null, d(ee.component_id), 1)
              ]),
              x(b(T), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ], 8, Di))), 128))
          ])
        ])
      ])) : i.value || !l.value ? (n(), s("div", Bi, [
        x(b(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          V[8] || (V[8] = a("strong", null, "CRM could not open", -1)),
          a("span", null, d(i.value || "No CRM data was returned."), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: ve
        }, "Try again")
      ])) : (n(), s(W, { key: 4 }, [
        x(Fn, {
          "crm-id": l.value.crm_id,
          objects: l.value.objects,
          "active-object": E.value?.type,
          "active-surface": Z.value,
          "workspace-label": ye.value,
          "can-write": C.value,
          revision: y.value,
          onNavigate: Q
        }, null, 8, ["crm-id", "objects", "active-object", "active-surface", "workspace-label", "can-write", "revision"]),
        a("section", Pi, [
          Z.value === "review" ? (n(), le(xi, {
            key: 0,
            "crm-id": l.value.crm_id,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": C.value
          }, null, 8, ["crm-id", "objects", "attributes", "can-write"])) : Z.value === "model" ? (n(), le(wn, {
            key: 1,
            "crm-id": l.value.crm_id,
            initial: l.value,
            "can-write": C.value,
            "can-delete": l.value.can_delete === !0,
            onChanged: V[0] || (V[0] = (ee) => l.value = ee),
            onDeleted: Ne
          }, null, 8, ["crm-id", "initial", "can-write", "can-delete"])) : E.value && M.value ? (n(), s("div", Ui, [
            x(b(T), { icon: "tabler:file-off" }),
            a("div", null, [
              V[9] || (V[9] = a("strong", null, "Record not found", -1)),
              a("span", null, "This address does not name a record in " + d(E.value.label) + ".", 1)
            ]),
            a("button", {
              class: "crm-button",
              onClick: V[1] || (V[1] = (ee) => Q(E.value.type))
            }, "Back to " + d(E.value.label), 1)
          ])) : E.value && B.value ? (n(), le(si, {
            key: B.value,
            "crm-id": l.value.crm_id,
            "record-id": B.value,
            object: E.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": C.value,
            revision: y.value,
            onBack: V[2] || (V[2] = (ee) => Q(E.value.type)),
            onNavigate: Q,
            onChanged: ve
          }, null, 8, ["crm-id", "record-id", "object", "objects", "attributes", "can-write", "revision"])) : E.value ? (n(), le(yr, {
            key: E.value.type,
            "crm-id": l.value.crm_id,
            object: E.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            pipelines: l.value.pipelines,
            views: l.value.views,
            "can-write": C.value,
            revision: y.value,
            onNavigate: Q,
            onChanged: ve
          }, null, 8, ["crm-id", "object", "objects", "attributes", "pipelines", "views", "can-write", "revision"])) : w.value ? (n(), s("div", Wi, [
            x(b(T), { icon: "tabler:category-off" }),
            a("div", null, [
              V[10] || (V[10] = a("strong", null, "Not found", -1)),
              a("span", null, "This CRM has nothing called “" + d(w.value) + "”.", 1)
            ]),
            l.value.objects[0] ? (n(), s("button", {
              key: 0,
              class: "crm-button",
              onClick: V[3] || (V[3] = (ee) => Q(l.value.objects[0].type))
            }, "Back to " + d(l.value.objects[0].label), 1)) : R("", !0)
          ])) : (n(), s("div", qi, [
            x(b(T), { icon: "tabler:category-off" }),
            V[11] || (V[11] = a("div", null, [
              a("strong", null, "No CRM objects"),
              a("span", null, "Define objects in System settings under CRM to begin.")
            ], -1))
          ]))
        ])
      ], 64))
    ], 8, Ii));
  }
}), lc = {
  rootComponent: Gi,
  plugins: [Ba]
};
export {
  lc as mountConfig
};
//# sourceMappingURL=surface-mount-BiPVaC42.js.map

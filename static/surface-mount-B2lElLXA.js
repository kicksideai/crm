import { u as Da, a as Fa, P as Ba } from "./wc-runtime-Be-ICKk2.js";
import { defineComponent as ce, ref as L, computed as g, watch as de, onMounted as Fe, openBlock as n, createElementBlock as s, createElementVNode as a, createVNode as x, unref as b, createTextVNode as H, toDisplayString as u, Fragment as U, renderList as Y, normalizeClass as te, createCommentVNode as R, createBlock as le, withDirectives as Qe, vModelSelect as Pa, withKeys as ut, withModifiers as et, vModelText as dt, useId as gt, reactive as Ua, withCtx as Qt, onBeforeUnmount as Jt, resolveDynamicComponent as Xt, normalizeStyle as Wa } from "vue";
import { Icon as T } from "@iconify/vue";
import { host as ne, loadByTagName as qa, api as Dt, on as Ka } from "@wippy-fe/proxy";
import { c as Zt, a as ea, r as kt, t as tt, f as xe, d as _t, s as Je, e as be, h as ie, g as Le, o as Re, i as Ya, j as za, O as Ft, k as Oe, l as Bt, n as Ga, p as Ha, q as Pt, w as Qa, u as $t, v as wt, x as ta, y as aa, z as Ja, A as Xa, B as Za, C as en, D as tn, E as ge, F as we, G as Ee, H as He, I as an, J as Ut, K as vt, m as re, L as Wt, M as Ie, N as nn, P as Xe, Q as ln, R as sn, S as Ze, T as rn, U as on, V as cn, W as qt, X as un, Y as dn, Z as vn, _ as na, $ as Ct, a0 as mn, a1 as fn, a2 as bn, a3 as yn, a4 as pn, b as Kt, a5 as Yt, a6 as hn, a7 as gn } from "./crm-api-C0KE2rw8.js";
import { _ as kn } from "./RecordPickerControl.vue_vue_type_script_setup_true_lang-DAG88Yg9.js";
import { s as _n, _ as $n } from "./CrmSettings.vue_vue_type_script_setup_true_lang-DDmVBwdP.js";
import { c as wn, a as Cn, r as jn } from "./model-COKQFUj6.js";
import { _ as Sn } from "./CrmCreate.vue_vue_type_script_setup_true_lang-DwR5ZdoX.js";
function xn(e, r) {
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
const In = { class: "crm-rail" }, Rn = { class: "crm-brand" }, Mn = { class: "crm-brand-mark" }, Nn = { class: "crm-rail-scope" }, Tn = {
  class: "crm-rail-nav",
  "aria-label": "CRM objects"
}, Vn = ["onClick"], An = {
  key: 0,
  class: "crm-rail-count"
}, Ln = {
  class: "crm-rail-nav",
  "aria-label": "CRM queues"
}, On = {
  key: 0,
  class: "crm-rail-badge"
}, En = {
  class: "crm-rail-nav",
  "aria-label": "CRM data model"
}, Dn = /* @__PURE__ */ ce({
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
    const t = e, l = r, o = L({}), i = L(0), y = g(() => t.activeSurface || "records");
    function I(p) {
      return p >= 1e3 ? `${(p / 1e3).toFixed(p >= 1e4 ? 0 : 1)}k` : String(p);
    }
    async function C() {
      const p = await Promise.all(t.objects.map(async ($) => {
        try {
          return [$.type, await Zt(t.crmId, $.type)];
        } catch {
          return null;
        }
      })), m = {};
      for (const $ of p) $ && (m[$[0]] = $[1]);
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
    return de(() => [t.crmId, t.objects, t.revision], N), Fe(N), (p, m) => (n(), s("aside", In, [
      a("div", Rn, [
        a("span", Mn, [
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
      a("div", Nn, [
        a("span", null, [
          m[4] || (m[4] = H("Workspace ", -1)),
          a("strong", null, u(e.workspaceLabel || "CRM"), 1)
        ])
      ]),
      m[8] || (m[8] = a("div", { class: "crm-rail-label" }, "Objects", -1)),
      a("nav", Tn, [
        (n(!0), s(U, null, Y(e.objects, ($) => (n(), s("button", {
          key: $.type,
          class: te({ active: y.value === "records" && e.activeObject === $.type }),
          onClick: (_) => l("navigate", $.type)
        }, [
          x(b(T), {
            icon: $.icon || "tabler:category",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          a("span", null, u($.label || $.type), 1),
          o.value[$.type] !== void 0 ? (n(), s("b", An, u(I(o.value[$.type])), 1)) : R("", !0)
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
      a("nav", Ln, [
        a("button", {
          class: te({ active: y.value === "review" }),
          onClick: m[1] || (m[1] = ($) => l("navigate", "review"))
        }, [
          x(b(T), {
            icon: "tabler:git-merge",
            "aria-hidden": "true"
          }),
          m[6] || (m[6] = a("span", null, "Needs review", -1)),
          i.value ? (n(), s("b", On, u(i.value), 1)) : R("", !0)
        ], 2)
      ]),
      m[10] || (m[10] = a("div", { class: "crm-rail-label" }, "Model", -1)),
      a("nav", En, [
        a("button", {
          class: te({ active: y.value === "model" }),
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
function Fn(e) {
  return { kind: e.kind, type: e.type, id: e.id };
}
function mt(e, r, t, l, o) {
  return {
    type: e,
    body: {
      record_id: r,
      object_type: t,
      attr: l.attr,
      reference: Fn(o),
      ...l.config?.relation ? { relation: l.config.relation } : {}
    }
  };
}
function ft(e, r) {
  const t = /* @__PURE__ */ new Map(), l = new Set(e.filter((i) => i.data_type === "relation").map((i) => i.attr)), o = {};
  for (const [i, y] of Object.entries(r))
    l.has(i) ? t.set(i, kt(y)) : o[i] = y;
  for (const i of l) t.has(i) || t.set(i, []);
  return { scalars: o, relations: t };
}
function Bn(e, r, t, l) {
  const o = ft(t, l), i = [{ type: je.recordCreated, body: { record_id: e, object_type: r, values: o.scalars } }];
  for (const y of t)
    if (y.data_type === "relation")
      for (const I of o.relations.get(y.attr) || [])
        i.push(mt(je.relationLinked, e, r, y, I));
  return i;
}
function Pn(e, r, t, l, o) {
  const i = ft(t, l), y = ft(t, o), I = {}, C = [], f = /* @__PURE__ */ new Set([...Object.keys(i.scalars), ...Object.keys(y.scalars)]);
  for (const p of f)
    JSON.stringify(i.scalars[p]) !== JSON.stringify(y.scalars[p]) && (y.scalars[p] === void 0 ? C.push(p) : I[p] = y.scalars[p]);
  const N = [];
  (Object.keys(I).length || C.length) && N.push({
    type: je.recordUpdated,
    body: { record_id: e, object_type: r, ...Object.keys(I).length ? { set: I } : {}, ...C.length ? { unset: C } : {} }
  });
  for (const p of t) {
    if (p.data_type !== "relation") continue;
    const m = i.relations.get(p.attr) || [], $ = y.relations.get(p.attr) || [], _ = new Set(m.map(Ke)), h = new Set($.map(Ke));
    for (const V of m)
      h.has(Ke(V)) || N.push(mt(je.relationUnlinked, e, r, p, V));
    for (const V of $)
      _.has(Ke(V)) || N.push(mt(je.relationLinked, e, r, p, V));
  }
  return N;
}
const ke = "$age", Ce = "$last_activity", bt = [
  { key: ke, label: "Age" },
  { key: Ce, label: "Last activity" }
], Un = 6, Wn = 30, qn = 864e5, Kn = {
  stage: ["stage", "deal_stage", "dealstage", "pipeline_stage"],
  owner: ["owner", "owner_name", "deal_owner", "account_owner"],
  created: ["created", "created_at", "created_date", "create_date", "createdate"],
  next_step: ["next_step", "next_steps"],
  tech_stack: ["tech_stack", "technology_stack", "technologies"]
};
function Yn(e, r) {
  return r.includes(be(e.label || "")) || r.includes(be(e.attr));
}
function zn(e, r) {
  if (e.data_type !== "select" || !r) return !1;
  const t = new Set(Je(r).flatMap((o) => [be(o.stage_id), be(o.label)])), l = (e.config?.choices || []).map(Gn);
  return l.length > 0 && l.every((o) => t.has(be(o)));
}
function Gn(e) {
  return String(typeof e == "object" && e !== null ? e.value ?? "" : e ?? "");
}
function yt(e, r, t) {
  const l = r.filter((f) => _t(f) !== "hidden"), o = l.find((f) => xe(f).role === e);
  if (o) return o;
  const i = l.filter((f) => !xe(f).role || xe(f).role === "subtitle");
  if (e === "amount") return i.find((f) => f.data_type === "currency");
  if (e === "stage") {
    const f = i.find((N) => zn(N, t));
    if (f) return f;
  }
  const y = Kn[e] || [], C = (e === "created" ? i.filter((f) => f.data_type === "date" || f.data_type === "datetime") : i).find((f) => Yn(f, y));
  return C || e !== "owner" ? C : i.find((f) => f.data_type === "relation" && f.config?.target?.kind === "principal");
}
function Hn(e, r) {
  const t = tt(e), l = t ? [t.attr] : [], o = e.filter((i) => xe(i).list !== !1);
  if (r) {
    const i = (y) => {
      const I = yt(y, o, r);
      I && !l.includes(I.attr) && l.push(I.attr);
    };
    return i("stage"), i("amount"), i("owner"), l.push(ke, Ce), i("next_step"), i("tech_stack"), l;
  }
  for (const i of o) {
    if (l.length >= Un) break;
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
  return Number.isNaN(t) ? null : Math.max(0, Math.floor((r - t) / qn));
}
const ze = (e, r) => `${e} ${r}${e === 1 ? "" : "s"}`;
function ra(e, r = Date.now()) {
  const t = sa(e, r);
  return t === null ? "" : t === 0 ? "Today" : t < 14 ? ze(t, "day") : t < 60 ? ze(Math.floor(t / 7), "week") : t < 730 ? ze(Math.floor(t / 30.44), "month") : ze(Math.floor(t / 365.25), "year");
}
function Qn(e, r = Date.now()) {
  const t = ra(e, r);
  return !t || t === "Today" ? t : `${t} ago`;
}
function oa(e) {
  const r = Number(e?.stale_after_days);
  return Number.isFinite(r) && r > 0 ? r : Wn;
}
function Jn(e, r) {
  return r.some((t) => t.terminal !== void 0 || t.won !== void 0) ? e.terminal === !0 || e.won !== void 0 : [e.stage_id, e.label].some((t) => be(t).split("_").some((l) => ["won", "lost", "closed"].includes(l)));
}
function Xn(e, r, t, l, o = Date.now()) {
  if (!r || !t) return !1;
  const i = Je(r), y = be(String(e.values[t.attr] ?? "")), I = i.find((f) => be(f.stage_id) === y || be(f.label) === y);
  if (!I || Jn(I, i)) return !1;
  const C = sa(e.last_activity_at || la(e, l), o);
  return C !== null && C >= oa(r);
}
function Zn(e) {
  return e.includes(ke) || e.includes(Ce);
}
const el = { class: "crm-reference-input" }, tl = {
  key: 0,
  class: "crm-reference-values",
  "aria-label": "Selected references"
}, al = ["aria-label", "onClick"], nl = {
  key: 2,
  class: "crm-reference-compose"
}, ll = ["disabled"], sl = ["value"], rl = ["disabled", "placeholder", "aria-label", "onKeyup"], ol = ["disabled"], ia = /* @__PURE__ */ ce({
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
    const t = e, l = r, o = g(() => kt(t.modelValue)), i = L(""), y = L(""), I = g(() => t.target.kind === "principal" ? t.target.kinds || [] : []), C = g(() => t.target.kind === "component" ? String(t.target.class || "") : ""), f = g(() => C.value || y.value || I.value[0] || "");
    function N(_) {
      if (t.cardinality === "many") {
        const h = o.value.filter((V) => !(V.kind === _.kind && V.type === _.type && V.id === _.id));
        l("update:modelValue", [...h, _]);
      } else l("update:modelValue", _);
    }
    function p(_) {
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
      const h = o.value.filter((V, q) => q !== _);
      l("update:modelValue", t.cardinality === "many" ? h : void 0);
    }
    return (_, h) => (n(), s("div", el, [
      o.value.length ? (n(), s("div", tl, [
        (n(!0), s(U, null, Y(o.value, (V, q) => (n(), s("span", {
          key: `${V.kind}:${V.type}:${V.id}`,
          class: "crm-reference-chip"
        }, [
          a("span", null, u(V.label || b(ie)(V.id)), 1),
          a("small", null, u(b(ie)(V.type)), 1),
          e.disabled ? R("", !0) : (n(), s("button", {
            key: 0,
            type: "button",
            "aria-label": `Remove ${V.label || V.id}`,
            onClick: (F) => $(q)
          }, [
            x(b(T), { icon: "tabler:x" })
          ], 8, al))
        ]))), 128))
      ])) : R("", !0),
      e.target.kind === "record" && (e.cardinality === "many" || !o.value.length) ? (n(), le(kn, {
        key: 1,
        "crm-id": e.crmId,
        "object-type": e.target.object_type,
        attributes: e.attributes,
        disabled: e.disabled,
        "model-value": e.cardinality === "one" ? o.value[0]?.id : "",
        placeholder: `Search ${b(ie)(e.target.object_type || "records")}…`,
        onSelect: p
      }, null, 8, ["crm-id", "object-type", "attributes", "disabled", "model-value", "placeholder"])) : e.target.kind !== "record" && (e.cardinality === "many" || !o.value.length) ? (n(), s("div", nl, [
        e.target.kind === "principal" && I.value.length > 1 ? Qe((n(), s("select", {
          key: 0,
          "onUpdate:modelValue": h[0] || (h[0] = (V) => y.value = V),
          class: "crm-input",
          disabled: e.disabled,
          "aria-label": "Principal type"
        }, [
          h[2] || (h[2] = a("option", { value: "" }, "Choose type…", -1)),
          (n(!0), s(U, null, Y(I.value, (V) => (n(), s("option", {
            key: V,
            value: V
          }, u(b(ie)(V)), 9, sl))), 128))
        ], 8, ll)), [
          [Pa, y.value]
        ]) : R("", !0),
        Qe(a("input", {
          "onUpdate:modelValue": h[1] || (h[1] = (V) => i.value = V),
          class: "crm-input",
          disabled: e.disabled,
          placeholder: e.target.kind === "component" ? "Component ID" : "Directory ID",
          "aria-label": e.target.kind === "component" ? "Component ID" : "Directory ID",
          onKeyup: ut(et(m, ["prevent"]), ["enter"])
        }, null, 40, rl), [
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
        ], 8, ol)
      ])) : R("", !0)
    ]));
  }
}), il = { class: "crm-filterbar" }, cl = ["aria-expanded", "aria-controls"], ul = {
  key: 0,
  class: "crm-filter-count"
}, dl = ["id"], vl = {
  key: 0,
  class: "crm-filter-empty"
}, ml = ["value", "onChange"], fl = ["value"], bl = ["value", "onChange"], yl = ["value"], pl = {
  key: 0,
  class: "crm-filter-novalue"
}, hl = ["value", "onChange"], gl = ["value", "onChange"], kl = ["value"], _l = ["onChange"], $l = ["value", "selected"], wl = ["type", "value", "onInput"], Cl = ["type", "value", "onInput"], jl = ["type", "value", "onInput"], Sl = ["onClick"], xl = { class: "crm-filter-actions" }, Il = { class: "crm-filter-chips" }, Rl = ["onClick"], Ml = { class: "crm-filter-chip-field" }, Nl = { class: "crm-filter-chip-op" }, Tl = {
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
    const t = e, l = r, o = L(!1), i = gt(), y = g(() => Ya(t.fields)), I = g(() => t.modelValue.filter(za)), C = g(() => I.value.length);
    function f(O) {
      return Bt(t.fields, O.attr);
    }
    function N(O) {
      return Ga(f(O)?.data_type || "text");
    }
    function p(O) {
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
    function V(O, E) {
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
      w && V(O, Qa(w, E, f(w)));
    }
    function S(O, E) {
      V(O, { value: E });
    }
    function j(O, E) {
      V(O, { value2: E });
    }
    function k(O, E) {
      const w = E.target;
      V(O, { value: [...w.selectedOptions].map((D) => D.value) });
    }
    function P() {
      const O = y.value[0];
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
    return (O, E) => (n(), s("div", il, [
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
          C.value ? (n(), s("b", ul, u(C.value), 1)) : R("", !0)
        ], 10, cl),
        o.value ? (n(), s("div", {
          key: 0,
          id: b(i),
          class: "crm-filter-menu",
          role: "group",
          "aria-label": "Filter conditions"
        }, [
          e.modelValue.length ? R("", !0) : (n(), s("div", vl, "No conditions yet.")),
          (n(!0), s(U, null, Y(e.modelValue, (w) => (n(), s("div", {
            key: w.id,
            class: "crm-filter-row"
          }, [
            a("select", {
              class: "crm-input",
              value: w.attr,
              "aria-label": "Filter field",
              onChange: (D) => q(w.id, D.target.value)
            }, [
              (n(!0), s(U, null, Y(y.value, (D) => (n(), s("option", {
                key: D.attr,
                value: D.attr
              }, u(D.label || b(ie)(D.attr)), 9, fl))), 128))
            ], 40, ml),
            a("select", {
              class: "crm-input",
              value: w.op,
              "aria-label": "Filter operator",
              onChange: (D) => F(w.id, D.target.value)
            }, [
              (n(!0), s(U, null, Y(N(w), (D) => (n(), s("option", {
                key: D,
                value: D
              }, u(b(Ft)[D].label), 9, yl))), 128))
            ], 40, bl),
            _(w) === "none" ? (n(), s("span", pl)) : _(w) === "bool" ? (n(), s("select", {
              key: 1,
              class: "crm-input",
              value: String(w.value === !0),
              "aria-label": "Filter value",
              onChange: (D) => S(w.id, D.target.value === "true")
            }, [...E[3] || (E[3] = [
              a("option", { value: "true" }, "Yes", -1),
              a("option", { value: "false" }, "No", -1)
            ])], 40, hl)) : _(w) === "choices-single" ? (n(), s("select", {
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
              (n(!0), s(U, null, Y(p(w), (D) => (n(), s("option", {
                key: D,
                value: D
              }, u(D), 9, kl))), 128))
            ], 40, gl)) : _(w) === "choices-multi" ? (n(), s("select", {
              key: 3,
              class: "crm-input crm-multi",
              multiple: "",
              "aria-label": "Filter values",
              onChange: (D) => k(w.id, D)
            }, [
              (n(!0), s(U, null, Y(p(w), (D) => (n(), s("option", {
                key: D,
                value: D,
                selected: m(w.value).includes(D)
              }, u(D), 9, $l))), 128))
            ], 40, _l)) : _(w) === "relation" && b(Oe)(f(w)) ? (n(), le(ia, {
              key: 4,
              class: "crm-filter-relation",
              "crm-id": e.crmId,
              target: b(Oe)(f(w)),
              cardinality: "one",
              "model-value": w.value,
              attributes: e.fields,
              "onUpdate:modelValue": (D) => S(w.id, D ?? "")
            }, null, 8, ["crm-id", "target", "model-value", "attributes", "onUpdate:modelValue"])) : _(w) === "number-range" || _(w) === "date-range" ? (n(), s(U, { key: 5 }, [
              a("input", {
                class: "crm-input",
                type: _(w) === "date-range" ? "date" : "number",
                value: w.value ?? "",
                "aria-label": "Filter range start",
                onInput: (D) => S(w.id, D.target.value)
              }, null, 40, wl),
              E[5] || (E[5] = a("span", { class: "crm-filter-dash" }, "–", -1)),
              a("input", {
                class: "crm-input",
                type: _(w) === "date-range" ? "date" : "number",
                value: w.value2 ?? "",
                "aria-label": "Filter range end",
                onInput: (D) => j(w.id, D.target.value)
              }, null, 40, Cl)
            ], 64)) : (n(), s("input", {
              key: 6,
              class: "crm-input",
              type: _(w) === "number" ? "number" : _(w) === "date" ? "date" : "text",
              value: w.value ?? "",
              placeholder: "Value",
              "aria-label": "Filter value",
              onInput: (D) => S(w.id, D.target.value)
            }, null, 40, jl)),
            a("button", {
              class: "crm-icon-button danger",
              title: "Remove condition",
              "aria-label": "Remove condition",
              onClick: (D) => J(w.id)
            }, [
              x(b(T), { icon: "tabler:x" })
            ], 8, Sl)
          ]))), 128)),
          a("div", xl, [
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
        ], 8, dl)) : R("", !0)
      ], 32),
      a("div", Il, [
        (n(!0), s(U, null, Y(I.value, (w) => (n(), s("button", {
          key: w.id,
          class: "crm-filter-chip",
          onClick: (D) => J(w.id)
        }, [
          a("span", Ml, u($(w).field), 1),
          a("span", Nl, u($(w).op), 1),
          $(w).value ? (n(), s("span", Tl, u($(w).value), 1)) : R("", !0),
          x(b(T), { icon: "tabler:x" })
        ], 8, Rl))), 128))
      ])
    ]));
  }
}), Al = {
  key: 0,
  class: "crm-rels"
}, Ll = ["href"], Ol = ["onClick"], El = {
  key: 2,
  class: "crm-rel plain"
}, Dl = {
  key: 1,
  class: "crm-muted"
}, Fl = {
  key: 1,
  class: "crm-muted",
  "aria-hidden": "true"
}, Bl = {
  key: 2,
  class: "crm-struct"
}, Pl = { class: "crm-struct-grid" }, Ul = {
  key: 0,
  class: "crm-flag"
}, Wl = {
  key: 1,
  class: "crm-flag-blank",
  "aria-hidden": "true"
}, ql = {
  key: 4,
  class: "crm-chips"
}, Kl = ["href"], Yl = ["href"], De = /* @__PURE__ */ ce({
  __name: "ValueDisplay",
  props: {
    value: { type: [String, Number, Boolean, null, Array, Object], default: void 0 },
    attribute: { default: void 0 },
    compact: { type: Boolean },
    names: { default: void 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: r }) {
    const t = e, l = r, o = g(() => t.attribute?.data_type === "relation"), i = g(() => o.value ? $t(t.value, t.names, Oe(t.attribute)) : []), y = g(() => t.attribute?.data_type === "boolean"), I = g(() => wt(t.value, t.attribute)), C = g(() => Array.isArray(t.value) && t.value.every(($) => $ === null || typeof $ != "object")), f = g(() => ta(t.value, t.attribute)), N = g(() => f.value ? aa(t.value) : []), p = g(() => {
      const $ = `${N.value.length} field${N.value.length === 1 ? "" : "s"}`, _ = t.attribute?.label?.trim();
      return _ ? `${_} — ${$}` : $;
    }), m = g(() => (!o.value && C.value ? t.value : t.attribute?.data_type === "select" && t.value ? [t.value] : []).map((_) => ({ key: String(_), label: Ja(_) })));
    return ($, _) => o.value ? (n(), s("span", Al, [
      i.value.length ? (n(!0), s(U, { key: 0 }, Y(i.value, (h) => (n(), s(U, {
        key: `${h.kind}:${h.type}:${h.id}`
      }, [
        h.href ? (n(), s("a", {
          key: 0,
          class: "crm-rel",
          href: h.href,
          target: "_blank",
          rel: "noopener"
        }, u(h.label), 9, Ll)) : h.route ? (n(), s("button", {
          key: 1,
          type: "button",
          class: "crm-rel",
          onClick: et((V) => l("navigate", h.route), ["stop"])
        }, u(h.label), 9, Ol)) : (n(), s("span", El, u(h.label), 1))
      ], 64))), 128)) : (n(), s("span", Dl, "—"))
    ])) : f.value && e.compact ? (n(), s("span", Fl, "—")) : f.value ? (n(), s("details", Bl, [
      a("summary", null, u(p.value), 1),
      a("dl", Pl, [
        (n(!0), s(U, null, Y(N.value, (h) => (n(), s("div", {
          key: h.label
        }, [
          a("dt", null, u(h.label), 1),
          a("dd", null, u(h.text), 1)
        ]))), 128))
      ])
    ])) : y.value && e.compact ? (n(), s(U, { key: 3 }, [
      e.value === !0 ? (n(), s("span", Ul, u(e.attribute?.label || "Yes"), 1)) : (n(), s("span", Wl))
    ], 64)) : m.value.length ? (n(), s("span", ql, [
      (n(!0), s(U, null, Y(m.value, (h) => (n(), s("span", {
        key: h.key,
        class: "crm-chip"
      }, u(h.label), 1))), 128))
    ])) : e.attribute?.data_type === "email" && e.value ? (n(), s("a", {
      key: 5,
      class: "crm-link",
      href: `mailto:${e.value}`
    }, u(I.value), 9, Kl)) : e.attribute?.data_type === "url" && e.value ? (n(), s("a", {
      key: 6,
      class: "crm-link",
      href: String(e.value),
      target: "_blank",
      rel: "noopener"
    }, u(I.value), 9, Yl)) : y.value && typeof e.value == "boolean" ? (n(), s("span", {
      key: 7,
      class: te(["crm-boolean", { on: e.value === !0 }])
    }, [
      _[0] || (_[0] = a("span", null, null, -1)),
      H(u(I.value), 1)
    ], 2)) : (n(), s("span", {
      key: 8,
      class: te({ "crm-muted": I.value === "—", "crm-value-compact": e.compact })
    }, u(I.value), 3));
  }
}), zl = { class: "crm-field" }, Gl = { class: "crm-field-label" }, Hl = {
  key: 0,
  "aria-label": "required"
}, Ql = {
  key: 0,
  class: "crm-field-help"
}, Jl = ["value", "disabled"], Xl = ["value"], Zl = ["value", "disabled"], es = ["value"], ts = {
  key: 3,
  class: "crm-switch"
}, as = ["checked", "disabled"], ns = {
  key: 5,
  class: "crm-inline-error",
  role: "alert"
}, ls = ["type", "value", "required", "min", "max", "minlength", "maxlength", "pattern", "disabled"], ss = /* @__PURE__ */ ce({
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
      const p = N.target;
      t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? l("update:modelValue", p.value === "" ? void 0 : Number(p.value)) : t.attribute.data_type === "datetime" ? l("update:modelValue", p.value === "" ? void 0 : `${p.value}:00`) : l("update:modelValue", p.value);
    }
    function y(N) {
      const p = N.target;
      l("update:modelValue", [...p.selectedOptions].map((m) => m.value));
    }
    const I = g(() => Oe(t.attribute)), C = g(() => t.attribute.data_type === "email" ? "email" : t.attribute.data_type === "url" ? "url" : t.attribute.data_type === "date" ? "date" : t.attribute.data_type === "time" ? "time" : t.attribute.data_type === "datetime" ? "datetime-local" : t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? "number" : "text"), f = g(() => t.attribute.data_type === "datetime" && typeof t.modelValue == "string" ? t.modelValue.slice(0, 16) : t.modelValue ?? "");
    return (N, p) => (n(), s("label", zl, [
      a("span", Gl, [
        H(u(e.attribute.label || e.attribute.attr), 1),
        o.value.required ? (n(), s("b", Hl, "*")) : R("", !0)
      ]),
      o.value.help || o.value.description ? (n(), s("span", Ql, u(o.value.help || o.value.description), 1)) : R("", !0),
      e.attribute.data_type === "select" ? (n(), s("select", {
        key: 1,
        class: "crm-input",
        value: e.modelValue ?? "",
        disabled: e.disabled,
        onChange: i
      }, [
        p[2] || (p[2] = a("option", { value: "" }, "Select…", -1)),
        (n(!0), s(U, null, Y(o.value.choices || [], (m) => (n(), s("option", {
          key: m,
          value: m
        }, u(m), 9, Xl))), 128))
      ], 40, Jl)) : e.attribute.data_type === "multi_select" ? (n(), s("select", {
        key: 2,
        class: "crm-input crm-multi",
        multiple: "",
        value: Array.isArray(e.modelValue) ? e.modelValue : [],
        disabled: e.disabled,
        onChange: y
      }, [
        (n(!0), s(U, null, Y(o.value.choices || [], (m) => (n(), s("option", {
          key: m,
          value: m
        }, u(m), 9, es))), 128))
      ], 40, Zl)) : e.attribute.data_type === "boolean" ? (n(), s("label", ts, [
        a("input", {
          type: "checkbox",
          checked: e.modelValue === !0,
          disabled: e.disabled,
          onChange: p[0] || (p[0] = (m) => l("update:modelValue", m.target.checked))
        }, null, 40, as),
        p[3] || (p[3] = a("span", null, null, -1)),
        a("em", null, u(e.modelValue === !0 ? "Yes" : "No"), 1)
      ])) : e.attribute.data_type === "relation" && I.value ? (n(), le(ia, {
        key: 4,
        "crm-id": e.crmId,
        target: I.value,
        cardinality: o.value.cardinality === "many" ? "many" : "one",
        "model-value": e.modelValue,
        attributes: e.attributes,
        disabled: e.disabled,
        "onUpdate:modelValue": p[1] || (p[1] = (m) => l("update:modelValue", m))
      }, null, 8, ["crm-id", "target", "cardinality", "model-value", "attributes", "disabled"])) : e.attribute.data_type === "relation" ? (n(), s("span", ns, "This relation has no typed target.")) : (n(), s("input", {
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
      }, null, 40, ls))
    ]));
  }
}), rs = { class: "crm-dialog-head" }, os = {
  key: 0,
  class: "crm-inline-error",
  role: "alert"
}, is = { class: "crm-dialog-foot" }, cs = ["disabled"], us = ["disabled"], ca = /* @__PURE__ */ ce({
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
    const t = e, l = r, o = Ua({ ...t.record?.values || {} }), i = L(""), y = () => l("close"), I = { content: { class: "crm-dialog-content" } }, C = g(() => t.attributes.filter((p) => xe(p).form !== !1));
    function f(p, m) {
      m === void 0 || m === "" ? delete o[p] : o[p] = m;
    }
    function N() {
      const p = C.value.find((m) => m.config?.required && (o[m.attr] === void 0 || o[m.attr] === ""));
      if (p) {
        i.value = `${p.label || p.attr} is required.`;
        return;
      }
      i.value = "", l("save", { ...o });
    }
    return (p, m) => (n(), le(b(_n), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: I,
      "aria-label": e.title,
      "onUpdate:visible": m[0] || (m[0] = ($) => {
        $ || y();
      })
    }, {
      default: Qt(() => [
        a("header", rs, [
          a("div", null, [
            a("h2", null, u(e.title), 1),
            m[1] || (m[1] = a("p", null, "Fields follow this object’s CRM schema.", -1))
          ]),
          a("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: y
          }, [
            x(b(T), { icon: "tabler:x" })
          ])
        ]),
        a("form", {
          class: "crm-dialog-body crm-form-grid crm-record-form",
          onSubmit: et(N, ["prevent"])
        }, [
          (n(!0), s(U, null, Y(C.value, ($) => (n(), le(ss, {
            key: $.attr,
            class: te(`crm-field-span-${b(Xa)($)}`),
            "crm-id": e.crmId,
            attribute: $,
            attributes: e.schema,
            "model-value": o[$.attr],
            "onUpdate:modelValue": (_) => f($.attr, _)
          }, null, 8, ["class", "crm-id", "attribute", "attributes", "model-value", "onUpdate:modelValue"]))), 128))
        ], 32),
        i.value ? (n(), s("div", os, u(i.value), 1)) : R("", !0),
        a("footer", is, [
          a("button", {
            type: "button",
            class: "crm-button",
            disabled: e.saving,
            onClick: y
          }, "Cancel", 8, cs),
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
            H(u(e.saving ? "Saving…" : "Save"), 1)
          ], 8, us)
        ])
      ]),
      _: 1
    }, 8, ["aria-label"]));
  }
}), ds = { class: "crm-page" }, vs = { class: "crm-page-head" }, ms = { class: "crm-page-title" }, fs = { class: "crm-page-actions" }, bs = {
  key: 0,
  class: "crm-search crm-command"
}, ys = ["placeholder"], ps = {
  key: 0,
  class: "crm-command-scoped",
  title: "Typed scope tokens are applied as filters"
}, hs = ["title"], gs = ["aria-expanded", "aria-controls"], ks = ["id"], _s = ["checked", "disabled", "onChange"], $s = {
  class: "crm-segment",
  "aria-label": "View layout"
}, ws = ["aria-pressed"], Cs = ["aria-pressed"], js = ["aria-pressed"], Ss = {
  class: "crm-viewsbar",
  role: "tablist",
  "aria-label": "Saved views"
}, xs = ["aria-selected"], Is = ["aria-selected", "onClick"], Rs = { class: "crm-vtab-save" }, Ms = ["disabled"], Ns = {
  key: 0,
  class: "crm-state"
}, Ts = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Vs = { class: "crm-table-wrap" }, As = { class: "crm-table" }, Ls = ["aria-sort"], Os = ["onClick"], Es = ["onClick"], Ds = { class: "crm-avatar" }, Fs = { class: "crm-name-text" }, Bs = {
  key: 0,
  class: "crm-match",
  "data-test": "match-note"
}, Ps = {
  key: 1,
  class: "crm-cell crm-when"
}, Us = ["datetime", "title"], Ws = ["datetime", "title"], qs = {
  key: 2,
  class: "crm-muted"
}, Ks = ["title"], Ys = {
  key: 2,
  class: "crm-cell"
}, zs = ["aria-label", "onClick"], Gs = {
  key: 0,
  class: "crm-empty"
}, Hs = { class: "crm-empty-icon" }, Qs = {
  key: 0,
  class: "crm-gridfoot"
}, Js = { class: "crm-mono" }, Xs = ["disabled"], Zs = {
  key: 1,
  class: "crm-foot-meta",
  "data-test": "stale-note"
}, er = {
  class: "crm-foot-meta",
  "data-test": "sort-label"
}, tr = {
  key: 3,
  class: "crm-board"
}, ar = ["onDrop"], nr = { class: "crm-board-cards" }, lr = ["draggable", "onDragstart", "onClick"], sr = { class: "crm-avatar" }, rr = { key: 0 }, or = { key: 0 }, ir = ["onClick"], cr = {
  key: 4,
  class: "crm-feed"
}, ur = { class: "crm-activity-icon" }, dr = ["onClick"], vr = ["datetime"], mr = {
  key: 0,
  class: "crm-empty"
}, fr = { class: "crm-empty-icon" }, Se = 50, it = 30, br = /* @__PURE__ */ ce({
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
    const t = ["updated_at", "created_at", "record_id"], l = e, o = r, i = L([]), y = L({}), I = L([]), C = L({}), f = L("table"), N = L(""), p = L(""), m = L([]), $ = L(!0), _ = L(!1), h = L(""), V = L(!1), q = L(!1), F = L(!1), S = gt(), j = L(!1), k = L(""), P = L(""), J = L([]), z = L({ attr: "", dir: "asc" }), Z = L([]), O = L(0), E = L(0), w = L(0);
    let D = {};
    const B = g(() => Re(l.attributes, l.object.type)), M = g(() => tt(B.value)), K = g(() => Za(B.value)), me = g(() => [...l.views.filter((c) => c.object_type === l.object.type), ...J.value]), ye = g(() => [...en(Z.value, B.value), ...m.value]), Q = g(() => tn(l.pipelines, l.object)), fe = g(() => Object.fromEntries(B.value.map((c) => [c.attr, c]))), Ne = g(() => /* @__PURE__ */ new Set([...B.value.map((c) => c.attr), ...bt.map((c) => c.key)])), at = g(() => new Set(B.value.map((c) => c.attr))), Be = g(() => l.views.find((c) => c.object_type === l.object.type && (c.layout === "table" || !c.layout) && Array.isArray(c.spec?.columns) && (c.spec?.columns?.length || 0) > 0)), G = g(() => {
      const c = Be.value?.spec?.columns?.filter((d) => Ne.value.has(d));
      return c && c.length ? c : Hn(B.value, Q.value);
    }), A = L(null), ee = g(() => {
      const c = A.value ? A.value.filter((d) => Ne.value.has(d)) : [];
      return c.length ? c : G.value;
    }), xt = g(() => [...B.value.map((c) => ({ key: c.attr, label: c.label || c.attr })), ...bt]), ha = g(() => yt("stage", B.value, Q.value)), nt = g(() => yt("created", B.value, Q.value)), lt = g(() => Zn(ee.value)), pe = L(null), Te = g(() => p.value.trim() !== ""), ue = g(() => Te.value ? pe.value : z.value.attr ? z.value : null), ga = g(() => ue.value ? `${ja(ue.value.attr)} ${ue.value.dir}` : Te.value ? "best match" : "last updated"), It = g(() => new Set(i.value.filter((c) => Xn(c, Q.value, ha.value, nt.value)).map((c) => c.record_id))), Rt = g(() => `No activity for ${oa(Q.value)} days or more while the stage is open`), ka = g(() => ee.value.includes(Ce) ? Ce : ke), Pe = g(() => Object.fromEntries(i.value.map((c) => [c.record_id, c]))), Ue = g(() => ye.value.length > 0 || p.value.trim() !== ""), We = g(() => i.value.length), Mt = g(() => We.value < O.value), _a = g(() => Object.values(C.value).reduce((c, d) => c + d.total, 0)), Nt = g(() => {
      const c = (d) => d === 1 ? ge(l.object).toLowerCase() : l.object.label.toLowerCase();
      return f.value === "board" ? `${_a.value} in ${Q.value?.label || "pipeline"}` : Ue.value ? `${O.value} of ${E.value} ${c(O.value)}` : `${E.value} ${c(E.value)}`;
    }), $a = g(() => `${We.value ? 1 : 0}–${We.value} of ${O.value}`);
    function Tt() {
      const d = (D[l.crmId] || {})[l.object.type];
      return d && typeof d == "object" ? d : {};
    }
    async function st(c) {
      const d = { ...D[l.crmId] || {} };
      d[l.object.type] = { ...Tt(), ...c }, D = { ...D, [l.crmId]: d }, await on(D);
    }
    async function Vt(c) {
      try {
        await st(c);
      } catch (d) {
        ne.toast({ severity: "error", summary: "Could not save view preferences", detail: re(d, "Profile write failed.") });
      }
    }
    function wa(c) {
      if (c === M.value?.attr) return;
      const d = A.value ? [...A.value] : [...ee.value], v = d.indexOf(c);
      v >= 0 ? d.splice(v, 1) : d.push(c), A.value = d, Vt({ columns: d });
    }
    function Ca(c) {
      c.currentTarget.contains(c.relatedTarget) || (F.value = !1);
    }
    function Ve(c) {
      return c === Ce ? "" : c === ke ? nt.value?.attr || "created_at" : fe.value[c]?.data_type === "relation" ? "" : c;
    }
    function ja(c) {
      return c === Ve(ke) ? "created" : Ye(c, B.value).toLowerCase();
    }
    function rt(c) {
      return la(c, nt.value);
    }
    function ot(c) {
      const d = c.matched_in?.[0];
      return !d || !Te.value ? null : { field: Ye(d, B.value), text: an(c.values[d], p.value) };
    }
    function At(c) {
      if (!c) return "";
      for (const d of K.value) {
        const v = c.values[d.attr];
        if (!(v == null || v === "")) {
          if (d.data_type === "relation") {
            const W = $t(v, y.value, d.config?.target);
            if (W.length) return W.map((X) => X.label).join(", ");
          }
          return wt(v, d);
        }
      }
      return "";
    }
    function _e(c, d = "") {
      return c ? Le(c, B.value) : d;
    }
    async function qe(c, d) {
      Ze(c, l.object.type, d, l.attributes);
      const v = B.value.filter((X) => X.data_type === "relation"), W = /* @__PURE__ */ new Set();
      for (const X of c) for (const ve of v) for (const oe of rn(X.values[ve.attr])) d[oe] || W.add(oe);
      W.size && Ze(await Ie(l.crmId, [...W]), "", d, l.attributes);
    }
    async function se(c = {}) {
      const d = c.background ? Math.max(Se, i.value.length) : Se;
      c.background || ($.value = !0, h.value = "", w.value = 0);
      try {
        const [v, W, X] = await Promise.all([
          Ut(l.crmId, l.object.type, { filters: ye.value, sort: ue.value ?? void 0, search: p.value, limit: d, offset: 0, lastActivity: lt.value }),
          Zt(l.crmId, l.object.type),
          vt(l.crmId, void 0, 100)
        ]);
        i.value = v.rows, O.value = v.total, E.value = W, I.value = X, w.value = Math.max(0, v.rows.length - Se), h.value = "";
        const ve = {};
        await qe(v.rows, ve), y.value = ve, f.value === "board" && await Lt();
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
          const c = await Ut(l.crmId, l.object.type, { filters: ye.value, sort: ue.value ?? void 0, search: p.value, limit: Se, offset: w.value, lastActivity: lt.value });
          i.value = [...i.value, ...c.rows], O.value = c.total;
          const d = { ...y.value };
          await qe(c.rows, d), y.value = d;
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
      const c = await Wt(l.crmId, Q.value.collection_id, { limit: it, offset: 0 }), d = Object.values(c).flatMap((oe) => oe.records.map(($e) => $e.record_id)), v = d.length ? await Ie(l.crmId, d) : [], W = Object.fromEntries(v.map((oe) => [oe.record_id, oe])), X = {};
      for (const oe of Je(Q.value)) {
        const $e = c[oe.stage_id] || { records: [], total: 0 };
        X[oe.stage_id] = { rows: $e.records.map((he) => W[he.record_id]).filter(Boolean), total: $e.total };
      }
      const ve = { ...y.value };
      await qe(v, ve), C.value = X, y.value = ve;
    }
    async function xa(c) {
      const d = C.value[c.stage_id];
      if (!Q.value || !d || d.rows.length >= d.total) return;
      const v = await Wt(l.crmId, Q.value.collection_id, { limit: it, offset: d.rows.length }), W = (v[c.stage_id]?.records || []).map((he) => he.record_id), X = W.length ? await Ie(l.crmId, W) : [], ve = Object.fromEntries(X.map((he) => [he.record_id, he])), oe = W.map((he) => ve[he]).filter(Boolean), $e = { ...y.value };
      await qe(oe, $e), C.value = { ...C.value, [c.stage_id]: { rows: [...d.rows, ...oe], total: v[c.stage_id]?.total || d.total } }, y.value = $e;
    }
    function Ia(c) {
      const d = { attr: c, dir: ue.value?.attr === c && ue.value.dir === "asc" ? "desc" : "asc" };
      if (Te.value) {
        pe.value = d, se();
        return;
      }
      z.value = d, Vt({ sort: z.value }), se();
    }
    function Ra() {
      pe.value = null, se();
    }
    async function Ma(c) {
      q.value = !0;
      const d = nn(l.object.type);
      try {
        await Xe(l.crmId, Bn(d, l.object.type, B.value, c)), ne.toast({ severity: "success", summary: `${ge(l.object)} created`, detail: Le({ record_id: d, values: c }, B.value) }), V.value = !1, await se(), o("changed"), o("navigate", we(l.object.type, d));
      } catch (v) {
        ne.toast({ severity: "error", summary: "Could not create record", detail: re(v, "CRM write failed.") });
      } finally {
        q.value = !1;
      }
    }
    async function Na(c, d) {
      if (!Q.value) return;
      const v = Object.entries(C.value).find(([, W]) => W.rows.some((X) => X.record_id === c.record_id))?.[0];
      if (v !== d.stage_id)
        try {
          await Xe(l.crmId, [{ type: je.membershipSet, body: { collection_id: Q.value.collection_id, record_id: c.record_id, stage_id: d.stage_id, position: (C.value[d.stage_id]?.total || 0) + 1, ...v ? { from_stage_id: v } : {} } }]), ne.toast({ severity: "success", summary: "Stage updated", detail: _e(c) }), await se(), o("changed");
        } catch (W) {
          ne.toast({ severity: "error", summary: "Could not move record", detail: re(W, "CRM write failed.") });
        }
    }
    function Ta(c) {
      return String(c.payload?.title || c.activity_type || "Activity");
    }
    function Va(c) {
      P.value = c.view_id, N.value = "", m.value = [], p.value = "", pe.value = null, Z.value = c.layout === "board" ? [] : ln(c.spec?.filters, B.value);
      const d = Array.isArray(c.spec?.columns) ? c.spec.columns.filter((v) => Ne.value.has(v)) : [];
      d.length && (A.value = d.slice(), st({ columns: d })), c.spec?.sort?.attr && (z.value = { attr: c.spec.sort.attr, dir: c.spec.sort.dir === "desc" ? "desc" : "asc" }), c.layout === "board" && Q.value ? f.value = "board" : c.layout === "timeline" ? f.value = "timeline" : f.value = "table", se();
    }
    function Aa() {
      P.value = "", Z.value = [], N.value = "", m.value = [], p.value = "", pe.value = null, se();
    }
    function Ot() {
      const c = k.value.trim();
      c && (La(c), k.value = "", j.value = !1);
    }
    async function La(c) {
      const d = `private:${l.object.type}:${be(c) || "view"}`, v = f.value === "board" ? { columns: ee.value, sort: z.value } : { filters: ye.value, columns: ee.value, sort: z.value }, W = { view_id: d, object_type: l.object.type, name: c, layout: f.value, spec: v };
      f.value === "board" && Q.value && (W.collection_id = Q.value.collection_id);
      try {
        const X = [...J.value.filter((ve) => ve.view_id !== d), W];
        J.value = X, await st({ views: X }), ne.toast({ severity: "success", summary: "View saved", detail: c });
      } catch (X) {
        ne.toast({ severity: "error", summary: "Could not save view", detail: re(X, "CRM write failed.") });
      }
    }
    async function Et() {
      try {
        D = await sn();
      } catch (v) {
        D = {}, ne.toast({ severity: "error", summary: "Could not load view preferences", detail: re(v, "Profile read failed.") });
      }
      const c = Tt();
      J.value = Array.isArray(c.views) ? c.views.filter((v) => v && v.object_type === l.object.type && v.view_id.startsWith(`private:${l.object.type}:`)) : [], Array.isArray(c.columns) && c.columns.length && (A.value = c.columns.slice());
      const d = Be.value?.spec?.sort;
      c.sort?.attr ? z.value = { attr: c.sort.attr, dir: c.sort.dir === "desc" ? "desc" : "asc" } : d?.attr && (at.value.has(d.attr) || t.includes(d.attr)) ? z.value = { attr: d.attr, dir: d.dir === "desc" ? "desc" : "asc" } : z.value = { attr: M.value?.attr || "", dir: "asc" };
    }
    function Oa() {
      const { filters: c, text: d } = cn(N.value, B.value);
      m.value = c, d.trim() || (pe.value = null), p.value = d;
    }
    function Ea() {
      Oa(), se();
    }
    de(() => f.value, (c) => {
      c === "board" && Lt();
    }), de(() => l.object.type, async () => {
      f.value = "table", N.value = "", p.value = "", pe.value = null, m.value = [], F.value = !1, Z.value = [], A.value = null, P.value = "", await Et(), await se();
    }), de(() => JSON.stringify(ye.value), () => se()), de(lt, (c) => {
      c && !$.value && se({ background: !0 });
    }), de(() => l.revision, () => {
      se({ background: !0 });
    });
    let Ae;
    return de(N, () => {
      Ae && clearTimeout(Ae), Ae = setTimeout(Ea, 250);
    }), Jt(() => {
      Ae && clearTimeout(Ae);
    }), Fe(async () => {
      await Et(), await se();
    }), (c, d) => (n(), s("section", ds, [
      a("header", vs, [
        a("div", ms, [
          d[16] || (d[16] = a("span", { class: "crm-eyebrow" }, "Records", -1)),
          a("h1", null, u(e.object.label), 1)
        ]),
        a("div", fs, [
          f.value !== "board" ? (n(), s("label", bs, [
            x(b(T), { icon: "tabler:search" }),
            Qe(a("input", {
              "onUpdate:modelValue": d[0] || (d[0] = (v) => N.value = v),
              type: "search",
              placeholder: `Search ${e.object.label.toLowerCase()} · attr:value…`,
              "aria-label": "Search and scope"
            }, null, 8, ys), [
              [dt, N.value]
            ]),
            m.value.length ? (n(), s("kbd", ps, u(m.value.length) + " scoped", 1)) : R("", !0)
          ])) : R("", !0),
          f.value !== "board" ? (n(), le(Vl, {
            key: 1,
            modelValue: Z.value,
            "onUpdate:modelValue": d[1] || (d[1] = (v) => Z.value = v),
            "crm-id": e.crmId,
            fields: B.value
          }, null, 8, ["modelValue", "crm-id", "fields"])) : R("", !0),
          a("span", {
            class: "crm-count",
            title: Nt.value
          }, u(Nt.value), 9, hs),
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
              onClick: d[2] || (d[2] = (v) => F.value = !F.value)
            }, [
              x(b(T), { icon: "tabler:columns-3" })
            ], 10, gs),
            F.value ? (n(), s("div", {
              key: 0,
              id: b(S),
              class: "crm-colmenu",
              role: "group",
              "aria-label": "Visible columns"
            }, [
              d[17] || (d[17] = a("span", { class: "crm-colmenu-label" }, "Columns", -1)),
              (n(!0), s(U, null, Y(xt.value, (v) => (n(), s("label", {
                key: v.key,
                class: "crm-colopt"
              }, [
                a("input", {
                  type: "checkbox",
                  checked: ee.value.includes(v.key),
                  disabled: v.key === M.value?.attr,
                  onChange: (W) => wa(v.key)
                }, null, 40, _s),
                a("span", null, u(v.label), 1)
              ]))), 128))
            ], 8, ks)) : R("", !0)
          ], 32)) : R("", !0),
          a("div", $s, [
            a("button", {
              class: te({ active: f.value === "table" }),
              "aria-label": "Table view",
              "aria-pressed": f.value === "table",
              onClick: d[3] || (d[3] = (v) => f.value = "table")
            }, [
              x(b(T), { icon: "tabler:table" })
            ], 10, ws),
            Q.value ? (n(), s("button", {
              key: 0,
              class: te({ active: f.value === "board" }),
              "aria-label": "Board view",
              "aria-pressed": f.value === "board",
              onClick: d[4] || (d[4] = (v) => f.value = "board")
            }, [
              x(b(T), { icon: "tabler:layout-kanban" })
            ], 10, Cs)) : R("", !0),
            a("button", {
              class: te({ active: f.value === "timeline" }),
              "aria-label": "Timeline view",
              "aria-pressed": f.value === "timeline",
              onClick: d[5] || (d[5] = (v) => f.value = "timeline")
            }, [
              x(b(T), { icon: "tabler:timeline-event" })
            ], 10, js)
          ]),
          e.canWrite ? (n(), s("button", {
            key: 3,
            class: "crm-button primary",
            onClick: d[6] || (d[6] = (v) => V.value = !0)
          }, [
            x(b(T), { icon: "tabler:plus" }),
            H("New " + u(b(ge)(e.object)), 1)
          ])) : R("", !0)
        ])
      ]),
      a("div", Ss, [
        a("button", {
          class: te(["crm-vtab", { active: !P.value }]),
          role: "tab",
          "aria-selected": !P.value,
          onClick: Aa
        }, "All " + u(e.object.label.toLowerCase()), 11, xs),
        (n(!0), s(U, null, Y(me.value, (v) => (n(), s("button", {
          key: v.view_id,
          class: te(["crm-vtab", { active: P.value === v.view_id }]),
          role: "tab",
          "aria-selected": P.value === v.view_id,
          onClick: (W) => Va(v)
        }, u(v.name), 11, Is))), 128)),
        a("div", Rs, [
          j.value ? (n(), s(U, { key: 1 }, [
            Qe(a("input", {
              "onUpdate:modelValue": d[8] || (d[8] = (v) => k.value = v),
              class: "crm-input",
              placeholder: "Name this view",
              "aria-label": "View name",
              onKeyup: [
                ut(Ot, ["enter"]),
                d[9] || (d[9] = ut((v) => j.value = !1, ["esc"]))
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
              d[19] || (d[19] = H("Save", -1))
            ], 8, Ms),
            a("button", {
              class: "crm-button small",
              onClick: d[10] || (d[10] = (v) => j.value = !1)
            }, "Cancel")
          ], 64)) : (n(), s("button", {
            key: 0,
            class: "crm-vtab add",
            onClick: d[7] || (d[7] = (v) => j.value = !0)
          }, [
            x(b(T), { icon: "tabler:plus" }),
            d[18] || (d[18] = H("Save view", -1))
          ]))
        ])
      ]),
      $.value ? (n(), s("div", Ns, [
        x(b(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        H(" Loading " + u(e.object.label.toLowerCase()) + "…", 1)
      ])) : h.value ? (n(), s("div", Ts, [
        x(b(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          a("strong", null, u(e.object.label) + " could not load", 1),
          a("span", null, u(h.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: d[11] || (d[11] = (v) => se())
        }, "Try again")
      ])) : f.value === "table" ? (n(), s(U, { key: 2 }, [
        a("div", Vs, [
          a("table", As, [
            a("thead", null, [
              a("tr", null, [
                (n(!0), s(U, null, Y(ee.value, (v) => (n(), s("th", {
                  key: v,
                  "aria-sort": ue.value && Ve(v) === ue.value.attr ? ue.value.dir === "asc" ? "ascending" : "descending" : void 0
                }, [
                  Ve(v) ? (n(), s("button", {
                    key: 0,
                    onClick: (W) => Ia(Ve(v))
                  }, [
                    H(u(b(Ye)(v, B.value)), 1),
                    ue.value?.attr === Ve(v) ? (n(), le(b(T), {
                      key: 0,
                      icon: ue.value.dir === "asc" ? "tabler:chevron-up" : "tabler:chevron-down"
                    }, null, 8, ["icon"])) : R("", !0)
                  ], 8, Os)) : (n(), s(U, { key: 1 }, [
                    H(u(b(Ye)(v, B.value)), 1)
                  ], 64))
                ], 8, Ls))), 128)),
                d[20] || (d[20] = a("th", { "aria-label": "Open" }, null, -1))
              ])
            ]),
            a("tbody", null, [
              (n(!0), s(U, null, Y(i.value, (v) => (n(), s("tr", {
                key: v.record_id
              }, [
                (n(!0), s(U, null, Y(ee.value, (W) => (n(), s("td", { key: W }, [
                  W === M.value?.attr ? (n(), s("button", {
                    key: 0,
                    type: "button",
                    class: "crm-name-cell crm-row-link",
                    onClick: (X) => o("navigate", b(we)(e.object.type, v.record_id))
                  }, [
                    a("span", Ds, u(b(Ee)(_e(v))), 1),
                    a("span", Fs, [
                      a("strong", null, u(_e(v)), 1),
                      ot(v) ? (n(), s("small", Bs, "Found in " + u(ot(v).field) + ": " + u(ot(v).text), 1)) : R("", !0)
                    ])
                  ], 8, Es)) : W === b(ke) || W === b(Ce) ? (n(), s("span", Ps, [
                    W === b(ke) ? (n(), s("time", {
                      key: 0,
                      datetime: rt(v),
                      title: b(He)(rt(v))
                    }, u(b(ra)(rt(v)) || "—"), 9, Us)) : v.last_activity_at ? (n(), s("time", {
                      key: 1,
                      datetime: v.last_activity_at,
                      title: b(He)(v.last_activity_at)
                    }, u(b(Qn)(v.last_activity_at)), 9, Ws)) : (n(), s("span", qs, "None yet")),
                    W === ka.value && It.value.has(v.record_id) ? (n(), s("span", {
                      key: 3,
                      class: "crm-pill tone-medium",
                      title: Rt.value,
                      "data-test": "stale"
                    }, "Stale", 8, Ks)) : R("", !0)
                  ])) : (n(), s("span", Ys, [
                    x(De, {
                      value: v.values[W],
                      attribute: fe.value[W],
                      names: y.value,
                      compact: "",
                      onNavigate: d[12] || (d[12] = (X) => o("navigate", X))
                    }, null, 8, ["value", "attribute", "names"])
                  ]))
                ]))), 128)),
                a("td", null, [
                  a("button", {
                    type: "button",
                    class: "crm-row-open",
                    "aria-label": `Open ${_e(v)}`,
                    onClick: (W) => o("navigate", b(we)(e.object.type, v.record_id))
                  }, [
                    x(b(T), {
                      icon: "tabler:chevron-right",
                      class: "crm-row-arrow"
                    })
                  ], 8, zs)
                ])
              ]))), 128))
            ])
          ]),
          i.value.length ? R("", !0) : (n(), s("div", Gs, [
            a("span", Hs, [
              x(b(T), { icon: "tabler:address-book-off" })
            ]),
            a("h2", null, u(Ue.value ? "No matching records" : `No ${e.object.label.toLowerCase()} yet`), 1),
            a("p", null, u(Ue.value ? "Try a different search or clear the filters." : `Create the first ${b(ge)(e.object).toLowerCase()} to get started.`), 1),
            !Ue.value && e.canWrite ? (n(), s("button", {
              key: 0,
              class: "crm-button primary",
              onClick: d[13] || (d[13] = (v) => V.value = !0)
            }, [
              x(b(T), { icon: "tabler:plus" }),
              H("New " + u(b(ge)(e.object)), 1)
            ])) : R("", !0)
          ]))
        ]),
        i.value.length ? (n(), s("footer", Qs, [
          a("span", Js, u($a.value), 1),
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
            H("Load " + u(Math.min(Se, O.value - We.value)) + " more", 1)
          ], 8, Xs)) : R("", !0),
          d[22] || (d[22] = a("span", { class: "crm-grow" }, null, -1)),
          It.value.size ? (n(), s("span", Zs, [
            d[21] || (d[21] = a("b", null, "Stale", -1)),
            H(": " + u(Rt.value.toLowerCase()), 1)
          ])) : R("", !0),
          Te.value && pe.value ? (n(), s("button", {
            key: 2,
            class: "crm-button",
            onClick: Ra
          }, "Sort by best match")) : R("", !0),
          a("span", er, "Sorted by " + u(ga.value), 1)
        ])) : R("", !0)
      ], 64)) : f.value === "board" && Q.value ? (n(), s("div", tr, [
        (n(!0), s(U, null, Y(b(Je)(Q.value), (v) => (n(), s("section", {
          key: v.stage_id,
          class: "crm-board-column",
          onDragover: d[14] || (d[14] = et(() => {
          }, ["prevent"])),
          onDrop: (W) => e.canWrite && W.dataTransfer?.getData("text/plain") && Pe.value[W.dataTransfer.getData("text/plain")] && Na(Pe.value[W.dataTransfer.getData("text/plain")], v)
        }, [
          a("header", null, [
            a("span", null, u(v.label), 1),
            a("b", null, u(C.value[v.stage_id]?.total ?? 0), 1)
          ]),
          a("div", nr, [
            (n(!0), s(U, null, Y(C.value[v.stage_id]?.rows || [], (W) => (n(), s("button", {
              key: W.record_id,
              class: "crm-board-card",
              draggable: e.canWrite,
              onDragstart: (X) => e.canWrite && X.dataTransfer?.setData("text/plain", W.record_id),
              onClick: (X) => o("navigate", b(we)(e.object.type, W.record_id))
            }, [
              a("span", sr, u(b(Ee)(_e(W))), 1),
              a("span", null, [
                a("strong", null, u(_e(W)), 1),
                At(W) ? (n(), s("small", rr, u(At(W)), 1)) : R("", !0)
              ])
            ], 40, lr))), 128)),
            (C.value[v.stage_id]?.rows || []).length ? (C.value[v.stage_id]?.total ?? 0) > (C.value[v.stage_id]?.rows.length ?? 0) ? (n(), s("button", {
              key: 1,
              class: "crm-button ghost small crm-lane-more",
              onClick: (W) => xa(v)
            }, "Load " + u(Math.min(it, (C.value[v.stage_id]?.total ?? 0) - (C.value[v.stage_id]?.rows.length ?? 0))) + " more", 9, ir)) : R("", !0) : (n(), s("p", or, "No records in " + u(v.label), 1))
          ])
        ], 40, ar))), 128))
      ])) : (n(), s("div", cr, [
        (n(!0), s(U, null, Y(I.value, (v) => (n(), s("article", {
          key: v.activity_id,
          class: "crm-feed-item"
        }, [
          a("span", ur, [
            x(b(T), {
              icon: v.activity_type === "call" ? "tabler:phone" : v.activity_type === "email" ? "tabler:mail" : v.activity_type === "meeting" ? "tabler:calendar" : "tabler:note"
            }, null, 8, ["icon"])
          ]),
          a("div", null, [
            a("strong", null, u(Ta(v)), 1),
            a("p", null, [
              v.record_id && Pe.value[v.record_id] ? (n(), s("button", {
                key: 0,
                onClick: (W) => o("navigate", b(we)(e.object.type, v.record_id))
              }, u(_e(Pe.value[v.record_id], v.record_id)), 9, dr)) : R("", !0),
              a("span", null, u(v.activity_type), 1)
            ])
          ]),
          a("time", {
            datetime: v.occurred_at
          }, u(b(He)(v.occurred_at)), 9, vr)
        ]))), 128)),
        I.value.length ? R("", !0) : (n(), s("div", mr, [
          a("span", fr, [
            x(b(T), { icon: "tabler:timeline-event" })
          ]),
          d[23] || (d[23] = a("h2", null, "No activity yet", -1)),
          d[24] || (d[24] = a("p", null, "Calls, emails, meetings, and notes will appear here.", -1))
        ]))
      ])),
      V.value ? (n(), le(ca, {
        key: 5,
        "crm-id": e.crmId,
        title: `New ${b(ge)(e.object)}`,
        attributes: B.value,
        schema: e.attributes,
        saving: q.value,
        onClose: d[15] || (d[15] = (v) => V.value = !1),
        onSave: Ma
      }, null, 8, ["crm-id", "title", "attributes", "schema", "saving"])) : R("", !0)
    ]));
  }
}), yr = 8e3, zt = /* @__PURE__ */ new Map();
function pr(e) {
  if (customElements.get(e)) return Promise.resolve();
  const r = zt.get(e);
  if (r) return r;
  const t = Promise.resolve().then(() => qa(e, { timeoutMs: yr })).then(() => {
  }).catch((l) => {
    console.warn(`CRM record panel <${e}> is unavailable.`, l);
  });
  return zt.set(e, t), t;
}
const hr = {
  meeting: "Meeting",
  call: "Call",
  email: "Email",
  note: "Note",
  task: "Task"
}, gr = {
  meeting: "tabler:calendar-event",
  call: "tabler:phone",
  email: "tabler:mail",
  note: "tabler:note",
  task: "tabler:checkbox"
}, kr = {
  in: "Inbound",
  inbound: "Inbound",
  out: "Outbound",
  outbound: "Outbound"
}, _r = {
  scheduled: "Scheduled",
  completed: "Completed",
  rescheduled: "Rescheduled",
  no_show: "No show",
  canceled: "Canceled",
  cancelled: "Canceled"
}, $r = "meeting";
function ae(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Me(e) {
  return ae(e).toLowerCase();
}
function jt(e) {
  return hr[Me(e)] || ie(ae(e)) || "Activity";
}
function wr(e) {
  return gr[Me(e)] || "tabler:point";
}
function Cr(e) {
  const r = Me(e);
  return r ? kr[r] || ie(r) : "";
}
function jr(e) {
  const r = Me(e);
  return r ? _r[r] || ie(r) : "";
}
function Sr(e) {
  const r = typeof e == "number" ? e : Number.parseFloat(ae(e));
  if (!Number.isFinite(r) || r <= 0) return "";
  const t = Math.round(r / 60);
  if (t < 1) return "Under a minute";
  if (t < 60) return `${t} min`;
  const l = Math.floor(t / 60), o = t % 60;
  return o === 0 ? `${l} hr` : `${l} hr ${o} min`;
}
function xr(e) {
  return ae(e.payload?.title) || jt(e.activity_type);
}
function Ir(e) {
  const t = (ae(e).split("@")[0] ?? "").split(/[._+-]+/).filter((l) => l !== "");
  return t.length ? t.map((l) => l.charAt(0).toUpperCase() + l.slice(1)).join(" ") : ae(e);
}
function Rr(e, r = "") {
  const t = e.payload?.attendee_emails, l = Array.isArray(t) ? t : [], o = ae(r).toLowerCase(), i = /* @__PURE__ */ new Set(), y = [];
  for (const I of l) {
    const C = ae(typeof I == "string" ? I : I?.email), f = C.toLowerCase();
    !C || f === o || i.has(f) || (i.add(f), y.push({ name: Ir(C), email: C }));
  }
  return y;
}
function ua(e) {
  const r = e, t = ae(r.external_id);
  if (!t) return "";
  const l = ae(r.source);
  return l && t.startsWith(`${l}:`) ? t.slice(l.length + 1) : t;
}
function St(e) {
  return Me(e.activity_type) === $r;
}
function Mr(e) {
  const r = [];
  for (const t of e) {
    if (!St(t)) continue;
    const l = ua(t);
    l && !r.includes(l) && r.push(l);
  }
  return r;
}
function Nr(e, r) {
  const t = Math.max(1, Math.floor(r)), l = [];
  for (let o = 0; o < e.length; o += t) l.push(e.slice(o, o + t));
  return l;
}
function Tr(e) {
  const r = {};
  if (!Array.isArray(e)) return r;
  for (const t of e) {
    const l = t ?? {}, o = ae(l.meeting_id);
    if (!o) continue;
    const i = Array.isArray(l.refs) ? l.refs : [];
    for (const y of i) {
      const I = ae(y?.external_id);
      I && (r[I] = o);
    }
  }
  return r;
}
function Vr(e) {
  const r = ae(e);
  return r ? `/meetings/${encodeURIComponent(r)}` : "";
}
function Ar(e, r) {
  if (!St(e)) return "";
  const t = ua(e);
  return t ? Vr(r[t] || "") : "";
}
function Lr(e) {
  const r = e, t = [{ key: "type", label: jt(e.activity_type) }], l = Sr(r.duration_sec);
  l && t.push({ key: "duration", label: l, icon: "tabler:clock" });
  const o = Cr(r.direction);
  o && t.push({ key: "direction", label: o, icon: "tabler:arrows-left-right" });
  const i = jr(r.outcome);
  return i && t.push({ key: "outcome", label: i, icon: "tabler:flag" }), r.has_transcript === !0 && t.push({ key: "transcript", label: "Transcript", icon: "tabler:file-text" }), ma(e) && t.push({ key: "upcoming", label: "Upcoming", icon: "tabler:calendar-due" }), e.due_at && e.done !== !0 && t.push({ key: "due", label: "Open", icon: "tabler:hourglass" }), t;
}
function da(e) {
  const r = ae(e.source);
  return r ? ie(r.toLowerCase()) : "";
}
const Or = ["summary", "body_text", "body", "snippet", "description", "notes", "text"], pt = "source_url";
function va(e) {
  return Or.find((r) => ae(e.payload?.[r]) !== "") || "";
}
function Er(e) {
  const r = va(e), t = r ? ae(e.payload?.[r]) : "";
  if (!/<\/?[a-z][^>]*>/i.test(t)) return t;
  const l = t.replace(/<br\s*\/?>|<\/(p|div|li|tr|h[1-6])>/gi, `$&
`), o = new DOMParser().parseFromString(l, "text/html");
  return o.querySelectorAll("style, script, template").forEach((i) => i.remove()), (o.body.textContent || "").replace(/[^\S\n]+/g, " ").replace(/ ?\n ?/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
const Ge = 220;
function Dr(e) {
  const r = e.replace(/\s+/g, " ").trim();
  return r.length <= Ge ? { text: r, more: e.includes(`
`) && e.split(`
`).length > 3 } : { text: `${r.slice(0, r.lastIndexOf(" ", Ge) > 0 ? r.lastIndexOf(" ", Ge) : Ge)}…`, more: !0 };
}
function ht(e) {
  const r = ae(e);
  return /^https?:\/\//i.test(r) ? r : "";
}
function Fr(e) {
  const r = [], t = ht(e.recording_url);
  t && r.push({ key: "recording", label: "Play recording", href: t, icon: "tabler:player-play" });
  const l = ht(e.payload?.[pt]);
  return l && l !== t && r.push({ key: "source", label: `Open in ${da(e) || "source"}`, href: l, icon: "tabler:external-link" }), r;
}
function ma(e, r = Date.now()) {
  const t = new Date(e.occurred_at || "").getTime();
  return !Number.isNaN(t) && t > r;
}
function Br(e) {
  const r = /* @__PURE__ */ new Map();
  for (const t of e) {
    const l = Me(t.activity_type) || "activity", o = r.get(l);
    o ? o.count += 1 : r.set(l, { key: l, label: jt(l), count: 1 });
  }
  return [...r.values()].sort((t, l) => l.count - t.count || t.label.localeCompare(l.label));
}
const Pr = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Ur = ["title", "attendee_emails"];
function Wr(e) {
  const r = e.payload;
  if (!qt(r)) return [];
  const t = {}, l = va(e), o = ht(r[pt]) !== "";
  for (const [i, y] of Object.entries(r))
    Ur.includes(i) || i === l || o && i === pt || typeof y == "string" && Pr.test(y.trim()) || y == null || y === "" || Array.isArray(y) && y.length === 0 || qt(y) && Object.keys(y).length === 0 || (t[i] = y);
  return Object.keys(t).length ? aa(t).filter((i) => i.text !== "" && i.text !== "—") : [];
}
function fa(e, r) {
  const t = ae(e.record_id);
  return t && t !== ae(r) ? t : "";
}
function qr(e) {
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
function Kr(e, r, t) {
  const l = e.direction === "outgoing" ? t : e.type;
  return Re(r, l).find((i) => i.attr === e.attr)?.label?.trim() || ie(e.attr);
}
function ya(e, r) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const y = t.get(i.type);
    y ? y.push(i) : t.set(i.type, [i]);
  }
  const l = r.map((i) => i.type).filter((i) => t.has(i)), o = [...t.keys()].filter((i) => !l.includes(i));
  return [...l, ...o].map((i) => ({
    type: i,
    label: r.find((y) => y.type === i)?.label || ie(i),
    rows: t.get(i) || []
  }));
}
const pa = 5;
function Yr(e, r, t = pa) {
  const l = [];
  for (const o of ya(e, r))
    for (const i of o.rows.slice(0, t)) l.includes(i.id) || l.push(i.id);
  return l;
}
const zr = {
  key: 0,
  class: "crm-card crm-fields-card"
}, Gr = { class: "crm-fields-kind" }, Hr = { class: "crm-fields" }, Qr = {
  key: 1,
  class: "crm-card crm-more-card"
}, Jr = { class: "crm-more-summary" }, Xr = { class: "crm-fields" }, Zr = /* @__PURE__ */ ce({
  __name: "RecordFields",
  props: {
    record: {},
    fields: {},
    names: {},
    stated: { default: () => [] }
  },
  emits: ["navigate"],
  setup(e, { emit: r }) {
    const t = e, l = r, o = g(() => un(t.fields)), i = g(() => dn(o.value.reading, t.record.values, t.stated)), y = g(() => vn(o.value.reading, o.value.system, t.record.values));
    function I(C) {
      return ta(t.record.values[C.attr], C);
    }
    return (C, f) => (n(), s(U, null, [
      i.value.length ? (n(), s("section", zr, [
        (n(!0), s(U, null, Y(i.value, (N) => (n(), s("div", {
          key: N.key,
          class: "crm-fields-group"
        }, [
          a("p", Gr, u(N.label), 1),
          a("dl", Hr, [
            (n(!0), s(U, null, Y(N.fields, (p) => (n(), s("div", {
              key: p.attr,
              class: te({ stacked: I(p) })
            }, [
              a("dt", null, u(p.label || p.attr), 1),
              a("dd", null, [
                x(De, {
                  value: e.record.values[p.attr],
                  attribute: p,
                  names: e.names,
                  onNavigate: f[0] || (f[0] = (m) => l("navigate", m))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ]))), 128))
      ])) : R("", !0),
      y.value.length ? (n(), s("section", Qr, [
        a("details", null, [
          a("summary", Jr, [
            x(b(T), {
              icon: "tabler:chevron-right",
              class: "crm-more-caret",
              "aria-hidden": "true"
            }),
            f[2] || (f[2] = a("span", null, "More fields", -1)),
            a("small", null, u(y.value.length), 1)
          ]),
          a("dl", Xr, [
            (n(!0), s(U, null, Y(y.value, (N) => (n(), s("div", {
              key: N.attr,
              class: te({ stacked: I(N) })
            }, [
              a("dt", null, u(N.label || N.attr), 1),
              a("dd", null, [
                x(De, {
                  value: e.record.values[N.attr],
                  attribute: N,
                  names: e.names,
                  onNavigate: f[1] || (f[1] = (p) => l("navigate", p))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ])
      ])) : R("", !0)
    ], 64));
  }
}), eo = { class: "crm-card crm-timeline-card" }, to = { class: "crm-card-head" }, ao = { key: 0 }, no = {
  key: 0,
  class: "crm-inline-error",
  role: "status",
  "data-test": "link-error"
}, lo = {
  key: 1,
  class: "crm-kinds",
  role: "group",
  "aria-label": "Show activity"
}, so = ["aria-pressed"], ro = ["aria-pressed", "onClick"], oo = {
  key: 2,
  class: "crm-timeline"
}, io = { class: "crm-activity-icon" }, co = { class: "crm-timeline-body" }, uo = { class: "crm-timeline-head" }, vo = {
  key: 0,
  class: "crm-timeline-ago"
}, mo = ["datetime"], fo = { class: "crm-timeline-facts" }, bo = {
  key: 0,
  class: "crm-fact",
  "data-test": "activity-source"
}, yo = {
  key: 0,
  class: "crm-timeline-people",
  "data-test": "activity-people"
}, po = ["title"], ho = {
  key: 0,
  class: "crm-muted"
}, go = {
  key: 0,
  class: "crm-timeline-said",
  "data-test": "activity-body"
}, ko = ["id"], _o = ["aria-expanded", "aria-controls", "onClick"], $o = {
  key: 1,
  class: "crm-timeline-links",
  "data-test": "activity-links"
}, wo = ["href", "onClick"], Co = ["href"], jo = {
  key: 2,
  class: "crm-timeline-anchor",
  "data-test": "activity-anchor"
}, So = ["onClick"], xo = { key: 1 }, Io = {
  key: 3,
  class: "crm-timeline-details",
  "data-test": "activity-details"
}, Ro = {
  key: 3,
  class: "crm-empty-copy"
}, Mo = ["disabled"], No = 100, Gt = 3, To = /* @__PURE__ */ ce({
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
    let y = 0;
    function I(S) {
      const j = fa(S, t.recordId);
      if (!j) return { name: "", route: "" };
      const k = t.names[j];
      return { name: k?.name || Ct(j), route: k?.type ? we(k.type, j) : "" };
    }
    const C = L(""), f = g(() => Br(t.activities)), N = g(() => {
      const S = f.value.some((j) => j.key === C.value) ? C.value : "";
      return S ? t.activities.filter((j) => (j.activity_type || "").trim().toLowerCase() === S) : t.activities;
    });
    de(() => t.recordId, () => {
      C.value = "", p.value = /* @__PURE__ */ new Set();
    });
    const p = L(/* @__PURE__ */ new Set()), m = gt();
    function $(S) {
      const j = new Set(p.value);
      j.delete(S) || j.add(S), p.value = j;
    }
    const _ = g(() => N.value.map((S) => {
      const j = Er(S), k = Dr(j), P = He(S.occurred_at), J = na(S.occurred_at), z = Rr(S, t.selfEmail), Z = I(S);
      return {
        id: S.activity_id,
        title: xr(S),
        icon: wr(S.activity_type),
        occurredAt: S.occurred_at || "",
        when: P || "Date unavailable",
        ago: /ago|now/.test(J) ? J : "",
        facts: Lr(S),
        people: z.slice(0, Gt),
        hidden: Math.max(0, z.length - Gt),
        href: Ar(S, o.value),
        source: da(S),
        body: j,
        excerpt: k.text,
        more: k.more,
        links: Fr(S),
        details: Wr(S),
        anchorName: Z.name,
        anchorRoute: Z.route
      };
    })), h = (S, j) => `${S} ${j.toLowerCase()}${S === 1 ? "" : j.toLowerCase() === "activity" ? " entries" : "s"}`, V = g(() => f.value.map((S) => h(S.count, S.label)).join(", "));
    async function q(S) {
      const j = ++y;
      i.value = "";
      const k = Mr(S);
      if (!k.length || !Dt) {
        o.value = {};
        return;
      }
      try {
        const P = {};
        for (const J of Nr(k, No)) {
          const { data: z } = await Dt.get(`/api/v1/meetings?limit=${J.length}&external_ids=${encodeURIComponent(J.join(","))}`);
          if (z?.success !== !0) throw new Error(typeof z?.error == "string" && z.error ? z.error : "The meetings behind these calls could not be read.");
          Object.assign(P, Tr(z.items));
        }
        if (j !== y) return;
        o.value = P;
      } catch (P) {
        if (j !== y) return;
        o.value = {}, i.value = P instanceof Error && P.message ? P.message : "The meetings behind these calls could not be read.";
      }
    }
    de(() => t.activities, (S) => {
      S.some(St) ? q(S) : (y++, o.value = {}, i.value = "");
    }, { immediate: !0 });
    function F(S, j) {
      if (!(j.button !== 0 || j.metaKey || j.ctrlKey || j.shiftKey || j.altKey))
        try {
          ne.navigate(S), j.preventDefault();
        } catch {
        }
    }
    return (S, j) => (n(), s("section", eo, [
      a("header", to, [
        a("div", null, [
          j[2] || (j[2] = a("h2", null, "Activity", -1)),
          V.value ? (n(), s("p", ao, u(V.value), 1)) : R("", !0)
        ])
      ]),
      i.value ? (n(), s("p", no, u(i.value) + " The history below is the CRM's own record, without the links that open each call. ", 1)) : R("", !0),
      f.value.length > 1 ? (n(), s("div", lo, [
        a("button", {
          type: "button",
          class: "crm-kind",
          "aria-pressed": N.value.length === e.activities.length,
          onClick: j[0] || (j[0] = (k) => C.value = "")
        }, "All", 8, so),
        (n(!0), s(U, null, Y(f.value, (k) => (n(), s("button", {
          key: k.key,
          type: "button",
          class: "crm-kind",
          "aria-pressed": C.value === k.key,
          onClick: (P) => C.value = C.value === k.key ? "" : k.key
        }, [
          H(u(k.label) + " ", 1),
          a("span", null, u(k.count), 1)
        ], 8, ro))), 128))
      ])) : R("", !0),
      _.value.length ? (n(), s("ol", oo, [
        (n(!0), s(U, null, Y(_.value, (k) => (n(), s("li", {
          key: k.id
        }, [
          (n(), le(Xt(k.href ? "a" : "div"), {
            class: te(["crm-timeline-row", { open: !!k.href }]),
            href: k.href || void 0,
            onClick: (P) => k.href && F(k.href, P)
          }, {
            default: Qt(() => [
              a("span", io, [
                x(b(T), {
                  icon: k.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              a("span", co, [
                a("span", uo, [
                  a("strong", null, u(k.title), 1),
                  k.ago ? (n(), s("span", vo, u(k.ago), 1)) : R("", !0)
                ]),
                a("time", {
                  class: "crm-timeline-when",
                  datetime: k.occurredAt
                }, u(k.when), 9, mo),
                a("span", fo, [
                  (n(!0), s(U, null, Y(k.facts, (P) => (n(), s("span", {
                    key: P.key,
                    class: "crm-fact"
                  }, [
                    P.icon ? (n(), le(b(T), {
                      key: 0,
                      icon: P.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : R("", !0),
                    H(u(P.label), 1)
                  ]))), 128)),
                  k.source ? (n(), s("span", bo, [
                    x(b(T), {
                      icon: "tabler:plug-connected",
                      "aria-hidden": "true"
                    }),
                    H(u(k.source), 1)
                  ])) : R("", !0)
                ]),
                k.people.length ? (n(), s("span", yo, [
                  j[3] || (j[3] = a("span", { class: "crm-timeline-with" }, "With", -1)),
                  (n(!0), s(U, null, Y(k.people, (P) => (n(), s("span", {
                    key: P.email,
                    title: P.email
                  }, u(P.name), 9, po))), 128)),
                  k.hidden ? (n(), s("span", ho, "+" + u(k.hidden) + " more", 1)) : R("", !0)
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
          k.body ? (n(), s("div", go, [
            a("p", {
              id: `${b(m)}-${k.id}`,
              class: te({ full: p.value.has(k.id) })
            }, u(p.value.has(k.id) ? k.body : k.excerpt), 11, ko),
            k.more ? (n(), s("button", {
              key: 0,
              type: "button",
              class: "crm-text-button",
              "aria-expanded": p.value.has(k.id),
              "aria-controls": `${b(m)}-${k.id}`,
              onClick: (P) => $(k.id)
            }, u(p.value.has(k.id) ? "Show less" : "Show all"), 9, _o)) : R("", !0)
          ])) : R("", !0),
          k.href || k.links.length ? (n(), s("p", $o, [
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
            ], 8, wo)) : R("", !0),
            (n(!0), s(U, null, Y(k.links, (P) => (n(), s("a", {
              key: P.key,
              href: P.href,
              target: "_blank",
              rel: "noopener noreferrer"
            }, [
              x(b(T), {
                icon: P.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              H(u(P.label), 1)
            ], 8, Co))), 128))
          ])) : R("", !0),
          k.anchorName ? (n(), s("p", jo, [
            x(b(T), {
              icon: "tabler:corner-down-right",
              "aria-hidden": "true"
            }),
            k.anchorRoute ? (n(), s("button", {
              key: 0,
              type: "button",
              onClick: (P) => l("navigate", k.anchorRoute)
            }, u(k.anchorName), 9, So)) : (n(), s("span", xo, u(k.anchorName), 1))
          ])) : R("", !0),
          k.details.length ? (n(), s("details", Io, [
            a("summary", null, [
              x(b(T), {
                icon: "tabler:chevron-right",
                class: "crm-more-caret",
                "aria-hidden": "true"
              }),
              j[5] || (j[5] = a("span", null, "Details", -1))
            ]),
            a("dl", null, [
              (n(!0), s(U, null, Y(k.details, (P) => (n(), s("div", {
                key: P.label
              }, [
                a("dt", null, u(P.label), 1),
                a("dd", null, u(P.text), 1)
              ]))), 128))
            ])
          ])) : R("", !0)
        ]))), 128))
      ])) : (n(), s("p", Ro, "Nothing has been logged against this record yet.")),
      e.hasMore ? (n(), s("button", {
        key: 4,
        class: "crm-button crm-timeline-more",
        type: "button",
        disabled: e.loadingMore,
        onClick: j[1] || (j[1] = (k) => l("more"))
      }, u(e.loadingMore ? "Loading…" : "Show earlier activity"), 9, Mo)) : R("", !0)
    ]));
  }
}), Vo = {
  key: 0,
  class: "crm-card crm-related-card"
}, Ao = { class: "crm-card-head" }, Lo = { class: "crm-related-kind" }, Oo = ["onClick"], Eo = { class: "crm-avatar" }, Do = ["onClick"], Fo = /* @__PURE__ */ ce({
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
    const t = e, l = r, o = pa, i = L(/* @__PURE__ */ new Set()), y = g(() => ya(ba(t.record, t.fields), t.objects).map((m) => ({
      ...m,
      visible: i.value.has(m.type) ? m.rows : m.rows.slice(0, o),
      hidden: i.value.has(m.type) ? 0 : Math.max(0, m.rows.length - o)
    }))), I = g(() => y.value.reduce((m, $) => m + $.rows.length, 0));
    function C(m) {
      return t.objects.find(($) => $.type === m)?.label || ie(m);
    }
    function f(m) {
      return t.names[m.id]?.name || C(m.type);
    }
    function N(m) {
      return Kr(m, t.attributes, t.objectType);
    }
    function p(m) {
      i.value = new Set(i.value).add(m);
      const $ = y.value.find((_) => _.type === m);
      $ && l("hydrate", $.rows.map((_) => _.id));
    }
    return (m, $) => I.value ? (n(), s("section", Vo, [
      a("header", Ao, [
        a("div", null, [
          $[0] || ($[0] = a("h2", null, "Related", -1)),
          a("p", null, u(I.value) + " connected record" + u(I.value === 1 ? "" : "s"), 1)
        ])
      ]),
      (n(!0), s(U, null, Y(y.value, (_) => (n(), s("div", {
        key: _.type,
        class: "crm-related-group"
      }, [
        a("p", Lo, [
          H(u(_.label), 1),
          a("span", null, u(_.rows.length), 1)
        ]),
        (n(!0), s(U, null, Y(_.visible, (h) => (n(), s("button", {
          key: `${h.direction}:${h.attr}:${h.id}`,
          class: "crm-related",
          type: "button",
          onClick: (V) => l("navigate", b(we)(h.type, h.id))
        }, [
          a("span", Eo, u(b(Ee)(f(h))), 1),
          a("span", null, [
            a("strong", null, u(f(h)), 1),
            a("small", null, u(N(h)), 1)
          ]),
          x(b(T), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, Oo))), 128)),
        _.hidden ? (n(), s("button", {
          key: 0,
          class: "crm-related-more",
          type: "button",
          onClick: (h) => p(_.type)
        }, " Show " + u(_.hidden) + " more ", 9, Do)) : R("", !0)
      ]))), 128))
    ])) : R("", !0);
  }
}), Bo = {
  key: 0,
  class: "crm-state"
}, Po = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Uo = {
  key: 2,
  class: "crm-state"
}, Wo = {
  key: 3,
  class: "crm-record"
}, qo = { class: "crm-record-hero" }, Ko = { class: "crm-avatar large" }, Yo = { class: "crm-record-title" }, zo = { class: "crm-eyebrow" }, Go = { class: "crm-hero-facts" }, Ho = {
  key: 0,
  class: "crm-hero-fact"
}, Qo = {
  key: 1,
  class: "crm-hero-fact"
}, Jo = {
  key: 2,
  class: "crm-hero-fact"
}, Xo = { class: "crm-record-actions" }, Zo = {
  key: 1,
  class: "crm-pill"
}, ei = { class: "crm-record-layout" }, ti = { class: "crm-record-main" }, ai = { class: "crm-card-head" }, ni = { class: "crm-record-side" }, Ht = 50, li = /* @__PURE__ */ ce({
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
    const t = e, l = r, o = L(null), i = L([]), y = L(Ht), I = L(!1), C = L([]), f = L({}), N = L(!0), p = L(!1), m = L(!1), $ = L(""), _ = g(() => Re(t.attributes, t.object.type)), h = g(() => o.value ? Le(o.value, _.value) : Ct(t.recordId)), V = g(() => o.value ? mn(_.value, o.value.values) : {}), q = g(() => na(qr(i.value))), F = g(() => [tt(_.value)?.attr, V.value.status?.attr].filter((B) => !!B)), S = g(() => i.value.length >= y.value), j = g(() => {
      const B = o.value?.values || {}, M = _.value.find((K) => K.data_type === "email" && fn(B[K.attr]));
      return M ? String(B[M.attr] ?? "") : "";
    }), k = L(/* @__PURE__ */ new Set()), P = g(() => C.value.filter((B) => k.value.has(B.tag)));
    async function J(B) {
      await Promise.all(B.map(async (M) => {
        await pr(M.tag), customElements.get(M.tag) && k.value.add(M.tag);
      }));
    }
    async function z(B, M) {
      const K = Yr(ba(B, _.value), t.objects);
      for (const ye of M) {
        const Q = fa(ye, t.recordId);
        Q && !K.includes(Q) && K.push(Q);
      }
      const me = {};
      K.length && Ze(await Ie(t.crmId, K), t.object.type, me, t.attributes), f.value = me;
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
        const [M, K, me] = await Promise.all([
          bn(t.crmId, t.recordId),
          vt(t.crmId, t.recordId, y.value),
          yn(t.crmId, t.object.type)
        ]);
        o.value = M, i.value = K, C.value = me, J(me), await z(M, K), $.value = "";
      } catch (M) {
        B.background || ($.value = re(M, "Record could not load."));
      } finally {
        B.background || (N.value = !1);
      }
    }
    async function E() {
      if (I.value) return;
      I.value = !0;
      const B = y.value + Ht;
      try {
        i.value = await vt(t.crmId, t.recordId, B), y.value = B, await z(o.value, i.value);
      } catch (M) {
        ne.toast({ severity: "error", summary: "Could not load earlier activity", detail: re(M, "CRM query failed.") });
      } finally {
        I.value = !1;
      }
    }
    async function w(B) {
      if (!o.value) return;
      const M = Pn(t.recordId, t.object.type, _.value, o.value.values, B);
      if (!M.length) {
        m.value = !1;
        return;
      }
      p.value = !0;
      try {
        await Xe(t.crmId, M), ne.toast({ severity: "success", summary: "Record saved", detail: h.value }), m.value = !1, await O(), l("changed");
      } catch (K) {
        ne.toast({ severity: "error", summary: "Could not save record", detail: re(K, "CRM write failed.") });
      } finally {
        p.value = !1;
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
    }), Fe(() => O()), (B, M) => N.value ? (n(), s("div", Bo, [
      x(b(T), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      M[9] || (M[9] = H(" Loading record…", -1))
    ])) : $.value ? (n(), s("div", Po, [
      x(b(T), { icon: "tabler:alert-circle" }),
      a("div", null, [
        M[10] || (M[10] = a("strong", null, "Record could not load", -1)),
        a("span", null, u($.value), 1)
      ]),
      a("button", {
        class: "crm-button",
        onClick: M[0] || (M[0] = (K) => O())
      }, "Try again")
    ])) : o.value ? (n(), s("article", Wo, [
      a("header", qo, [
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
        a("span", Ko, u(b(Ee)(h.value)), 1),
        a("div", Yo, [
          a("span", zo, u(b(ge)(e.object)), 1),
          a("h1", null, u(h.value), 1),
          a("div", Go, [
            V.value.relation ? (n(), s("span", Ho, [
              a("small", null, u(V.value.relation.label || V.value.relation.attr), 1),
              x(De, {
                value: o.value.values[V.value.relation.attr],
                attribute: V.value.relation,
                names: f.value,
                onNavigate: M[3] || (M[3] = (K) => l("navigate", K))
              }, null, 8, ["value", "attribute", "names"])
            ])) : R("", !0),
            V.value.status ? (n(), s("span", Qo, [
              a("small", null, u(V.value.status.label || V.value.status.attr), 1),
              x(De, {
                value: o.value.values[V.value.status.attr],
                attribute: V.value.status,
                names: f.value
              }, null, 8, ["value", "attribute", "names"])
            ])) : R("", !0),
            q.value ? (n(), s("span", Jo, [
              M[12] || (M[12] = a("small", null, "Last touch", -1)),
              a("span", null, u(q.value), 1)
            ])) : R("", !0)
          ])
        ]),
        a("div", Xo, [
          e.canWrite ? (n(), s(U, { key: 0 }, [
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
          ], 64)) : (n(), s("span", Zo, [
            x(b(T), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            M[15] || (M[15] = H("Read-only", -1))
          ]))
        ])
      ]),
      a("div", ei, [
        a("div", ti, [
          x(Zr, {
            record: o.value,
            fields: _.value,
            names: f.value,
            stated: F.value,
            onNavigate: M[5] || (M[5] = (K) => l("navigate", K))
          }, null, 8, ["record", "fields", "names", "stated"]),
          x(Fo, {
            record: o.value,
            fields: _.value,
            attributes: e.attributes,
            objects: e.objects,
            names: f.value,
            "object-type": e.object.type,
            onNavigate: M[6] || (M[6] = (K) => l("navigate", K)),
            onHydrate: Z
          }, null, 8, ["record", "fields", "attributes", "objects", "names", "object-type"]),
          (n(!0), s(U, null, Y(P.value, (K) => (n(), s("section", {
            key: K.tag,
            class: "crm-card crm-panel-card"
          }, [
            a("header", ai, [
              a("div", null, [
                a("h2", null, u(K.title), 1)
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
        a("div", ni, [
          x(To, {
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
        saving: p.value,
        onClose: M[8] || (M[8] = (K) => m.value = !1),
        onSave: w
      }, null, 8, ["crm-id", "title", "attributes", "schema", "record", "saving"])) : R("", !0)
    ])) : (n(), s("div", Uo, [
      x(b(T), { icon: "tabler:file-off" }),
      M[11] || (M[11] = a("div", null, [
        a("strong", null, "Record not found"),
        a("span", null, "It may have been removed.")
      ], -1)),
      a("button", {
        class: "crm-button",
        onClick: M[1] || (M[1] = (K) => l("back"))
      }, "Back to " + u(e.object.label), 1)
    ]));
  }
}), si = { class: "crm-page crm-review" }, ri = { class: "crm-review-bar" }, oi = { class: "crm-chip" }, ii = {
  key: 0,
  class: "crm-state"
}, ci = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, ui = {
  key: 2,
  class: "crm-empty"
}, di = { class: "crm-empty-icon" }, vi = {
  key: 3,
  class: "crm-review-wrap"
}, mi = {
  key: 0,
  class: "crm-review-group"
}, fi = { class: "crm-card-head" }, bi = { class: "crm-merge-grid" }, yi = { class: "crm-merge-who" }, pi = { class: "crm-avatar small" }, hi = { class: "crm-flag" }, gi = { class: "crm-merge-id" }, ki = { class: "crm-merge-vals" }, _i = {
  key: 0,
  class: "crm-muted"
}, $i = { class: "crm-conf-line" }, wi = ["disabled"], Ci = { class: "crm-review-foot" }, ji = 50, Si = /* @__PURE__ */ ce({
  __name: "ReviewQueue",
  props: {
    crmId: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean }
  },
  setup(e) {
    const r = e, t = L([]), l = L({}), o = L(!0), i = L(""), y = g(() => Object.fromEntries(r.objects.map((q) => [q.type, q.label]))), I = g(() => {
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
    function p(q) {
      return wn(q.confidence ?? 0);
    }
    function m(q) {
      return Cn(q.confidence ?? 0);
    }
    function $(q) {
      return `${m(q)} confidence`;
    }
    function _(q) {
      return jn(q.reason || "");
    }
    async function h() {
      o.value = !0, i.value = "";
      try {
        const q = await ea(r.crmId, { limit: ji });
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
    function V() {
      ne.navigate("/inbox");
    }
    return de(() => r.crmId, h), Fe(h), (q, F) => (n(), s("section", si, [
      a("header", ri, [
        F[1] || (F[1] = a("div", null, [
          a("span", { class: "crm-eyebrow" }, "Queues"),
          a("h1", null, "Needs review")
        ], -1)),
        a("span", oi, u(I.value), 1),
        F[2] || (F[2] = a("span", { class: "crm-grow" }, null, -1)),
        a("button", {
          class: "crm-button",
          onClick: V
        }, [
          x(b(T), { icon: "tabler:inbox" }),
          F[0] || (F[0] = H("Open review inbox", -1))
        ])
      ]),
      o.value ? (n(), s("div", ii, [
        x(b(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        F[3] || (F[3] = H(" Loading review queue…", -1))
      ])) : i.value ? (n(), s("div", ci, [
        x(b(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          F[4] || (F[4] = a("strong", null, "Review queue could not load", -1)),
          a("span", null, u(i.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: h
        }, "Try again")
      ])) : C.value ? (n(), s("div", ui, [
        a("span", di, [
          x(b(T), { icon: "tabler:checks" })
        ]),
        F[5] || (F[5] = a("h2", null, "Nothing to review", -1)),
        F[6] || (F[6] = a("p", null, "Possible duplicate records appear here when identity resolution finds a match.", -1))
      ])) : (n(), s("div", vi, [
        t.value.length ? (n(), s("section", mi, [
          F[10] || (F[10] = a("h2", { class: "crm-review-h" }, "Merge suggestions", -1)),
          (n(!0), s(U, null, Y(t.value, (S) => (n(), s("article", {
            key: `${S.left_id}:${S.right_id}`,
            class: "crm-card crm-merge"
          }, [
            a("header", fi, [
              a("div", null, [
                F[7] || (F[7] = a("h2", null, "Possible duplicate", -1)),
                a("p", null, u(y.value[S.object_type] || S.object_type), 1)
              ]),
              a("span", {
                class: te(["crm-pill", `tone-${m(S)}`])
              }, u(p(S)) + "% · " + u(_(S)), 3)
            ]),
            a("div", bi, [
              (n(!0), s(U, null, Y([{ id: S.left_id, tag: "Record A" }, { id: S.right_id, tag: "Record B" }], (j) => (n(), s("div", {
                key: j.id,
                class: "crm-merge-col"
              }, [
                a("div", yi, [
                  a("span", pi, u(b(Ee)(f(j.id))), 1),
                  a("strong", null, u(f(j.id)), 1),
                  a("span", hi, u(j.tag), 1)
                ]),
                a("code", gi, u(j.id), 1),
                a("dl", ki, [
                  (n(!0), s(U, null, Y(N(j.id), (k) => (n(), s("div", {
                    key: k.attr
                  }, [
                    a("dt", null, u(k.label), 1),
                    a("dd", null, u(k.value), 1)
                  ]))), 128)),
                  N(j.id).length ? R("", !0) : (n(), s("p", _i, "No hydrated field values."))
                ])
              ]))), 128))
            ]),
            a("div", $i, [
              a("span", {
                class: te(["crm-meter", `tone-${m(S)}`])
              }, [
                a("i", {
                  style: Wa({ width: p(S) + "%" })
                }, null, 4)
              ], 2),
              a("span", null, u($(S)), 1),
              F[9] || (F[9] = a("span", { class: "crm-grow" }, null, -1)),
              a("button", {
                class: "crm-button primary",
                disabled: !e.canWrite,
                onClick: V
              }, [
                x(b(T), { icon: "tabler:external-link" }),
                F[8] || (F[8] = H("Resolve in inbox", -1))
              ], 8, wi)
            ])
          ]))), 128))
        ])) : R("", !0),
        a("p", Ci, [
          x(b(T), { icon: "tabler:info-circle" }),
          F[11] || (F[11] = H(" Decisions are recorded through the review inbox so the durable Block resumes correctly.", -1))
        ])
      ]))
    ]));
  }
}), xi = ["data-route", "data-record-id"], Ii = {
  key: 0,
  class: "crm-state full"
}, Ri = {
  key: 1,
  class: "crm-chooser full",
  "aria-label": "Create your CRM workspace"
}, Mi = { class: "crm-chooser-card" }, Ni = { class: "crm-chooser-mark" }, Ti = { key: 1 }, Vi = {
  key: 2,
  class: "crm-chooser full",
  role: "dialog",
  "aria-label": "Choose a CRM workspace"
}, Ai = { class: "crm-chooser-card" }, Li = { class: "crm-chooser-mark" }, Oi = { class: "crm-chooser-list" }, Ei = ["onClick"], Di = { class: "crm-object-icon" }, Fi = {
  key: 3,
  class: "crm-state full error",
  role: "alert"
}, Bi = { class: "crm-content" }, Pi = {
  key: 2,
  class: "crm-state full",
  "data-test": "unresolved-record"
}, Ui = {
  key: 5,
  class: "crm-state full",
  "data-test": "unknown-object"
}, Wi = {
  key: 6,
  class: "crm-state full"
}, qi = 300, Ki = 2e3, Yi = 3e4, zi = /* @__PURE__ */ ce({
  __name: "CrmSurface",
  setup(e) {
    const r = Da(), t = Fa(), l = L(null), o = L(!0), i = L(""), y = L(!1), I = L(!1), C = L(!0), f = L(null), N = L(""), p = L(0);
    let m, $ = null, _, h = 0, V = Date.now();
    function q(G) {
      return G ? JSON.stringify([G.crm_id, G.workspace_label, G.can_write, G.objects, G.attributes, G.pipelines, G.views]) : "";
    }
    async function F() {
      const G = h;
      try {
        const A = await Kt(me.value);
        if (G !== h) return;
        if (Yt(A)) {
          y.value = !0, I.value = A.can_create, l.value = null, m?.();
          return;
        }
        if (q(A) === q(l.value)) return;
        l.value = A, C.value = A.can_write;
      } catch {
      }
    }
    async function S() {
      const G = h, A = l.value?.crm_id;
      if (!A) return;
      try {
        await gn(A);
      } catch {
        return;
      }
      if (G !== h) return;
      p.value++;
      const ee = Date.now();
      ee - V < Yi || (V = ee, F());
    }
    const j = xn(() => {
      S();
    }, { quietMs: qi, maxWaitMs: Ki }), k = /* @__PURE__ */ new Set(["review", "model"]), P = L(null);
    de(() => r.value?.route, (G) => {
      const A = String(G ?? "").replace(/^\/+|\/+$/g, "");
      $ && A !== $ || (P.value = A, $ = null);
    });
    const J = g(() => {
      const G = String(P.value ?? r.value?.route ?? "").replace(/^\/+|\/+$/g, "");
      return G === r.value?.entryId ? "" : G;
    }), z = g(() => J.value.split("/").filter(Boolean)), Z = g(() => k.has(z.value[0]) ? z.value[0] : "records"), O = g(() => Z.value === "records" ? z.value[0] ?? "" : ""), E = g(() => {
      const G = l.value?.objects || [];
      return Z.value !== "records" || O.value === "" ? G[0] : G.find((A) => A.type === O.value);
    }), w = g(() => O.value !== "" && (l.value?.objects || []).length > 0 && !E.value ? O.value : ""), D = g(() => E.value !== void 0 && E.value.type === O.value ? pn(z.value) : { kind: "none" }), B = g(() => D.value.kind === "record" ? D.value.recordId : void 0), M = g(() => D.value.kind === "unresolvable" ? D.value.segment : ""), K = g(() => String(r.value?.entryId || "").trim() || String(r.value?.componentId || "").trim()), me = g(() => N.value || K.value), ye = g(() => l.value?.workspace_label || "");
    function Q(G) {
      const A = G.replace(/^\//, "");
      $ = A, r.value?.entryId || t("navigate", { route: A }), P.value = A, _ && clearTimeout(_), _ = setTimeout(() => {
        $ = null;
      }, 1e3);
    }
    async function fe() {
      const G = ++h;
      o.value = !0, i.value = "", f.value = null, y.value = !1;
      try {
        const A = await Kt(me.value);
        if (G !== h) return;
        if (Yt(A)) {
          y.value = !0, I.value = A.can_create, l.value = null, m?.();
          return;
        }
        l.value = A, C.value = A.can_write, m?.(), m = Ka(`kickside.thread.${A.crm_id}`, () => j.signal());
      } catch (A) {
        if (G !== h) return;
        A instanceof hn ? (f.value = A.candidates, l.value = null) : i.value = re(A, "CRM could not be opened.");
      } finally {
        G === h && (o.value = !1);
      }
    }
    function Ne() {
      N.value = "", fe();
    }
    function at(G) {
      N.value = G.id, fe();
    }
    function Be(G) {
      G.crm_id !== l.value?.crm_id && (N.value = G.crm_id, fe());
    }
    return Fe(fe), Jt(() => {
      h++, m?.(), j.cancel(), _ && clearTimeout(_);
    }), (G, A) => (n(), s("main", {
      class: "crm-app",
      "data-route": J.value,
      "data-record-id": B.value || ""
    }, [
      o.value ? (n(), s("div", Ii, [
        x(b(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        A[4] || (A[4] = H(" Opening CRM…", -1))
      ])) : y.value ? (n(), s("section", Ri, [
        a("div", Mi, [
          a("span", Ni, [
            x(b(T), {
              icon: "tabler:address-book",
              "aria-hidden": "true"
            })
          ]),
          a("h1", null, u(I.value ? "Create your CRM" : "No CRM workspace is available"), 1),
          I.value ? (n(), s(U, { key: 0 }, [
            A[5] || (A[5] = a("p", null, "Start with one workspace. Its objects, fields, and pipelines stay configuration-driven.", -1)),
            x(Sn, {
              mode: "initial",
              onCreated: at
            })
          ], 64)) : (n(), s("p", Ti, "An administrator can create a CRM workspace and share it with you."))
        ])
      ])) : f.value ? (n(), s("section", Vi, [
        a("div", Ai, [
          a("span", Li, [
            x(b(T), {
              icon: "tabler:versions",
              "aria-hidden": "true"
            })
          ]),
          A[6] || (A[6] = a("h1", null, "Choose a workspace", -1)),
          A[7] || (A[7] = a("p", null, "You can reach more than one CRM. Pick which one to open.", -1)),
          a("div", Oi, [
            (n(!0), s(U, null, Y(f.value, (ee) => (n(), s("button", {
              key: ee.crm_id,
              onClick: (xt) => Be(ee)
            }, [
              a("span", Di, [
                x(b(T), {
                  icon: "tabler:address-book",
                  "aria-hidden": "true"
                })
              ]),
              a("span", null, [
                a("strong", null, u(ee.label), 1),
                a("small", null, u(ee.component_id), 1)
              ]),
              x(b(T), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ], 8, Ei))), 128))
          ])
        ])
      ])) : i.value || !l.value ? (n(), s("div", Fi, [
        x(b(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          A[8] || (A[8] = a("strong", null, "CRM could not open", -1)),
          a("span", null, u(i.value || "No CRM data was returned."), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: fe
        }, "Try again")
      ])) : (n(), s(U, { key: 4 }, [
        x(Dn, {
          "crm-id": l.value.crm_id,
          objects: l.value.objects,
          "active-object": E.value?.type,
          "active-surface": Z.value,
          "workspace-label": ye.value,
          "can-write": C.value,
          revision: p.value,
          onNavigate: Q
        }, null, 8, ["crm-id", "objects", "active-object", "active-surface", "workspace-label", "can-write", "revision"]),
        a("section", Bi, [
          Z.value === "review" ? (n(), le(Si, {
            key: 0,
            "crm-id": l.value.crm_id,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": C.value
          }, null, 8, ["crm-id", "objects", "attributes", "can-write"])) : Z.value === "model" ? (n(), le($n, {
            key: 1,
            "crm-id": l.value.crm_id,
            initial: l.value,
            "can-write": C.value,
            "can-delete": l.value.can_delete === !0,
            onChanged: A[0] || (A[0] = (ee) => l.value = ee),
            onDeleted: Ne
          }, null, 8, ["crm-id", "initial", "can-write", "can-delete"])) : E.value && M.value ? (n(), s("div", Pi, [
            x(b(T), { icon: "tabler:file-off" }),
            a("div", null, [
              A[9] || (A[9] = a("strong", null, "Record not found", -1)),
              a("span", null, "This address does not name a record in " + u(E.value.label) + ".", 1)
            ]),
            a("button", {
              class: "crm-button",
              onClick: A[1] || (A[1] = (ee) => Q(E.value.type))
            }, "Back to " + u(E.value.label), 1)
          ])) : E.value && B.value ? (n(), le(li, {
            key: B.value,
            "crm-id": l.value.crm_id,
            "record-id": B.value,
            object: E.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            "can-write": C.value,
            revision: p.value,
            onBack: A[2] || (A[2] = (ee) => Q(E.value.type)),
            onNavigate: Q,
            onChanged: fe
          }, null, 8, ["crm-id", "record-id", "object", "objects", "attributes", "can-write", "revision"])) : E.value ? (n(), le(br, {
            key: E.value.type,
            "crm-id": l.value.crm_id,
            object: E.value,
            objects: l.value.objects,
            attributes: l.value.attributes,
            pipelines: l.value.pipelines,
            views: l.value.views,
            "can-write": C.value,
            revision: p.value,
            onNavigate: Q,
            onChanged: fe
          }, null, 8, ["crm-id", "object", "objects", "attributes", "pipelines", "views", "can-write", "revision"])) : w.value ? (n(), s("div", Ui, [
            x(b(T), { icon: "tabler:category-off" }),
            a("div", null, [
              A[10] || (A[10] = a("strong", null, "Not found", -1)),
              a("span", null, "This CRM has nothing called “" + u(w.value) + "”.", 1)
            ]),
            l.value.objects[0] ? (n(), s("button", {
              key: 0,
              class: "crm-button",
              onClick: A[3] || (A[3] = (ee) => Q(l.value.objects[0].type))
            }, "Back to " + u(l.value.objects[0].label), 1)) : R("", !0)
          ])) : (n(), s("div", Wi, [
            x(b(T), { icon: "tabler:category-off" }),
            A[11] || (A[11] = a("div", null, [
              a("strong", null, "No CRM objects"),
              a("span", null, "Define objects in System settings under CRM to begin.")
            ], -1))
          ]))
        ])
      ], 64))
    ], 8, xi));
  }
}), nc = {
  rootComponent: zi,
  plugins: [Ba]
};
export {
  nc as mountConfig
};
//# sourceMappingURL=surface-mount-B2lElLXA.js.map

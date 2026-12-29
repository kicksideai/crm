import { u as Wa, a as Ka, P as qa } from "./wc-runtime-Be-ICKk2.js";
import { defineComponent as ie, openBlock as n, createElementBlock as l, createElementVNode as a, normalizeClass as te, createVNode as x, unref as f, toDisplayString as d, renderSlot as Ya, createTextVNode as H, createCommentVNode as R, createBlock as ne, createSlots as za, withCtx as wt, ref as E, computed as h, watch as me, onMounted as Ue, Fragment as U, renderList as z, withDirectives as Xe, vModelSelect as Ga, withKeys as ft, withModifiers as at, vModelText as bt, useId as Ct, reactive as Ha, onBeforeUnmount as aa, resolveDynamicComponent as na, normalizeStyle as Qa } from "vue";
import { host as le, loadByTagName as Ja, api as Wt, on as Kt } from "@wippy-fe/proxy";
import { c as la, m as sa, r as jt, t as nt, f as Re, a as St, s as Ze, d as ye, h as ue, g as De, o as Ne, i as Xa, j as Za, O as qt, k as Be, l as Yt, n as en, p as tn, q as zt, w as an, u as xt, v as It, x as ra, y as oa, z as nn, A as ln, B as sn, C as rn, D as on, E as ge, F as Ce, G as Fe, H as Je, I as cn, J as un, K as Gt, L as yt, e as oe, M as Ht, N as Me, P as dn, Q as et, R as vn, S as mn, T as tt, U as fn, V as bn, W as yn, X as Qt, Y as pn, Z as hn, _ as gn, $ as ia, a0 as Rt, a1 as kn, a2 as _n, a3 as $n, a4 as wn, a5 as Cn, b as Jt, a6 as Xt, a7 as jn, a8 as Sn } from "./crm-api-CPkGlqUn.js";
import { Icon as T } from "@iconify/vue";
import { s as xn, a as In, _ as Rn } from "./CrmSettings.vue_vue_type_script_setup_true_lang-CtdB8E4R.js";
import { _ as Mn } from "./RecordPickerControl.vue_vue_type_script_setup_true_lang-C7JjYe0V.js";
import { c as Nn, a as Tn, r as An } from "./model-COKQFUj6.js";
import { _ as Vn } from "./CrmCreate.vue_vue_type_script_setup_true_lang-DwR5ZdoX.js";
function Ee(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ln(e, o) {
  return e;
}
function On(e, o, t) {
  if (o !== void 0 && !o) return null;
  const r = Ee(e) ? e : {}, s = [
    r,
    Ee(r.data) ? r.data : null,
    Ee(r.payload) ? r.payload : null,
    Ee(r.detail) ? r.detail : null
  ].filter(Boolean);
  for (const i of s) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const b = String(i.component_id || ""), j = String(r.topic || i.topic || "");
    if (o === void 0) {
      if (!b && (!j.startsWith("component.") || j === "component.")) continue;
    } else if (b && b !== o || !b && j !== `component.${o}`) continue;
    const N = b || o || j.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: N, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: N } : {
      event: "component.meta.changed",
      component_id: N,
      meta: Ln(Ee(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function En(e, o) {
  const t = On(e, o);
  return t && t.event !== "component.meta.changed" ? t : null;
}
const Dn = ["role"], Bn = { class: "kx-empty-title" }, Fn = {
  key: 0,
  class: "kx-empty-sub"
}, Pn = /* @__PURE__ */ ie({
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
    return (o, t) => (n(), l("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      a("div", {
        class: te(["kx-empty-ico", e.tone])
      }, [
        x(f(T), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      a("div", Bn, d(e.title), 1),
      e.hint || o.$slots.hint ? (n(), l("p", Fn, [
        Ya(o.$slots, "hint", {}, () => [
          H(d(e.hint), 1)
        ])
      ])) : R("", !0),
      e.cta ? (n(), ne(f(xn), {
        key: 1,
        label: e.cta,
        onClick: t[0] || (t[0] = (r) => o.$emit("cta"))
      }, za({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: wt(({ class: r }) => [
            x(f(T), {
              icon: e.ctaIcon,
              class: te(r),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : R("", !0)
    ], 8, Dn));
  }
});
function Un(e, o) {
  let t, r = 0;
  function s() {
    t = void 0, r = 0, e();
  }
  return {
    signal() {
      const i = Date.now();
      t ? clearTimeout(t) : r = i + o.maxWaitMs, t = setTimeout(s, Math.max(0, Math.min(o.quietMs, r - i)));
    },
    cancel() {
      t && clearTimeout(t), t = void 0, r = 0;
    }
  };
}
const Wn = { class: "crm-rail" }, Kn = { class: "crm-brand" }, qn = { class: "crm-brand-mark" }, Yn = { class: "crm-rail-scope" }, zn = {
  class: "crm-rail-nav",
  "aria-label": "CRM objects"
}, Gn = ["onClick"], Hn = {
  key: 0,
  class: "crm-rail-count"
}, Qn = {
  class: "crm-rail-nav",
  "aria-label": "CRM queues"
}, Jn = {
  key: 0,
  class: "crm-rail-badge"
}, Xn = {
  class: "crm-rail-nav",
  "aria-label": "CRM data model"
}, Zn = /* @__PURE__ */ ie({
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
    const t = e, r = o, s = E({}), i = E(0), b = h(() => t.activeSurface || "records");
    function j(p) {
      return p >= 1e3 ? `${(p / 1e3).toFixed(p >= 1e4 ? 0 : 1)}k` : String(p);
    }
    async function N() {
      const p = await Promise.all(t.objects.map(async (C) => {
        try {
          return [C.type, await la(t.crmId, C.type)];
        } catch {
          return null;
        }
      })), m = {};
      for (const C of p) C && (m[C[0]] = C[1]);
      s.value = m;
    }
    async function y() {
      try {
        i.value = (await sa(t.crmId, { limit: 1 })).total;
      } catch {
        i.value = 0;
      }
    }
    function w() {
      N(), y();
    }
    return me(() => [t.crmId, t.objects, t.revision], w), Ue(w), (p, m) => (n(), l("aside", Wn, [
      a("div", Kn, [
        a("span", qn, [
          x(f(T), {
            icon: "tabler:address-book",
            "aria-hidden": "true"
          })
        ]),
        m[3] || (m[3] = a("div", { class: "crm-brand-text" }, [
          a("strong", null, "CRM"),
          a("small", null, "Workbench")
        ], -1))
      ]),
      a("div", Yn, [
        a("span", null, [
          m[4] || (m[4] = H("Workspace ", -1)),
          a("strong", null, d(e.workspaceLabel || "CRM"), 1)
        ])
      ]),
      m[8] || (m[8] = a("div", { class: "crm-rail-label" }, "Objects", -1)),
      a("nav", zn, [
        (n(!0), l(U, null, z(e.objects, (C) => (n(), l("button", {
          key: C.type,
          class: te({ active: b.value === "records" && e.activeObject === C.type }),
          onClick: ($) => r("navigate", C.type)
        }, [
          x(f(T), {
            icon: C.icon || "tabler:category",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          a("span", null, d(C.label || C.type), 1),
          s.value[C.type] !== void 0 ? (n(), l("b", Hn, d(j(s.value[C.type])), 1)) : R("", !0)
        ], 10, Gn))), 128)),
        e.canWrite ? (n(), l("button", {
          key: 0,
          class: "crm-rail-add",
          onClick: m[0] || (m[0] = (C) => r("navigate", "model"))
        }, [
          x(f(T), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          m[5] || (m[5] = a("span", null, "New object", -1))
        ])) : R("", !0)
      ]),
      m[9] || (m[9] = a("div", { class: "crm-rail-label" }, "Queues", -1)),
      a("nav", Qn, [
        a("button", {
          class: te({ active: b.value === "review" }),
          onClick: m[1] || (m[1] = (C) => r("navigate", "review"))
        }, [
          x(f(T), {
            icon: "tabler:git-merge",
            "aria-hidden": "true"
          }),
          m[6] || (m[6] = a("span", null, "Needs review", -1)),
          i.value ? (n(), l("b", Jn, d(i.value), 1)) : R("", !0)
        ], 2)
      ]),
      m[10] || (m[10] = a("div", { class: "crm-rail-label" }, "Model", -1)),
      a("nav", Xn, [
        a("button", {
          class: te({ active: b.value === "model" }),
          onClick: m[2] || (m[2] = (C) => r("navigate", "model"))
        }, [
          x(f(T), {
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
function ze(e) {
  return `${e.kind}\0${e.type}\0${e.id}`;
}
function el(e) {
  return { kind: e.kind, type: e.type, id: e.id };
}
function pt(e, o, t, r, s) {
  return {
    type: e,
    body: {
      record_id: o,
      object_type: t,
      attr: r.attr,
      reference: el(s),
      ...r.config?.relation ? { relation: r.config.relation } : {}
    }
  };
}
function ht(e, o) {
  const t = /* @__PURE__ */ new Map(), r = new Set(e.filter((i) => i.data_type === "relation").map((i) => i.attr)), s = {};
  for (const [i, b] of Object.entries(o))
    r.has(i) ? t.set(i, jt(b)) : s[i] = b;
  for (const i of r) t.has(i) || t.set(i, []);
  return { scalars: s, relations: t };
}
function tl(e, o, t, r) {
  const s = ht(t, r), i = [{ type: je.recordCreated, body: { record_id: e, object_type: o, values: s.scalars } }];
  for (const b of t)
    if (b.data_type === "relation")
      for (const j of s.relations.get(b.attr) || [])
        i.push(pt(je.relationLinked, e, o, b, j));
  return i;
}
function al(e, o, t, r, s) {
  const i = ht(t, r), b = ht(t, s), j = {}, N = [], y = /* @__PURE__ */ new Set([...Object.keys(i.scalars), ...Object.keys(b.scalars)]);
  for (const p of y)
    JSON.stringify(i.scalars[p]) !== JSON.stringify(b.scalars[p]) && (b.scalars[p] === void 0 ? N.push(p) : j[p] = b.scalars[p]);
  const w = [];
  (Object.keys(j).length || N.length) && w.push({
    type: je.recordUpdated,
    body: { record_id: e, object_type: o, ...Object.keys(j).length ? { set: j } : {}, ...N.length ? { unset: N } : {} }
  });
  for (const p of t) {
    if (p.data_type !== "relation") continue;
    const m = i.relations.get(p.attr) || [], C = b.relations.get(p.attr) || [], $ = new Set(m.map(ze)), g = new Set(C.map(ze));
    for (const L of m)
      g.has(ze(L)) || w.push(pt(je.relationUnlinked, e, o, p, L));
    for (const L of C)
      $.has(ze(L)) || w.push(pt(je.relationLinked, e, o, p, L));
  }
  return w;
}
const ke = "$age", _e = "$last_activity", gt = [
  { key: ke, label: "Age" },
  { key: _e, label: "Last activity" }
], nl = 6, ll = 30, sl = 864e5, rl = {
  stage: ["stage", "deal_stage", "dealstage", "pipeline_stage"],
  owner: ["owner", "owner_name", "deal_owner", "account_owner"],
  created: ["created", "created_at", "created_date", "create_date", "createdate"],
  next_step: ["next_step", "next_steps"],
  tech_stack: ["tech_stack", "technology_stack", "technologies"]
};
function ol(e, o) {
  return o.includes(ye(e.label || "")) || o.includes(ye(e.attr));
}
function il(e, o) {
  if (e.data_type !== "select" || !o) return !1;
  const t = new Set(Ze(o).flatMap((s) => [ye(s.stage_id), ye(s.label)])), r = (e.config?.choices || []).map(cl);
  return r.length > 0 && r.every((s) => t.has(ye(s)));
}
function cl(e) {
  return String(typeof e == "object" && e !== null ? e.value ?? "" : e ?? "");
}
function kt(e, o, t) {
  const r = o.filter((y) => St(y) !== "hidden"), s = r.find((y) => Re(y).role === e);
  if (s) return s;
  const i = r.filter((y) => !Re(y).role || Re(y).role === "subtitle");
  if (e === "amount") return i.find((y) => y.data_type === "currency");
  if (e === "stage") {
    const y = i.find((w) => il(w, t));
    if (y) return y;
  }
  const b = rl[e] || [], N = (e === "created" ? i.filter((y) => y.data_type === "date" || y.data_type === "datetime") : i).find((y) => ol(y, b));
  return N || e !== "owner" ? N : i.find((y) => y.data_type === "relation" && y.config?.target?.kind === "principal");
}
function ul(e, o) {
  const t = nt(e), r = t ? [t.attr] : [], s = e.filter((i) => Re(i).list !== !1);
  if (o) {
    const i = (b) => {
      const j = kt(b, s, o);
      j && !r.includes(j.attr) && r.push(j.attr);
    };
    return i("stage"), i("amount"), i("owner"), r.push(ke, _e), i("next_step"), i("tech_stack"), r;
  }
  for (const i of s) {
    if (r.length >= nl) break;
    St(i) === "main" && !r.includes(i.attr) && r.push(i.attr);
  }
  return r;
}
function Ge(e, o) {
  return gt.find((t) => t.key === e)?.label || o.find((t) => t.attr === e)?.label || ue(e);
}
function ca(e, o) {
  const t = o ? e.values[o.attr] : void 0;
  return typeof t == "string" && t ? t : e.created_at || "";
}
function ua(e, o = Date.now()) {
  const t = e ? new Date(e).getTime() : Number.NaN;
  return Number.isNaN(t) ? null : Math.max(0, Math.floor((o - t) / sl));
}
const He = (e, o) => `${e} ${o}${e === 1 ? "" : "s"}`;
function da(e, o = Date.now()) {
  const t = ua(e, o);
  return t === null ? "" : t === 0 ? "Today" : t < 14 ? He(t, "day") : t < 60 ? He(Math.floor(t / 7), "week") : t < 730 ? He(Math.floor(t / 30.44), "month") : He(Math.floor(t / 365.25), "year");
}
function dl(e, o = Date.now()) {
  const t = da(e, o);
  return !t || t === "Today" ? t : `${t} ago`;
}
function va(e) {
  const o = Number(e?.stale_after_days);
  return Number.isFinite(o) && o > 0 ? o : ll;
}
function vl(e, o) {
  return o.some((t) => t.terminal !== void 0 || t.won !== void 0) ? e.terminal === !0 || e.terminal !== !1 && e.won !== void 0 : [e.stage_id, e.label].some((t) => ye(t).split("_").some((r) => ["won", "lost", "closed"].includes(r)));
}
function ml(e, o, t, r, s = Date.now()) {
  if (!o || !t) return !1;
  const i = Ze(o), b = ye(String(e.values[t.attr] ?? "")), j = i.find((y) => ye(y.stage_id) === b || ye(y.label) === b);
  if (!j || vl(j, i)) return !1;
  const N = ua(e.last_activity_at || ca(e, r), s);
  return N !== null && N >= va(o);
}
function fl(e) {
  return e.includes(ke) || e.includes(_e);
}
const bl = { class: "crm-reference-input" }, yl = {
  key: 0,
  class: "crm-reference-values",
  "aria-label": "Selected references"
}, pl = ["aria-label", "onClick"], hl = {
  key: 2,
  class: "crm-reference-compose"
}, gl = ["disabled"], kl = ["value"], _l = ["disabled", "placeholder", "aria-label", "onKeyup"], $l = ["disabled"], ma = /* @__PURE__ */ ie({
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
    const t = e, r = o, s = h(() => jt(t.modelValue)), i = E(""), b = E(""), j = h(() => t.target.kind === "principal" ? t.target.kinds || [] : []), N = h(() => t.target.kind === "component" ? String(t.target.class || "") : ""), y = h(() => N.value || b.value || j.value[0] || "");
    function w($) {
      if (t.cardinality === "many") {
        const g = s.value.filter((L) => !(L.kind === $.kind && L.type === $.type && L.id === $.id));
        r("update:modelValue", [...g, $]);
      } else r("update:modelValue", $);
    }
    function p($) {
      if (!$) {
        t.cardinality === "one" && r("update:modelValue", void 0);
        return;
      }
      const g = String(t.target.object_type || $.object_type);
      w({ kind: "record", type: g, id: $.record_id, label: De($, Ne(t.attributes || [], g)) });
    }
    function m() {
      const $ = i.value.trim(), g = y.value.trim();
      !$ || !g || t.target.kind === "record" || (w({ kind: t.target.kind, type: g, id: $ }), i.value = "");
    }
    function C($) {
      const g = s.value.filter((L, W) => W !== $);
      r("update:modelValue", t.cardinality === "many" ? g : void 0);
    }
    return ($, g) => (n(), l("div", bl, [
      s.value.length ? (n(), l("div", yl, [
        (n(!0), l(U, null, z(s.value, (L, W) => (n(), l("span", {
          key: `${L.kind}:${L.type}:${L.id}`,
          class: "crm-reference-chip"
        }, [
          a("span", null, d(L.label || f(ue)(L.id)), 1),
          a("small", null, d(f(ue)(L.type)), 1),
          e.disabled ? R("", !0) : (n(), l("button", {
            key: 0,
            type: "button",
            "aria-label": `Remove ${L.label || L.id}`,
            onClick: (F) => C(W)
          }, [
            x(f(T), { icon: "tabler:x" })
          ], 8, pl))
        ]))), 128))
      ])) : R("", !0),
      e.target.kind === "record" && (e.cardinality === "many" || !s.value.length) ? (n(), ne(Mn, {
        key: 1,
        "crm-id": e.crmId,
        "object-type": e.target.object_type,
        attributes: e.attributes,
        disabled: e.disabled,
        "model-value": e.cardinality === "one" ? s.value[0]?.id : "",
        placeholder: `Search ${f(ue)(e.target.object_type || "records")}…`,
        onSelect: p
      }, null, 8, ["crm-id", "object-type", "attributes", "disabled", "model-value", "placeholder"])) : e.target.kind !== "record" && (e.cardinality === "many" || !s.value.length) ? (n(), l("div", hl, [
        e.target.kind === "principal" && j.value.length > 1 ? Xe((n(), l("select", {
          key: 0,
          "onUpdate:modelValue": g[0] || (g[0] = (L) => b.value = L),
          class: "crm-input",
          disabled: e.disabled,
          "aria-label": "Principal type"
        }, [
          g[2] || (g[2] = a("option", { value: "" }, "Choose type…", -1)),
          (n(!0), l(U, null, z(j.value, (L) => (n(), l("option", {
            key: L,
            value: L
          }, d(f(ue)(L)), 9, kl))), 128))
        ], 8, gl)), [
          [Ga, b.value]
        ]) : R("", !0),
        Xe(a("input", {
          "onUpdate:modelValue": g[1] || (g[1] = (L) => i.value = L),
          class: "crm-input",
          disabled: e.disabled,
          placeholder: e.target.kind === "component" ? "Component ID" : "Directory ID",
          "aria-label": e.target.kind === "component" ? "Component ID" : "Directory ID",
          onKeyup: ft(at(m, ["prevent"]), ["enter"])
        }, null, 40, _l), [
          [bt, i.value]
        ]),
        a("button", {
          type: "button",
          class: "crm-button",
          disabled: e.disabled || !i.value.trim() || !y.value,
          onClick: m
        }, [
          x(f(T), { icon: "tabler:plus" }),
          g[3] || (g[3] = H("Add", -1))
        ], 8, $l)
      ])) : R("", !0)
    ]));
  }
}), wl = { class: "crm-filterbar" }, Cl = ["aria-expanded", "aria-controls"], jl = {
  key: 0,
  class: "crm-filter-count"
}, Sl = ["id"], xl = {
  key: 0,
  class: "crm-filter-empty"
}, Il = ["value", "onChange"], Rl = ["value"], Ml = ["value", "onChange"], Nl = ["value"], Tl = {
  key: 0,
  class: "crm-filter-novalue"
}, Al = ["value", "onChange"], Vl = ["value", "onChange"], Ll = ["value"], Ol = ["onChange"], El = ["value", "selected"], Dl = ["type", "value", "onInput"], Bl = ["type", "value", "onInput"], Fl = ["type", "value", "onInput"], Pl = ["onClick"], Ul = { class: "crm-filter-actions" }, Wl = { class: "crm-filter-chips" }, Kl = ["onClick"], ql = { class: "crm-filter-chip-field" }, Yl = { class: "crm-filter-chip-op" }, zl = {
  key: 0,
  class: "crm-filter-chip-value"
}, Gl = /* @__PURE__ */ ie({
  __name: "CrmFilterBar",
  props: {
    crmId: {},
    fields: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: o }) {
    const t = e, r = o, s = E(!1), i = Ct(), b = h(() => Xa(t.fields)), j = h(() => t.modelValue.filter(Za)), N = h(() => j.value.length);
    function y(I) {
      return Yt(t.fields, I.attr);
    }
    function w(I) {
      return en(y(I)?.data_type || "text");
    }
    function p(I) {
      return y(I)?.config?.choices || [];
    }
    function m(I) {
      return Array.isArray(I) ? I.map(String) : [];
    }
    function C(I) {
      return tn(I, y(I));
    }
    function $(I) {
      const V = y(I)?.data_type || "text", S = qt[I.op].arity;
      return S === "none" ? "none" : V === "boolean" ? "bool" : V === "select" || V === "multi_select" ? S === "list" ? "choices-multi" : "choices-single" : V === "relation" ? "relation" : V === "number" || V === "currency" ? S === "two" ? "number-range" : "number" : V === "date" ? S === "two" ? "date-range" : "date" : "text";
    }
    function g(I) {
      r("update:modelValue", I);
    }
    function L(I, V) {
      g(t.modelValue.map((S) => S.id === I ? { ...S, ...V } : S));
    }
    function W(I, V) {
      const S = Yt(t.fields, V);
      if (!S) return;
      const B = zt(S);
      g(t.modelValue.map((Y) => Y.id === I ? { ...B, id: I } : Y));
    }
    function F(I, V) {
      const S = t.modelValue.find((B) => B.id === I);
      S && L(I, an(S, V, y(S)));
    }
    function q(I, V) {
      L(I, { value: V });
    }
    function A(I, V) {
      L(I, { value2: V });
    }
    function M(I, V) {
      const S = V.target;
      L(I, { value: [...S.selectedOptions].map((B) => B.value) });
    }
    function k() {
      const I = b.value[0];
      I && (g([...t.modelValue, zt(I)]), s.value = !0);
    }
    function O(I) {
      g(t.modelValue.filter((V) => V.id !== I));
    }
    function J() {
      g([]);
    }
    function Q(I, V) {
      I.currentTarget.contains(I.relatedTarget) || V();
    }
    return (I, V) => (n(), l("div", wl, [
      a("div", {
        class: "crm-filter-add",
        onFocusout: V[1] || (V[1] = (S) => Q(S, () => s.value = !1))
      }, [
        a("button", {
          class: te(["crm-button", { active: s.value || N.value > 0 }]),
          "aria-expanded": s.value,
          "aria-controls": f(i),
          onClick: V[0] || (V[0] = (S) => s.value = !s.value)
        }, [
          x(f(T), { icon: "tabler:filter" }),
          V[2] || (V[2] = H("Filter", -1)),
          N.value ? (n(), l("b", jl, d(N.value), 1)) : R("", !0)
        ], 10, Cl),
        s.value ? (n(), l("div", {
          key: 0,
          id: f(i),
          class: "crm-filter-menu",
          role: "group",
          "aria-label": "Filter conditions"
        }, [
          e.modelValue.length ? R("", !0) : (n(), l("div", xl, "No conditions yet.")),
          (n(!0), l(U, null, z(e.modelValue, (S) => (n(), l("div", {
            key: S.id,
            class: "crm-filter-row"
          }, [
            a("select", {
              class: "crm-input",
              value: S.attr,
              "aria-label": "Filter field",
              onChange: (B) => W(S.id, B.target.value)
            }, [
              (n(!0), l(U, null, z(b.value, (B) => (n(), l("option", {
                key: B.attr,
                value: B.attr
              }, d(B.label || f(ue)(B.attr)), 9, Rl))), 128))
            ], 40, Il),
            a("select", {
              class: "crm-input",
              value: S.op,
              "aria-label": "Filter operator",
              onChange: (B) => F(S.id, B.target.value)
            }, [
              (n(!0), l(U, null, z(w(S), (B) => (n(), l("option", {
                key: B,
                value: B
              }, d(f(qt)[B].label), 9, Nl))), 128))
            ], 40, Ml),
            $(S) === "none" ? (n(), l("span", Tl)) : $(S) === "bool" ? (n(), l("select", {
              key: 1,
              class: "crm-input",
              value: String(S.value === !0),
              "aria-label": "Filter value",
              onChange: (B) => q(S.id, B.target.value === "true")
            }, [...V[3] || (V[3] = [
              a("option", { value: "true" }, "Yes", -1),
              a("option", { value: "false" }, "No", -1)
            ])], 40, Al)) : $(S) === "choices-single" ? (n(), l("select", {
              key: 2,
              class: "crm-input",
              value: String(S.value ?? ""),
              "aria-label": "Filter value",
              onChange: (B) => q(S.id, B.target.value)
            }, [
              V[4] || (V[4] = a("option", {
                value: "",
                disabled: ""
              }, "Select…", -1)),
              (n(!0), l(U, null, z(p(S), (B) => (n(), l("option", {
                key: B,
                value: B
              }, d(B), 9, Ll))), 128))
            ], 40, Vl)) : $(S) === "choices-multi" ? (n(), l("select", {
              key: 3,
              class: "crm-input crm-multi",
              multiple: "",
              "aria-label": "Filter values",
              onChange: (B) => M(S.id, B)
            }, [
              (n(!0), l(U, null, z(p(S), (B) => (n(), l("option", {
                key: B,
                value: B,
                selected: m(S.value).includes(B)
              }, d(B), 9, El))), 128))
            ], 40, Ol)) : $(S) === "relation" && f(Be)(y(S)) ? (n(), ne(ma, {
              key: 4,
              class: "crm-filter-relation",
              "crm-id": e.crmId,
              target: f(Be)(y(S)),
              cardinality: "one",
              "model-value": S.value,
              attributes: e.fields,
              "onUpdate:modelValue": (B) => q(S.id, B ?? "")
            }, null, 8, ["crm-id", "target", "model-value", "attributes", "onUpdate:modelValue"])) : $(S) === "number-range" || $(S) === "date-range" ? (n(), l(U, { key: 5 }, [
              a("input", {
                class: "crm-input",
                type: $(S) === "date-range" ? "date" : "number",
                value: S.value ?? "",
                "aria-label": "Filter range start",
                onInput: (B) => q(S.id, B.target.value)
              }, null, 40, Dl),
              V[5] || (V[5] = a("span", { class: "crm-filter-dash" }, "–", -1)),
              a("input", {
                class: "crm-input",
                type: $(S) === "date-range" ? "date" : "number",
                value: S.value2 ?? "",
                "aria-label": "Filter range end",
                onInput: (B) => A(S.id, B.target.value)
              }, null, 40, Bl)
            ], 64)) : (n(), l("input", {
              key: 6,
              class: "crm-input",
              type: $(S) === "number" ? "number" : $(S) === "date" ? "date" : "text",
              value: S.value ?? "",
              placeholder: "Value",
              "aria-label": "Filter value",
              onInput: (B) => q(S.id, B.target.value)
            }, null, 40, Fl)),
            a("button", {
              class: "crm-icon-button danger",
              title: "Remove condition",
              "aria-label": "Remove condition",
              onClick: (B) => O(S.id)
            }, [
              x(f(T), { icon: "tabler:x" })
            ], 8, Pl)
          ]))), 128)),
          a("div", Ul, [
            a("button", {
              class: "crm-button",
              onClick: k
            }, [
              x(f(T), { icon: "tabler:plus" }),
              V[6] || (V[6] = H("Add condition", -1))
            ]),
            e.modelValue.length ? (n(), l("button", {
              key: 0,
              class: "crm-button danger-text",
              onClick: J
            }, "Clear all")) : R("", !0)
          ])
        ], 8, Sl)) : R("", !0)
      ], 32),
      a("div", Wl, [
        (n(!0), l(U, null, z(j.value, (S) => (n(), l("button", {
          key: S.id,
          class: "crm-filter-chip",
          onClick: (B) => O(S.id)
        }, [
          a("span", ql, d(C(S).field), 1),
          a("span", Yl, d(C(S).op), 1),
          C(S).value ? (n(), l("span", zl, d(C(S).value), 1)) : R("", !0),
          x(f(T), { icon: "tabler:x" })
        ], 8, Kl))), 128))
      ])
    ]));
  }
}), Hl = {
  key: 0,
  class: "crm-rels"
}, Ql = ["href"], Jl = ["onClick"], Xl = {
  key: 2,
  class: "crm-rel plain"
}, Zl = {
  key: 1,
  class: "crm-muted"
}, es = {
  key: 1,
  class: "crm-muted",
  "aria-hidden": "true"
}, ts = {
  key: 2,
  class: "crm-struct"
}, as = { class: "crm-struct-grid" }, ns = {
  key: 0,
  class: "crm-flag"
}, ls = {
  key: 1,
  class: "crm-flag-blank",
  "aria-hidden": "true"
}, ss = {
  key: 4,
  class: "crm-chips"
}, rs = ["href"], os = ["href"], Pe = /* @__PURE__ */ ie({
  __name: "ValueDisplay",
  props: {
    value: { type: [String, Number, Boolean, null, Array, Object], default: void 0 },
    attribute: { default: void 0 },
    compact: { type: Boolean },
    names: { default: void 0 }
  },
  emits: ["navigate"],
  setup(e, { emit: o }) {
    const t = e, r = o, s = h(() => t.attribute?.data_type === "relation"), i = h(() => s.value ? xt(t.value, t.names, Be(t.attribute)) : []), b = h(() => t.attribute?.data_type === "boolean"), j = h(() => It(t.value, t.attribute)), N = h(() => Array.isArray(t.value) && t.value.every((C) => C === null || typeof C != "object")), y = h(() => ra(t.value, t.attribute)), w = h(() => y.value ? oa(t.value) : []), p = h(() => {
      const C = `${w.value.length} field${w.value.length === 1 ? "" : "s"}`, $ = t.attribute?.label?.trim();
      return $ ? `${$} — ${C}` : C;
    }), m = h(() => (!s.value && N.value ? t.value : t.attribute?.data_type === "select" && t.value ? [t.value] : []).map(($) => ({ key: String($), label: nn($) })));
    return (C, $) => s.value ? (n(), l("span", Hl, [
      i.value.length ? (n(!0), l(U, { key: 0 }, z(i.value, (g) => (n(), l(U, {
        key: `${g.kind}:${g.type}:${g.id}`
      }, [
        g.href ? (n(), l("a", {
          key: 0,
          class: "crm-rel",
          href: g.href,
          target: "_blank",
          rel: "noopener"
        }, d(g.label), 9, Ql)) : g.route ? (n(), l("button", {
          key: 1,
          type: "button",
          class: "crm-rel",
          onClick: at((L) => r("navigate", g.route), ["stop"])
        }, d(g.label), 9, Jl)) : (n(), l("span", Xl, d(g.label), 1))
      ], 64))), 128)) : (n(), l("span", Zl, "—"))
    ])) : y.value && e.compact ? (n(), l("span", es, "—")) : y.value ? (n(), l("details", ts, [
      a("summary", null, d(p.value), 1),
      a("dl", as, [
        (n(!0), l(U, null, z(w.value, (g) => (n(), l("div", {
          key: g.label
        }, [
          a("dt", null, d(g.label), 1),
          a("dd", null, d(g.text), 1)
        ]))), 128))
      ])
    ])) : b.value && e.compact ? (n(), l(U, { key: 3 }, [
      e.value === !0 ? (n(), l("span", ns, d(e.attribute?.label || "Yes"), 1)) : (n(), l("span", ls))
    ], 64)) : m.value.length ? (n(), l("span", ss, [
      (n(!0), l(U, null, z(m.value, (g) => (n(), l("span", {
        key: g.key,
        class: "crm-chip"
      }, d(g.label), 1))), 128))
    ])) : e.attribute?.data_type === "email" && e.value ? (n(), l("a", {
      key: 5,
      class: "crm-link",
      href: `mailto:${e.value}`
    }, d(j.value), 9, rs)) : e.attribute?.data_type === "url" && e.value ? (n(), l("a", {
      key: 6,
      class: "crm-link",
      href: String(e.value),
      target: "_blank",
      rel: "noopener"
    }, d(j.value), 9, os)) : b.value && typeof e.value == "boolean" ? (n(), l("span", {
      key: 7,
      class: te(["crm-boolean", { on: e.value === !0 }])
    }, [
      $[0] || ($[0] = a("span", null, null, -1)),
      H(d(j.value), 1)
    ], 2)) : (n(), l("span", {
      key: 8,
      class: te({ "crm-muted": j.value === "—", "crm-value-compact": e.compact })
    }, d(j.value), 3));
  }
}), is = { class: "crm-field" }, cs = { class: "crm-field-label" }, us = {
  key: 0,
  "aria-label": "required"
}, ds = {
  key: 0,
  class: "crm-field-help"
}, vs = ["value", "disabled"], ms = ["value"], fs = ["value", "disabled"], bs = ["value"], ys = {
  key: 3,
  class: "crm-switch"
}, ps = ["checked", "disabled"], hs = {
  key: 5,
  class: "crm-inline-error",
  role: "alert"
}, gs = ["type", "value", "required", "min", "max", "minlength", "maxlength", "pattern", "disabled"], ks = /* @__PURE__ */ ie({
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
    const t = e, r = o, s = h(() => t.attribute.config || {});
    function i(w) {
      const p = w.target;
      t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? r("update:modelValue", p.value === "" ? void 0 : Number(p.value)) : t.attribute.data_type === "datetime" ? r("update:modelValue", p.value === "" ? void 0 : `${p.value}:00`) : r("update:modelValue", p.value);
    }
    function b(w) {
      const p = w.target;
      r("update:modelValue", [...p.selectedOptions].map((m) => m.value));
    }
    const j = h(() => Be(t.attribute)), N = h(() => t.attribute.data_type === "email" ? "email" : t.attribute.data_type === "url" ? "url" : t.attribute.data_type === "date" ? "date" : t.attribute.data_type === "time" ? "time" : t.attribute.data_type === "datetime" ? "datetime-local" : t.attribute.data_type === "number" || t.attribute.data_type === "currency" ? "number" : "text"), y = h(() => t.attribute.data_type === "datetime" && typeof t.modelValue == "string" ? t.modelValue.slice(0, 16) : t.modelValue ?? "");
    return (w, p) => (n(), l("label", is, [
      a("span", cs, [
        H(d(e.attribute.label || e.attribute.attr), 1),
        s.value.required ? (n(), l("b", us, "*")) : R("", !0)
      ]),
      s.value.help || s.value.description ? (n(), l("span", ds, d(s.value.help || s.value.description), 1)) : R("", !0),
      e.attribute.data_type === "select" ? (n(), l("select", {
        key: 1,
        class: "crm-input",
        value: e.modelValue ?? "",
        disabled: e.disabled,
        onChange: i
      }, [
        p[2] || (p[2] = a("option", { value: "" }, "Select…", -1)),
        (n(!0), l(U, null, z(s.value.choices || [], (m) => (n(), l("option", {
          key: m,
          value: m
        }, d(m), 9, ms))), 128))
      ], 40, vs)) : e.attribute.data_type === "multi_select" ? (n(), l("select", {
        key: 2,
        class: "crm-input crm-multi",
        multiple: "",
        value: Array.isArray(e.modelValue) ? e.modelValue : [],
        disabled: e.disabled,
        onChange: b
      }, [
        (n(!0), l(U, null, z(s.value.choices || [], (m) => (n(), l("option", {
          key: m,
          value: m
        }, d(m), 9, bs))), 128))
      ], 40, fs)) : e.attribute.data_type === "boolean" ? (n(), l("label", ys, [
        a("input", {
          type: "checkbox",
          checked: e.modelValue === !0,
          disabled: e.disabled,
          onChange: p[0] || (p[0] = (m) => r("update:modelValue", m.target.checked))
        }, null, 40, ps),
        p[3] || (p[3] = a("span", null, null, -1)),
        a("em", null, d(e.modelValue === !0 ? "Yes" : "No"), 1)
      ])) : e.attribute.data_type === "relation" && j.value ? (n(), ne(ma, {
        key: 4,
        "crm-id": e.crmId,
        target: j.value,
        cardinality: s.value.cardinality === "many" ? "many" : "one",
        "model-value": e.modelValue,
        attributes: e.attributes,
        disabled: e.disabled,
        "onUpdate:modelValue": p[1] || (p[1] = (m) => r("update:modelValue", m))
      }, null, 8, ["crm-id", "target", "cardinality", "model-value", "attributes", "disabled"])) : e.attribute.data_type === "relation" ? (n(), l("span", hs, "This relation has no typed target.")) : (n(), l("input", {
        key: 6,
        class: "crm-input",
        type: N.value,
        value: y.value,
        placeholder: "",
        required: s.value.required,
        min: s.value.min,
        max: s.value.max,
        minlength: s.value.min_length,
        maxlength: s.value.max_length,
        pattern: s.value.pattern,
        disabled: e.disabled,
        onInput: i
      }, null, 40, gs))
    ]));
  }
}), _s = { class: "crm-dialog-head" }, $s = {
  key: 0,
  class: "crm-inline-error",
  role: "alert"
}, ws = { class: "crm-dialog-foot" }, Cs = ["disabled"], js = ["disabled"], fa = /* @__PURE__ */ ie({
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
    const t = e, r = o, s = Ha({ ...t.record?.values || {} }), i = E(""), b = () => r("close"), j = { content: { class: "crm-dialog-content" } }, N = h(() => t.attributes.filter((p) => Re(p).form !== !1));
    function y(p, m) {
      m === void 0 || m === "" ? delete s[p] : s[p] = m;
    }
    function w() {
      const p = N.value.find((m) => m.config?.required && (s[m.attr] === void 0 || s[m.attr] === ""));
      if (p) {
        i.value = `${p.label || p.attr} is required.`;
        return;
      }
      i.value = "", r("save", { ...s });
    }
    return (p, m) => (n(), ne(f(In), {
      visible: !0,
      modal: "",
      "dismissable-mask": !0,
      "show-header": !1,
      class: "crm-dialog crm-dialog-wide",
      pt: j,
      "aria-label": e.title,
      "onUpdate:visible": m[0] || (m[0] = (C) => {
        C || b();
      })
    }, {
      default: wt(() => [
        a("header", _s, [
          a("div", null, [
            a("h2", null, d(e.title), 1),
            m[1] || (m[1] = a("p", null, "Fields follow this object’s CRM schema.", -1))
          ]),
          a("button", {
            type: "button",
            class: "crm-icon-button",
            "aria-label": "Close",
            onClick: b
          }, [
            x(f(T), { icon: "tabler:x" })
          ])
        ]),
        a("form", {
          class: "crm-dialog-body crm-form-grid crm-record-form",
          onSubmit: at(w, ["prevent"])
        }, [
          (n(!0), l(U, null, z(N.value, (C) => (n(), ne(ks, {
            key: C.attr,
            class: te(`crm-field-span-${f(ln)(C)}`),
            "crm-id": e.crmId,
            attribute: C,
            attributes: e.schema,
            "model-value": s[C.attr],
            "onUpdate:modelValue": ($) => y(C.attr, $)
          }, null, 8, ["class", "crm-id", "attribute", "attributes", "model-value", "onUpdate:modelValue"]))), 128))
        ], 32),
        i.value ? (n(), l("div", $s, d(i.value), 1)) : R("", !0),
        a("footer", ws, [
          a("button", {
            type: "button",
            class: "crm-button",
            disabled: e.saving,
            onClick: b
          }, "Cancel", 8, Cs),
          a("button", {
            type: "button",
            class: "crm-button primary",
            disabled: e.saving,
            onClick: w
          }, [
            x(f(T), {
              icon: e.saving ? "tabler:loader-2" : "tabler:check",
              class: te({ spin: e.saving })
            }, null, 8, ["icon", "class"]),
            H(d(e.saving ? "Saving…" : "Save"), 1)
          ], 8, js)
        ])
      ]),
      _: 1
    }, 8, ["aria-label"]));
  }
}), Ss = { class: "crm-page" }, xs = { class: "crm-page-head" }, Is = { class: "crm-page-title" }, Rs = { class: "crm-page-tools" }, Ms = {
  key: 0,
  class: "crm-search crm-command"
}, Ns = ["placeholder"], Ts = {
  key: 0,
  class: "crm-command-scoped",
  title: "Typed scope tokens are applied as filters"
}, As = ["aria-expanded", "aria-controls"], Vs = ["id"], Ls = ["checked", "disabled", "onChange"], Os = {
  class: "crm-segment",
  "aria-label": "View layout"
}, Es = ["aria-pressed"], Ds = ["aria-pressed"], Bs = ["aria-pressed"], Fs = { class: "crm-page-primary" }, Ps = ["title"], Us = {
  key: 0,
  class: "crm-viewsbar",
  role: "tablist",
  "aria-label": "Saved views"
}, Ws = ["aria-selected"], Ks = ["aria-selected", "onClick"], qs = { class: "crm-vtab-save" }, Ys = ["disabled"], zs = {
  key: 1,
  class: "crm-state"
}, Gs = {
  key: 2,
  class: "crm-state error",
  role: "alert"
}, Hs = { class: "crm-table-wrap" }, Qs = { class: "crm-table" }, Js = ["aria-sort"], Xs = ["onClick"], Zs = ["onClick"], er = { class: "crm-avatar" }, tr = { class: "crm-name-text" }, ar = {
  key: 0,
  class: "crm-match",
  "data-test": "match-note"
}, nr = {
  key: 1,
  class: "crm-cell crm-when"
}, lr = ["datetime", "title"], sr = ["datetime", "title"], rr = {
  key: 2,
  class: "crm-muted"
}, or = ["title"], ir = {
  key: 2,
  class: "crm-cell"
}, cr = ["aria-label", "onClick"], ur = {
  key: 0,
  class: "crm-empty"
}, dr = { class: "crm-empty-icon" }, vr = {
  key: 0,
  class: "crm-gridfoot"
}, mr = { class: "crm-mono" }, fr = ["disabled"], br = {
  key: 1,
  class: "crm-foot-meta",
  "data-test": "stale-note"
}, yr = {
  class: "crm-foot-meta",
  "data-test": "sort-label"
}, pr = {
  key: 4,
  class: "crm-board"
}, hr = ["onDrop"], gr = { class: "crm-board-cards" }, kr = ["draggable", "onDragstart", "onClick"], _r = { class: "crm-avatar" }, $r = { key: 0 }, wr = { key: 0 }, Cr = ["onClick"], jr = {
  key: 5,
  class: "crm-feed"
}, Sr = { class: "crm-activity-icon" }, xr = ["onClick"], Ir = ["datetime"], Rr = {
  key: 0,
  class: "crm-empty"
}, Mr = { class: "crm-empty-icon" }, Ie = 50, vt = 30, Nr = /* @__PURE__ */ ie({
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
    const t = ["updated_at", "created_at", "record_id", _e], r = {
      updated_at: "Updated",
      created_at: "Created",
      record_id: "Record ID"
    }, s = e, i = o, b = E([]), j = E({}), N = E([]), y = E({}), w = E("table"), p = E(""), m = E(""), C = E([]), $ = E(!0), g = E(!1), L = E(""), W = E(!1), F = E(!1), q = E(!1), A = Ct(), M = E(!1), k = E(""), O = E(""), J = E([]), Q = E({ attr: "", dir: "asc" }), I = E([]), V = E(0), S = E(0), B = E(0);
    let Y = {};
    const _ = h(() => Ne(s.attributes, s.object.type)), K = h(() => nt(_.value)), be = h(() => sn(_.value)), Se = h(() => [...s.views.filter((c) => c.object_type === s.object.type), ...J.value]), se = h(() => [...rn(I.value, _.value), ...C.value]), X = h(() => on(s.pipelines, s.object)), xe = h(() => Object.fromEntries(_.value.map((c) => [c.attr, c]))), Ae = h(() => /* @__PURE__ */ new Set([..._.value.map((c) => c.attr), ...gt.map((c) => c.key)])), lt = h(() => new Set(_.value.map((c) => c.attr))), G = h(() => s.views.find((c) => c.object_type === s.object.type && (c.layout === "table" || !c.layout) && Array.isArray(c.spec?.columns) && (c.spec?.columns?.length || 0) > 0)), D = h(() => {
      const c = G.value?.spec?.columns?.filter((u) => Ae.value.has(u));
      return c && c.length ? c : ul(_.value, X.value);
    }), ee = E(null), de = h(() => {
      const c = ee.value ? ee.value.filter((u) => Ae.value.has(u)) : [];
      return c.length ? c : D.value;
    }), st = h(() => [..._.value.map((c) => ({ key: c.attr, label: c.label || c.attr })), ...gt]), rt = h(() => kt("stage", _.value, X.value)), ot = h(() => kt("created", _.value, X.value)), it = h(() => fl(de.value)), pe = E(null), Ve = h(() => m.value.trim() !== ""), ve = h(() => Ve.value ? pe.value : Q.value.attr ? Q.value : null), Ca = h(() => ve.value ? `${Ma(ve.value.attr)} ${ve.value.dir}` : Ve.value ? "best match" : "last updated"), Tt = h(() => new Set(b.value.filter((c) => ml(c, X.value, rt.value, ot.value)).map((c) => c.record_id))), At = h(() => `No activity for ${va(X.value)} days or more while the stage is open`), ja = h(() => de.value.includes(_e) ? _e : ke), We = h(() => Object.fromEntries(b.value.map((c) => [c.record_id, c]))), Ke = h(() => se.value.length > 0 || m.value.trim() !== ""), qe = h(() => b.value.length), Vt = h(() => qe.value < V.value), Sa = h(() => Object.values(y.value).reduce((c, u) => c + u.total, 0)), Lt = h(() => {
      const c = (u) => u === 1 ? ge(s.object).toLowerCase() : s.object.label.toLowerCase();
      return w.value === "board" ? `${Sa.value} in ${X.value?.label || "pipeline"}` : Ke.value ? `${V.value} of ${S.value} ${c(V.value)}` : `${S.value} ${c(S.value)}`;
    }), xa = h(() => `${qe.value ? 1 : 0}–${qe.value} of ${V.value}`), Ot = h(() => Se.value.length > 0 || M.value);
    function Et() {
      const u = (Y[s.crmId] || {})[s.object.type];
      return u && typeof u == "object" ? u : {};
    }
    async function ct(c) {
      const u = { ...Y[s.crmId] || {} };
      u[s.object.type] = { ...Et(), ...c }, Y = { ...Y, [s.crmId]: u }, await bn(Y);
    }
    async function Dt(c) {
      try {
        await ct(c);
      } catch (u) {
        le.toast({ severity: "error", summary: "Could not save view preferences", detail: oe(u, "Profile write failed.") });
      }
    }
    function Ia(c) {
      if (c === K.value?.attr) return;
      const u = ee.value ? [...ee.value] : [...de.value], v = u.indexOf(c);
      v >= 0 ? u.splice(v, 1) : u.push(c), ee.value = u, Dt({ columns: u });
    }
    function Ra(c) {
      c.currentTarget.contains(c.relatedTarget) || (q.value = !1);
    }
    function Le(c) {
      return c === _e ? c : c === ke ? ot.value?.attr || "created_at" : xe.value[c]?.data_type === "relation" ? "" : c;
    }
    function Ma(c) {
      return c === Le(ke) ? "created" : (r[c] || Ge(c, _.value)).toLowerCase();
    }
    function ut(c) {
      return ca(c, ot.value);
    }
    function dt(c) {
      const u = c.matched_in?.[0];
      if (!u || !Ve.value) return null;
      const v = c.values[u], P = Array.isArray(v) ? cn(v, m.value, xe.value[u]).join(", ") : un(v, m.value);
      return { field: Ge(u, _.value), text: P };
    }
    function Bt(c) {
      if (!c) return "";
      for (const u of be.value) {
        const v = c.values[u.attr];
        if (!(v == null || v === "")) {
          if (u.data_type === "relation") {
            const P = xt(v, j.value, u.config?.target);
            if (P.length) return P.map((Z) => Z.label).join(", ");
          }
          return It(v, u);
        }
      }
      return "";
    }
    function $e(c, u = "") {
      return c ? De(c, _.value) : u;
    }
    async function Ye(c, u) {
      tt(c, s.object.type, u, s.attributes);
      const v = _.value.filter((Z) => Z.data_type === "relation"), P = /* @__PURE__ */ new Set();
      for (const Z of c) for (const fe of v) for (const ce of fn(Z.values[fe.attr])) u[ce] || P.add(ce);
      P.size && tt(await Me(s.crmId, [...P]), "", u, s.attributes);
    }
    async function re(c = {}) {
      const u = c.background ? Math.max(Ie, b.value.length) : Ie;
      c.background || ($.value = !0, L.value = "", B.value = 0);
      try {
        const [v, P, Z] = await Promise.all([
          Gt(s.crmId, s.object.type, { filters: se.value, sort: ve.value ?? void 0, search: m.value, limit: u, offset: 0, lastActivity: it.value }),
          la(s.crmId, s.object.type),
          yt(s.crmId, void 0, 100)
        ]);
        b.value = v.rows, V.value = v.total, S.value = P, N.value = Z, B.value = Math.max(0, v.rows.length - Ie), L.value = "";
        const fe = {};
        await Ye(v.rows, fe), j.value = fe, w.value === "board" && await Ft();
      } catch (v) {
        c.background || (L.value = oe(v, `${s.object.label} could not load.`));
      } finally {
        c.background || ($.value = !1);
      }
    }
    async function Na() {
      if (!(g.value || !Vt.value)) {
        g.value = !0;
        try {
          B.value += Ie;
          const c = await Gt(s.crmId, s.object.type, { filters: se.value, sort: ve.value ?? void 0, search: m.value, limit: Ie, offset: B.value, lastActivity: it.value });
          b.value = [...b.value, ...c.rows], V.value = c.total;
          const u = { ...j.value };
          await Ye(c.rows, u), j.value = u;
        } catch (c) {
          le.toast({ severity: "error", summary: "Could not load more", detail: oe(c, "CRM query failed.") });
        } finally {
          g.value = !1;
        }
      }
    }
    async function Ft() {
      if (!X.value) {
        y.value = {};
        return;
      }
      const c = await Ht(s.crmId, X.value.collection_id, { limit: vt, offset: 0 }), u = Object.values(c).flatMap((ce) => ce.records.map((we) => we.record_id)), v = u.length ? await Me(s.crmId, u) : [], P = Object.fromEntries(v.map((ce) => [ce.record_id, ce])), Z = {};
      for (const ce of Ze(X.value)) {
        const we = c[ce.stage_id] || { records: [], total: 0 };
        Z[ce.stage_id] = { rows: we.records.map((he) => P[he.record_id]).filter(Boolean), total: we.total };
      }
      const fe = { ...j.value };
      await Ye(v, fe), y.value = Z, j.value = fe;
    }
    async function Ta(c) {
      const u = y.value[c.stage_id];
      if (!X.value || !u || u.rows.length >= u.total) return;
      const v = await Ht(s.crmId, X.value.collection_id, { limit: vt, offset: u.rows.length }), P = (v[c.stage_id]?.records || []).map((he) => he.record_id), Z = P.length ? await Me(s.crmId, P) : [], fe = Object.fromEntries(Z.map((he) => [he.record_id, he])), ce = P.map((he) => fe[he]).filter(Boolean), we = { ...j.value };
      await Ye(ce, we), y.value = { ...y.value, [c.stage_id]: { rows: [...u.rows, ...ce], total: v[c.stage_id]?.total || u.total } }, j.value = we;
    }
    function Aa(c) {
      const u = { attr: c, dir: ve.value?.attr === c && ve.value.dir === "asc" ? "desc" : "asc" };
      if (Ve.value) {
        pe.value = u, re();
        return;
      }
      Q.value = u, Dt({ sort: Q.value }), re();
    }
    function Va() {
      pe.value = null, re();
    }
    async function La(c) {
      F.value = !0;
      const u = dn(s.object.type);
      try {
        await et(s.crmId, tl(u, s.object.type, _.value, c)), le.toast({ severity: "success", summary: `${ge(s.object)} created`, detail: De({ record_id: u, values: c }, _.value) }), W.value = !1, await re(), i("navigate", Ce(s.object.type, u));
      } catch (v) {
        le.toast({ severity: "error", summary: "Could not create record", detail: oe(v, "CRM write failed.") });
      } finally {
        F.value = !1;
      }
    }
    async function Oa(c, u) {
      if (!X.value) return;
      const v = Object.entries(y.value).find(([, P]) => P.rows.some((Z) => Z.record_id === c.record_id))?.[0];
      if (v !== u.stage_id)
        try {
          await et(s.crmId, [{ type: je.membershipSet, body: { collection_id: X.value.collection_id, record_id: c.record_id, stage_id: u.stage_id, position: (y.value[u.stage_id]?.total || 0) + 1, ...v ? { from_stage_id: v } : {} } }]), le.toast({ severity: "success", summary: "Stage updated", detail: $e(c) }), await re();
        } catch (P) {
          le.toast({ severity: "error", summary: "Could not move record", detail: oe(P, "CRM write failed.") });
        }
    }
    function Ea(c) {
      return String(c.payload?.title || c.activity_type || "Activity");
    }
    function Da(c) {
      O.value = c.view_id, p.value = "", C.value = [], m.value = "", pe.value = null, I.value = c.layout === "board" ? [] : vn(c.spec?.filters, _.value);
      const u = Array.isArray(c.spec?.columns) ? c.spec.columns.filter((v) => Ae.value.has(v)) : [];
      u.length && (ee.value = u.slice(), ct({ columns: u })), c.spec?.sort?.attr && (Q.value = { attr: c.spec.sort.attr, dir: c.spec.sort.dir === "desc" ? "desc" : "asc" }), c.layout === "board" && X.value ? w.value = "board" : c.layout === "timeline" ? w.value = "timeline" : w.value = "table", re();
    }
    function Ba() {
      O.value = "", I.value = [], p.value = "", C.value = [], m.value = "", pe.value = null, re();
    }
    function Pt() {
      const c = k.value.trim();
      c && (Fa(c), k.value = "", M.value = !1);
    }
    async function Fa(c) {
      const u = `private:${s.object.type}:${ye(c) || "view"}`, v = w.value === "board" ? { columns: de.value, sort: Q.value } : { filters: se.value, columns: de.value, sort: Q.value }, P = { view_id: u, object_type: s.object.type, name: c, layout: w.value, spec: v };
      w.value === "board" && X.value && (P.collection_id = X.value.collection_id);
      try {
        const Z = [...J.value.filter((fe) => fe.view_id !== u), P];
        J.value = Z, await ct({ views: Z }), le.toast({ severity: "success", summary: "View saved", detail: c });
      } catch (Z) {
        le.toast({ severity: "error", summary: "Could not save view", detail: oe(Z, "CRM write failed.") });
      }
    }
    async function Ut() {
      try {
        Y = await mn();
      } catch (v) {
        Y = {}, le.toast({ severity: "error", summary: "Could not load view preferences", detail: oe(v, "Profile read failed.") });
      }
      const c = Et();
      J.value = Array.isArray(c.views) ? c.views.filter((v) => v && v.object_type === s.object.type && v.view_id.startsWith(`private:${s.object.type}:`)) : [], Array.isArray(c.columns) && c.columns.length && (ee.value = c.columns.slice());
      const u = G.value?.spec?.sort;
      c.sort?.attr ? Q.value = { attr: c.sort.attr, dir: c.sort.dir === "desc" ? "desc" : "asc" } : u?.attr && (lt.value.has(u.attr) || t.includes(u.attr)) ? Q.value = { attr: u.attr, dir: u.dir === "desc" ? "desc" : "asc" } : Q.value = { attr: K.value?.attr || "", dir: "asc" };
    }
    function Pa() {
      const { filters: c, text: u } = yn(p.value, _.value);
      C.value = c, u.trim() || (pe.value = null), m.value = u;
    }
    function Ua() {
      Pa(), re();
    }
    me(() => w.value, (c) => {
      c === "board" && Ft();
    }), me(() => s.object.type, async () => {
      w.value = "table", p.value = "", m.value = "", pe.value = null, C.value = [], q.value = !1, I.value = [], ee.value = null, O.value = "", await Ut(), await re();
    }), me(() => JSON.stringify(se.value), () => re()), me(it, (c) => {
      c && !$.value && re({ background: !0 });
    }), me(() => s.revision, () => {
      re({ background: !0 });
    });
    let Oe;
    return me(p, () => {
      Oe && clearTimeout(Oe), Oe = setTimeout(Ua, 250);
    }), aa(() => {
      Oe && clearTimeout(Oe);
    }), Ue(async () => {
      await Ut(), await re();
    }), (c, u) => (n(), l("section", Ss, [
      a("header", xs, [
        a("div", Is, [
          u[17] || (u[17] = a("span", { class: "crm-eyebrow" }, "Records", -1)),
          a("h1", null, d(e.object.label), 1)
        ]),
        a("div", Rs, [
          w.value !== "board" ? (n(), l("label", Ms, [
            x(f(T), { icon: "tabler:search" }),
            Xe(a("input", {
              "onUpdate:modelValue": u[0] || (u[0] = (v) => p.value = v),
              type: "search",
              placeholder: `Search ${e.object.label.toLowerCase()} · attr:value…`,
              "aria-label": "Search and scope"
            }, null, 8, Ns), [
              [bt, p.value]
            ]),
            C.value.length ? (n(), l("kbd", Ts, d(C.value.length) + " scoped", 1)) : R("", !0)
          ])) : R("", !0),
          w.value !== "board" ? (n(), ne(Gl, {
            key: 1,
            modelValue: I.value,
            "onUpdate:modelValue": u[1] || (u[1] = (v) => I.value = v),
            "crm-id": e.crmId,
            fields: _.value
          }, null, 8, ["modelValue", "crm-id", "fields"])) : R("", !0),
          Ot.value ? R("", !0) : (n(), l("button", {
            key: 2,
            type: "button",
            class: "crm-icon-button",
            title: "Save view",
            "aria-label": "Save view",
            onClick: u[2] || (u[2] = (v) => M.value = !0)
          }, [
            x(f(T), { icon: "tabler:bookmark-plus" })
          ])),
          w.value === "table" ? (n(), l("div", {
            key: 3,
            class: "crm-colpicker",
            onFocusout: Ra
          }, [
            a("button", {
              class: te(["crm-icon-button", { active: q.value }]),
              title: "Columns",
              "aria-label": "Columns",
              "aria-expanded": q.value,
              "aria-controls": f(A),
              onClick: u[3] || (u[3] = (v) => q.value = !q.value)
            }, [
              x(f(T), { icon: "tabler:columns-3" })
            ], 10, As),
            q.value ? (n(), l("div", {
              key: 0,
              id: f(A),
              class: "crm-colmenu",
              role: "group",
              "aria-label": "Visible columns"
            }, [
              u[18] || (u[18] = a("span", { class: "crm-colmenu-label" }, "Columns", -1)),
              (n(!0), l(U, null, z(st.value, (v) => (n(), l("label", {
                key: v.key,
                class: "crm-colopt"
              }, [
                a("input", {
                  type: "checkbox",
                  checked: de.value.includes(v.key),
                  disabled: v.key === K.value?.attr,
                  onChange: (P) => Ia(v.key)
                }, null, 40, Ls),
                a("span", null, d(v.label), 1)
              ]))), 128))
            ], 8, Vs)) : R("", !0)
          ], 32)) : R("", !0),
          a("div", Os, [
            a("button", {
              class: te({ active: w.value === "table" }),
              "aria-label": "Table view",
              "aria-pressed": w.value === "table",
              onClick: u[4] || (u[4] = (v) => w.value = "table")
            }, [
              x(f(T), { icon: "tabler:table" })
            ], 10, Es),
            X.value ? (n(), l("button", {
              key: 0,
              class: te({ active: w.value === "board" }),
              "aria-label": "Board view",
              "aria-pressed": w.value === "board",
              onClick: u[5] || (u[5] = (v) => w.value = "board")
            }, [
              x(f(T), { icon: "tabler:layout-kanban" })
            ], 10, Ds)) : R("", !0),
            a("button", {
              class: te({ active: w.value === "timeline" }),
              "aria-label": "Timeline view",
              "aria-pressed": w.value === "timeline",
              onClick: u[6] || (u[6] = (v) => w.value = "timeline")
            }, [
              x(f(T), { icon: "tabler:timeline-event" })
            ], 10, Bs)
          ])
        ]),
        a("div", Fs, [
          a("span", {
            class: "crm-count",
            title: Lt.value
          }, d(Lt.value), 9, Ps),
          e.canWrite ? (n(), l("button", {
            key: 0,
            class: "crm-button primary",
            onClick: u[7] || (u[7] = (v) => W.value = !0)
          }, [
            x(f(T), { icon: "tabler:plus" }),
            H("New " + d(f(ge)(e.object)), 1)
          ])) : R("", !0)
        ])
      ]),
      Ot.value ? (n(), l("div", Us, [
        a("button", {
          class: te(["crm-vtab", { active: !O.value }]),
          role: "tab",
          "aria-selected": !O.value,
          onClick: Ba
        }, "All " + d(e.object.label.toLowerCase()), 11, Ws),
        (n(!0), l(U, null, z(Se.value, (v) => (n(), l("button", {
          key: v.view_id,
          class: te(["crm-vtab", { active: O.value === v.view_id }]),
          role: "tab",
          "aria-selected": O.value === v.view_id,
          onClick: (P) => Da(v)
        }, d(v.name), 11, Ks))), 128)),
        a("div", qs, [
          M.value ? (n(), l(U, { key: 1 }, [
            Xe(a("input", {
              "onUpdate:modelValue": u[9] || (u[9] = (v) => k.value = v),
              class: "crm-input",
              placeholder: "Name this view",
              "aria-label": "View name",
              onKeyup: [
                ft(Pt, ["enter"]),
                u[10] || (u[10] = ft((v) => M.value = !1, ["esc"]))
              ]
            }, null, 544), [
              [bt, k.value]
            ]),
            a("button", {
              class: "crm-button primary small",
              disabled: !k.value.trim(),
              onClick: Pt
            }, [
              x(f(T), { icon: "tabler:device-floppy" }),
              u[20] || (u[20] = H("Save", -1))
            ], 8, Ys),
            a("button", {
              class: "crm-button small",
              onClick: u[11] || (u[11] = (v) => M.value = !1)
            }, "Cancel")
          ], 64)) : (n(), l("button", {
            key: 0,
            class: "crm-vtab add",
            onClick: u[8] || (u[8] = (v) => M.value = !0)
          }, [
            x(f(T), { icon: "tabler:plus" }),
            u[19] || (u[19] = H("Save view", -1))
          ]))
        ])
      ])) : R("", !0),
      $.value ? (n(), l("div", zs, [
        x(f(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        H(" Loading " + d(e.object.label.toLowerCase()) + "…", 1)
      ])) : L.value ? (n(), l("div", Gs, [
        x(f(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          a("strong", null, d(e.object.label) + " could not load", 1),
          a("span", null, d(L.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: u[12] || (u[12] = (v) => re())
        }, "Try again")
      ])) : w.value === "table" ? (n(), l(U, { key: 3 }, [
        a("div", Hs, [
          a("table", Qs, [
            a("thead", null, [
              a("tr", null, [
                (n(!0), l(U, null, z(de.value, (v) => (n(), l("th", {
                  key: v,
                  "aria-sort": ve.value && Le(v) === ve.value.attr ? ve.value.dir === "asc" ? "ascending" : "descending" : void 0
                }, [
                  Le(v) ? (n(), l("button", {
                    key: 0,
                    onClick: (P) => Aa(Le(v))
                  }, [
                    H(d(f(Ge)(v, _.value)), 1),
                    ve.value?.attr === Le(v) ? (n(), ne(f(T), {
                      key: 0,
                      icon: ve.value.dir === "asc" ? "tabler:chevron-up" : "tabler:chevron-down"
                    }, null, 8, ["icon"])) : R("", !0)
                  ], 8, Xs)) : (n(), l(U, { key: 1 }, [
                    H(d(f(Ge)(v, _.value)), 1)
                  ], 64))
                ], 8, Js))), 128)),
                u[21] || (u[21] = a("th", { "aria-label": "Open" }, null, -1))
              ])
            ]),
            a("tbody", null, [
              (n(!0), l(U, null, z(b.value, (v) => (n(), l("tr", {
                key: v.record_id
              }, [
                (n(!0), l(U, null, z(de.value, (P) => (n(), l("td", { key: P }, [
                  P === K.value?.attr ? (n(), l("button", {
                    key: 0,
                    type: "button",
                    class: "crm-name-cell crm-row-link",
                    onClick: (Z) => i("navigate", f(Ce)(e.object.type, v.record_id))
                  }, [
                    a("span", er, d(f(Fe)($e(v))), 1),
                    a("span", tr, [
                      a("strong", null, d($e(v)), 1),
                      dt(v) ? (n(), l("small", ar, "Found in " + d(dt(v).field) + ": " + d(dt(v).text), 1)) : R("", !0)
                    ])
                  ], 8, Zs)) : P === f(ke) || P === f(_e) ? (n(), l("span", nr, [
                    P === f(ke) ? (n(), l("time", {
                      key: 0,
                      datetime: ut(v),
                      title: f(Je)(ut(v))
                    }, d(f(da)(ut(v)) || "—"), 9, lr)) : v.last_activity_at ? (n(), l("time", {
                      key: 1,
                      datetime: v.last_activity_at,
                      title: f(Je)(v.last_activity_at)
                    }, d(f(dl)(v.last_activity_at)), 9, sr)) : (n(), l("span", rr, "None yet")),
                    P === ja.value && Tt.value.has(v.record_id) ? (n(), l("span", {
                      key: 3,
                      class: "crm-pill tone-medium",
                      title: At.value,
                      "data-test": "stale"
                    }, "Stale", 8, or)) : R("", !0)
                  ])) : (n(), l("span", ir, [
                    x(Pe, {
                      value: v.values[P],
                      attribute: xe.value[P],
                      names: j.value,
                      compact: "",
                      onNavigate: u[13] || (u[13] = (Z) => i("navigate", Z))
                    }, null, 8, ["value", "attribute", "names"])
                  ]))
                ]))), 128)),
                a("td", null, [
                  a("button", {
                    type: "button",
                    class: "crm-row-open",
                    "aria-label": `Open ${$e(v)}`,
                    onClick: (P) => i("navigate", f(Ce)(e.object.type, v.record_id))
                  }, [
                    x(f(T), {
                      icon: "tabler:chevron-right",
                      class: "crm-row-arrow"
                    })
                  ], 8, cr)
                ])
              ]))), 128))
            ])
          ]),
          b.value.length ? R("", !0) : (n(), l("div", ur, [
            a("span", dr, [
              x(f(T), { icon: "tabler:address-book-off" })
            ]),
            a("h2", null, d(Ke.value ? "No matching records" : `No ${e.object.label.toLowerCase()} yet`), 1),
            a("p", null, d(Ke.value ? "Try a different search or clear the filters." : `Create the first ${f(ge)(e.object).toLowerCase()} to get started.`), 1),
            !Ke.value && e.canWrite ? (n(), l("button", {
              key: 0,
              class: "crm-button primary",
              onClick: u[14] || (u[14] = (v) => W.value = !0)
            }, [
              x(f(T), { icon: "tabler:plus" }),
              H("New " + d(f(ge)(e.object)), 1)
            ])) : R("", !0)
          ]))
        ]),
        b.value.length ? (n(), l("footer", vr, [
          a("span", mr, d(xa.value), 1),
          Vt.value ? (n(), l("button", {
            key: 0,
            class: "crm-button",
            disabled: g.value,
            onClick: Na
          }, [
            g.value ? (n(), ne(f(T), {
              key: 0,
              icon: "tabler:loader-2",
              class: "spin"
            })) : R("", !0),
            H("Load " + d(Math.min(Ie, V.value - qe.value)) + " more", 1)
          ], 8, fr)) : R("", !0),
          u[23] || (u[23] = a("span", { class: "crm-grow" }, null, -1)),
          Tt.value.size ? (n(), l("span", br, [
            u[22] || (u[22] = a("b", null, "Stale", -1)),
            H(": " + d(At.value.toLowerCase()), 1)
          ])) : R("", !0),
          Ve.value && pe.value ? (n(), l("button", {
            key: 2,
            class: "crm-button",
            onClick: Va
          }, "Sort by best match")) : R("", !0),
          a("span", yr, "Sorted by " + d(Ca.value), 1)
        ])) : R("", !0)
      ], 64)) : w.value === "board" && X.value ? (n(), l("div", pr, [
        (n(!0), l(U, null, z(f(Ze)(X.value), (v) => (n(), l("section", {
          key: v.stage_id,
          class: "crm-board-column",
          onDragover: u[15] || (u[15] = at(() => {
          }, ["prevent"])),
          onDrop: (P) => e.canWrite && P.dataTransfer?.getData("text/plain") && We.value[P.dataTransfer.getData("text/plain")] && Oa(We.value[P.dataTransfer.getData("text/plain")], v)
        }, [
          a("header", null, [
            a("span", null, d(v.label), 1),
            a("b", null, d(y.value[v.stage_id]?.total ?? 0), 1)
          ]),
          a("div", gr, [
            (n(!0), l(U, null, z(y.value[v.stage_id]?.rows || [], (P) => (n(), l("button", {
              key: P.record_id,
              class: "crm-board-card",
              draggable: e.canWrite,
              onDragstart: (Z) => e.canWrite && Z.dataTransfer?.setData("text/plain", P.record_id),
              onClick: (Z) => i("navigate", f(Ce)(e.object.type, P.record_id))
            }, [
              a("span", _r, d(f(Fe)($e(P))), 1),
              a("span", null, [
                a("strong", null, d($e(P)), 1),
                Bt(P) ? (n(), l("small", $r, d(Bt(P)), 1)) : R("", !0)
              ])
            ], 40, kr))), 128)),
            (y.value[v.stage_id]?.rows || []).length ? (y.value[v.stage_id]?.total ?? 0) > (y.value[v.stage_id]?.rows.length ?? 0) ? (n(), l("button", {
              key: 1,
              class: "crm-button ghost small crm-lane-more",
              onClick: (P) => Ta(v)
            }, "Load " + d(Math.min(vt, (y.value[v.stage_id]?.total ?? 0) - (y.value[v.stage_id]?.rows.length ?? 0))) + " more", 9, Cr)) : R("", !0) : (n(), l("p", wr, "No records in " + d(v.label), 1))
          ])
        ], 40, hr))), 128))
      ])) : (n(), l("div", jr, [
        (n(!0), l(U, null, z(N.value, (v) => (n(), l("article", {
          key: v.activity_id,
          class: "crm-feed-item"
        }, [
          a("span", Sr, [
            x(f(T), {
              icon: v.activity_type === "call" ? "tabler:phone" : v.activity_type === "email" ? "tabler:mail" : v.activity_type === "meeting" ? "tabler:calendar" : "tabler:note"
            }, null, 8, ["icon"])
          ]),
          a("div", null, [
            a("strong", null, d(Ea(v)), 1),
            a("p", null, [
              v.record_id && We.value[v.record_id] ? (n(), l("button", {
                key: 0,
                onClick: (P) => i("navigate", f(Ce)(e.object.type, v.record_id))
              }, d($e(We.value[v.record_id], v.record_id)), 9, xr)) : R("", !0),
              a("span", null, d(v.activity_type), 1)
            ])
          ]),
          a("time", {
            datetime: v.occurred_at
          }, d(f(Je)(v.occurred_at)), 9, Ir)
        ]))), 128)),
        N.value.length ? R("", !0) : (n(), l("div", Rr, [
          a("span", Mr, [
            x(f(T), { icon: "tabler:timeline-event" })
          ]),
          u[24] || (u[24] = a("h2", null, "No activity yet", -1)),
          u[25] || (u[25] = a("p", null, "Calls, emails, meetings, and notes will appear here.", -1))
        ]))
      ])),
      W.value ? (n(), ne(fa, {
        key: 6,
        "crm-id": e.crmId,
        title: `New ${f(ge)(e.object)}`,
        attributes: _.value,
        schema: e.attributes,
        saving: F.value,
        onClose: u[16] || (u[16] = (v) => W.value = !1),
        onSave: La
      }, null, 8, ["crm-id", "title", "attributes", "schema", "saving"])) : R("", !0)
    ]));
  }
}), Tr = 8e3, Zt = /* @__PURE__ */ new Map();
function Ar(e) {
  if (customElements.get(e)) return Promise.resolve();
  const o = Zt.get(e);
  if (o) return o;
  const t = Promise.resolve().then(() => Ja(e, { timeoutMs: Tr })).then(() => {
  }).catch((r) => {
    console.warn(`CRM record panel <${e}> is unavailable.`, r);
  });
  return Zt.set(e, t), t;
}
const Vr = {
  meeting: "Meeting",
  call: "Call",
  email: "Email",
  note: "Note",
  task: "Task"
}, Lr = {
  meeting: "tabler:calendar-event",
  call: "tabler:phone",
  email: "tabler:mail",
  note: "tabler:note",
  task: "tabler:checkbox"
}, Or = {
  in: "Inbound",
  inbound: "Inbound",
  out: "Outbound",
  outbound: "Outbound"
}, Er = {
  scheduled: "Scheduled",
  completed: "Completed",
  rescheduled: "Rescheduled",
  no_show: "No show",
  canceled: "Canceled",
  cancelled: "Canceled"
}, Dr = "meeting";
function ae(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Te(e) {
  return ae(e).toLowerCase();
}
function Mt(e) {
  return Vr[Te(e)] || ue(ae(e)) || "Activity";
}
function Br(e) {
  return Lr[Te(e)] || "tabler:point";
}
function Fr(e) {
  const o = Te(e);
  return o ? Or[o] || ue(o) : "";
}
function Pr(e) {
  const o = Te(e);
  return o ? Er[o] || ue(o) : "";
}
function Ur(e) {
  const o = typeof e == "number" ? e : Number.parseFloat(ae(e));
  if (!Number.isFinite(o) || o <= 0) return "";
  const t = Math.round(o / 60);
  if (t < 1) return "Under a minute";
  if (t < 60) return `${t} min`;
  const r = Math.floor(t / 60), s = t % 60;
  return s === 0 ? `${r} hr` : `${r} hr ${s} min`;
}
function Wr(e) {
  return ae(e.payload?.title) || Mt(e.activity_type);
}
function Kr(e) {
  const t = (ae(e).split("@")[0] ?? "").split(/[._+-]+/).filter((r) => r !== "");
  return t.length ? t.map((r) => r.charAt(0).toUpperCase() + r.slice(1)).join(" ") : ae(e);
}
function qr(e, o = "") {
  const t = e.payload?.attendee_emails, r = Array.isArray(t) ? t : [], s = ae(o).toLowerCase(), i = /* @__PURE__ */ new Set(), b = [];
  for (const j of r) {
    const N = ae(typeof j == "string" ? j : j?.email), y = N.toLowerCase();
    !N || y === s || i.has(y) || (i.add(y), b.push({ name: Kr(N), email: N }));
  }
  return b;
}
function ba(e) {
  const o = e, t = ae(o.external_id);
  if (!t) return "";
  const r = ae(o.source);
  return r && t.startsWith(`${r}:`) ? t.slice(r.length + 1) : t;
}
function Nt(e) {
  return Te(e.activity_type) === Dr;
}
function Yr(e) {
  const o = [];
  for (const t of e) {
    if (!Nt(t)) continue;
    const r = ba(t);
    r && !o.includes(r) && o.push(r);
  }
  return o;
}
function zr(e, o) {
  const t = Math.max(1, Math.floor(o)), r = [];
  for (let s = 0; s < e.length; s += t) r.push(e.slice(s, s + t));
  return r;
}
function Gr(e) {
  const o = {};
  if (!Array.isArray(e)) return o;
  for (const t of e) {
    const r = t ?? {}, s = ae(r.meeting_id);
    if (!s) continue;
    const i = Array.isArray(r.refs) ? r.refs : [];
    for (const b of i) {
      const j = ae(b?.external_id);
      j && (o[j] = s);
    }
  }
  return o;
}
function Hr(e) {
  const o = ae(e);
  return o ? `/meetings/${encodeURIComponent(o)}` : "";
}
function Qr(e, o) {
  if (!Nt(e)) return "";
  const t = ba(e);
  return t ? Hr(o[t] || "") : "";
}
function Jr(e) {
  const o = e, t = [{ key: "type", label: Mt(e.activity_type) }], r = Ur(o.duration_sec);
  r && t.push({ key: "duration", label: r, icon: "tabler:clock" });
  const s = Fr(o.direction);
  s && t.push({ key: "direction", label: s, icon: "tabler:arrows-left-right" });
  const i = Pr(o.outcome);
  return i && t.push({ key: "outcome", label: i, icon: "tabler:flag" }), o.has_transcript === !0 && t.push({ key: "transcript", label: "Transcript", icon: "tabler:file-text" }), ha(e) && t.push({ key: "upcoming", label: "Upcoming", icon: "tabler:calendar-due" }), e.due_at && e.done !== !0 && t.push({ key: "due", label: "Open", icon: "tabler:hourglass" }), t;
}
function ya(e) {
  const o = ae(e.source);
  return o ? ue(o.toLowerCase()) : "";
}
const Xr = ["summary", "body_text", "body", "snippet", "description", "notes", "text"], _t = "source_url";
function pa(e) {
  return Xr.find((o) => ae(e.payload?.[o]) !== "") || "";
}
function Zr(e) {
  const o = pa(e), t = o ? ae(e.payload?.[o]) : "";
  if (!/<\/?[a-z][^>]*>/i.test(t)) return t;
  const r = t.replace(/<br\s*\/?>|<\/(p|div|li|tr|h[1-6])>/gi, `$&
`), s = new DOMParser().parseFromString(r, "text/html");
  return s.querySelectorAll("style, script, template").forEach((i) => i.remove()), (s.body.textContent || "").replace(/[^\S\n]+/g, " ").replace(/ ?\n ?/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
const Qe = 220;
function eo(e) {
  const o = e.replace(/\s+/g, " ").trim();
  return o.length <= Qe ? { text: o, more: e.includes(`
`) && e.split(`
`).length > 3 } : { text: `${o.slice(0, o.lastIndexOf(" ", Qe) > 0 ? o.lastIndexOf(" ", Qe) : Qe)}…`, more: !0 };
}
function $t(e) {
  const o = ae(e);
  return /^https?:\/\//i.test(o) ? o : "";
}
function to(e) {
  const o = [], t = $t(e.recording_url);
  t && o.push({ key: "recording", label: "Play recording", href: t, icon: "tabler:player-play" });
  const r = $t(e.payload?.[_t]);
  return r && r !== t && o.push({ key: "source", label: `Open in ${ya(e) || "source"}`, href: r, icon: "tabler:external-link" }), o;
}
function ha(e, o = Date.now()) {
  const t = new Date(e.occurred_at || "").getTime();
  return !Number.isNaN(t) && t > o;
}
function ga(e) {
  return Te(e.activity_type) || "activity";
}
function ao(e) {
  const o = /* @__PURE__ */ new Map();
  for (const t of e) {
    const r = ga(t), s = o.get(r);
    s ? s.count += 1 : o.set(r, { key: r, label: Mt(r), count: 1 });
  }
  return [...o.values()].sort((t, r) => r.count - t.count || t.label.localeCompare(r.label));
}
const no = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, lo = ["title", "attendee_emails"];
function so(e) {
  const o = e.payload;
  if (!Qt(o)) return [];
  const t = {}, r = pa(e), s = $t(o[_t]) !== "";
  for (const [i, b] of Object.entries(o))
    lo.includes(i) || i === r || s && i === _t || typeof b == "string" && no.test(b.trim()) || b == null || b === "" || Array.isArray(b) && b.length === 0 || Qt(b) && Object.keys(b).length === 0 || (t[i] = b);
  return Object.keys(t).length ? oa(t).filter((i) => i.text !== "" && i.text !== "—") : [];
}
function ka(e, o) {
  const t = ae(e.record_id);
  return t && t !== ae(o) ? t : "";
}
function ro(e) {
  for (const o of e) {
    const t = ae(o.occurred_at);
    if (t && !ha(o)) return t;
  }
  return "";
}
function mt(e, o, t) {
  if (!t.id || !t.type) return;
  const r = `${t.direction}|${t.attr}|${t.id}`;
  o.has(r) || (o.add(r), e.push(t));
}
function _a(e, o = []) {
  if (!e) return [];
  const t = [], r = /* @__PURE__ */ new Set();
  for (const s of e.associations?.outgoing || [])
    mt(t, r, { id: s.target.id, type: s.target.type, attr: s.attr, direction: "outgoing" });
  for (const s of o)
    if (s.data_type === "relation")
      for (const i of jt(e.values[s.attr]))
        i.kind === "record" && mt(t, r, { id: i.id, type: i.type, attr: s.attr, direction: "outgoing" });
  for (const s of e.associations?.incoming || [])
    mt(t, r, { id: s.source.id, type: s.source.type, attr: s.attr, direction: "incoming" });
  return t;
}
function oo(e, o, t) {
  const r = e.direction === "outgoing" ? t : e.type;
  return Ne(o, r).find((i) => i.attr === e.attr)?.label?.trim() || ue(e.attr);
}
function $a(e, o) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e) {
    const b = t.get(i.type);
    b ? b.push(i) : t.set(i.type, [i]);
  }
  const r = o.map((i) => i.type).filter((i) => t.has(i)), s = [...t.keys()].filter((i) => !r.includes(i));
  return [...r, ...s].map((i) => ({
    type: i,
    label: o.find((b) => b.type === i)?.label || ue(i),
    rows: t.get(i) || []
  }));
}
const wa = 5;
function io(e, o, t = wa) {
  const r = [];
  for (const s of $a(e, o))
    for (const i of s.rows.slice(0, t)) r.includes(i.id) || r.push(i.id);
  return r;
}
const co = {
  key: 0,
  class: "crm-card crm-fields-card"
}, uo = { class: "crm-fields-kind" }, vo = { class: "crm-fields" }, mo = {
  key: 1,
  class: "crm-card crm-more-card"
}, fo = { class: "crm-more-summary" }, bo = { class: "crm-fields" }, yo = /* @__PURE__ */ ie({
  __name: "RecordFields",
  props: {
    record: {},
    fields: {},
    names: {},
    stated: { default: () => [] }
  },
  emits: ["navigate"],
  setup(e, { emit: o }) {
    const t = e, r = o, s = h(() => pn(t.fields)), i = h(() => hn(s.value.reading, t.record.values, t.stated)), b = h(() => gn(s.value.reading, s.value.system, t.record.values));
    function j(N) {
      return ra(t.record.values[N.attr], N);
    }
    return (N, y) => (n(), l(U, null, [
      i.value.length ? (n(), l("section", co, [
        (n(!0), l(U, null, z(i.value, (w) => (n(), l("div", {
          key: w.key,
          class: "crm-fields-group"
        }, [
          a("p", uo, d(w.label), 1),
          a("dl", vo, [
            (n(!0), l(U, null, z(w.fields, (p) => (n(), l("div", {
              key: p.attr,
              class: te({ stacked: j(p) })
            }, [
              a("dt", null, d(p.label || p.attr), 1),
              a("dd", null, [
                x(Pe, {
                  value: e.record.values[p.attr],
                  attribute: p,
                  names: e.names,
                  onNavigate: y[0] || (y[0] = (m) => r("navigate", m))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ]))), 128))
      ])) : R("", !0),
      b.value.length ? (n(), l("section", mo, [
        a("details", null, [
          a("summary", fo, [
            x(f(T), {
              icon: "tabler:chevron-right",
              class: "crm-more-caret",
              "aria-hidden": "true"
            }),
            y[2] || (y[2] = a("span", null, "More fields", -1)),
            a("small", null, d(b.value.length), 1)
          ]),
          a("dl", bo, [
            (n(!0), l(U, null, z(b.value, (w) => (n(), l("div", {
              key: w.attr,
              class: te({ stacked: j(w) })
            }, [
              a("dt", null, d(w.label || w.attr), 1),
              a("dd", null, [
                x(Pe, {
                  value: e.record.values[w.attr],
                  attribute: w,
                  names: e.names,
                  onNavigate: y[1] || (y[1] = (p) => r("navigate", p))
                }, null, 8, ["value", "attribute", "names"])
              ])
            ], 2))), 128))
          ])
        ])
      ])) : R("", !0)
    ], 64));
  }
}), po = { class: "crm-card crm-timeline-card" }, ho = { class: "crm-card-head" }, go = { key: 0 }, ko = {
  key: 0,
  class: "crm-inline-error",
  role: "status",
  "data-test": "link-error"
}, _o = {
  key: 1,
  class: "crm-kinds",
  role: "group",
  "aria-label": "Show activity"
}, $o = ["aria-pressed"], wo = ["aria-pressed", "onClick"], Co = {
  key: 2,
  class: "crm-timeline"
}, jo = { class: "crm-activity-icon" }, So = { class: "crm-timeline-body" }, xo = { class: "crm-timeline-head" }, Io = {
  key: 0,
  class: "crm-timeline-ago"
}, Ro = ["datetime"], Mo = { class: "crm-timeline-facts" }, No = {
  key: 0,
  class: "crm-fact",
  "data-test": "activity-source"
}, To = {
  key: 0,
  class: "crm-timeline-people",
  "data-test": "activity-people"
}, Ao = ["title"], Vo = {
  key: 0,
  class: "crm-muted"
}, Lo = {
  key: 0,
  class: "crm-timeline-said",
  "data-test": "activity-body"
}, Oo = ["id"], Eo = ["aria-expanded", "aria-controls", "onClick"], Do = {
  key: 1,
  class: "crm-timeline-links",
  "data-test": "activity-links"
}, Bo = ["href", "onClick"], Fo = ["href"], Po = {
  key: 2,
  class: "crm-timeline-anchor",
  "data-test": "activity-anchor"
}, Uo = ["onClick"], Wo = { key: 1 }, Ko = {
  key: 3,
  class: "crm-timeline-details",
  "data-test": "activity-details"
}, qo = {
  key: 3,
  class: "crm-empty-copy"
}, Yo = ["disabled"], zo = 100, ea = 3, Go = /* @__PURE__ */ ie({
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
    const t = e, r = o, s = E({}), i = E("");
    let b = 0;
    function j(A) {
      const M = ka(A, t.recordId);
      if (!M) return { name: "", route: "" };
      const k = t.names[M];
      return { name: k?.name || Rt(M), route: k?.type ? Ce(k.type, M) : "" };
    }
    const N = E(""), y = h(() => ao(t.activities)), w = h(() => {
      const A = y.value.some((M) => M.key === N.value) ? N.value : "";
      return A ? t.activities.filter((M) => ga(M) === A) : t.activities;
    });
    me(() => t.recordId, () => {
      N.value = "", p.value = /* @__PURE__ */ new Set();
    });
    const p = E(/* @__PURE__ */ new Set()), m = Ct();
    function C(A) {
      const M = new Set(p.value);
      M.delete(A) || M.add(A), p.value = M;
    }
    const $ = h(() => w.value.map((A) => {
      const M = Zr(A), k = eo(M), O = Je(A.occurred_at), J = ia(A.occurred_at), Q = qr(A, t.selfEmail), I = j(A);
      return {
        id: A.activity_id,
        title: Wr(A),
        icon: Br(A.activity_type),
        occurredAt: A.occurred_at || "",
        when: O || "Date unavailable",
        ago: /ago|now/.test(J) ? J : "",
        facts: Jr(A),
        people: Q.slice(0, ea),
        hidden: Math.max(0, Q.length - ea),
        href: Qr(A, s.value),
        source: ya(A),
        body: M,
        excerpt: k.text,
        more: k.more,
        links: to(A),
        details: so(A),
        anchorName: I.name,
        anchorRoute: I.route
      };
    })), g = (A, M) => `${A} ${M.toLowerCase()}${A === 1 ? "" : M.toLowerCase() === "activity" ? " entries" : "s"}`, L = h(() => y.value.map((A) => g(A.count, A.label)).join(", "));
    function W(A) {
      const M = A;
      return M?.response?.status === 404 || M?.status === 404;
    }
    async function F(A) {
      const M = ++b;
      i.value = "";
      const k = Yr(A);
      if (!k.length || !Wt) {
        s.value = {};
        return;
      }
      try {
        const O = {};
        for (const J of zr(k, zo)) {
          const Q = await Wt.get(`/api/v1/meetings?limit=${J.length}&external_ids=${encodeURIComponent(J.join(","))}`), I = Q?.data;
          if (Q?.status === 404 || I?.success === !1 && I?.status === 404) {
            if (M !== b) return;
            s.value = {}, i.value = "";
            return;
          }
          if (I?.success !== !0) throw new Error(typeof I?.error == "string" && I.error ? I.error : "The meetings behind these calls could not be read.");
          Object.assign(O, Gr(I.items));
        }
        if (M !== b) return;
        s.value = O;
      } catch (O) {
        if (M !== b) return;
        if (W(O)) {
          s.value = {}, i.value = "";
          return;
        }
        s.value = {}, i.value = O instanceof Error && O.message ? O.message : "The meetings behind these calls could not be read.";
      }
    }
    me(() => t.activities, (A) => {
      A.some(Nt) ? F(A) : (b++, s.value = {}, i.value = "");
    }, { immediate: !0 });
    function q(A, M) {
      if (!(M.button !== 0 || M.metaKey || M.ctrlKey || M.shiftKey || M.altKey))
        try {
          le.navigate(A), M.preventDefault();
        } catch {
        }
    }
    return (A, M) => (n(), l("section", po, [
      a("header", ho, [
        a("div", null, [
          M[2] || (M[2] = a("h2", null, "Activity", -1)),
          L.value ? (n(), l("p", go, d(L.value), 1)) : R("", !0)
        ])
      ]),
      i.value ? (n(), l("p", ko, d(i.value) + " The history below is the CRM's own record, without the links that open each call. ", 1)) : R("", !0),
      y.value.length > 1 ? (n(), l("div", _o, [
        a("button", {
          type: "button",
          class: "crm-kind",
          "aria-pressed": w.value.length === e.activities.length,
          onClick: M[0] || (M[0] = (k) => N.value = "")
        }, "All", 8, $o),
        (n(!0), l(U, null, z(y.value, (k) => (n(), l("button", {
          key: k.key,
          type: "button",
          class: "crm-kind",
          "aria-pressed": N.value === k.key,
          onClick: (O) => N.value = N.value === k.key ? "" : k.key
        }, [
          H(d(k.label) + " ", 1),
          a("span", null, d(k.count), 1)
        ], 8, wo))), 128))
      ])) : R("", !0),
      $.value.length ? (n(), l("ol", Co, [
        (n(!0), l(U, null, z($.value, (k) => (n(), l("li", {
          key: k.id
        }, [
          (n(), ne(na(k.href ? "a" : "div"), {
            class: te(["crm-timeline-row", { open: !!k.href }]),
            href: k.href || void 0,
            onClick: (O) => k.href && q(k.href, O)
          }, {
            default: wt(() => [
              a("span", jo, [
                x(f(T), {
                  icon: k.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              a("span", So, [
                a("span", xo, [
                  a("strong", null, d(k.title), 1),
                  k.ago ? (n(), l("span", Io, d(k.ago), 1)) : R("", !0)
                ]),
                a("time", {
                  class: "crm-timeline-when",
                  datetime: k.occurredAt
                }, d(k.when), 9, Ro),
                a("span", Mo, [
                  (n(!0), l(U, null, z(k.facts, (O) => (n(), l("span", {
                    key: O.key,
                    class: "crm-fact"
                  }, [
                    O.icon ? (n(), ne(f(T), {
                      key: 0,
                      icon: O.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])) : R("", !0),
                    H(d(O.label), 1)
                  ]))), 128)),
                  k.source ? (n(), l("span", No, [
                    x(f(T), {
                      icon: "tabler:plug-connected",
                      "aria-hidden": "true"
                    }),
                    H(d(k.source), 1)
                  ])) : R("", !0)
                ]),
                k.people.length ? (n(), l("span", To, [
                  M[3] || (M[3] = a("span", { class: "crm-timeline-with" }, "With", -1)),
                  (n(!0), l(U, null, z(k.people, (O) => (n(), l("span", {
                    key: O.email,
                    title: O.email
                  }, d(O.name), 9, Ao))), 128)),
                  k.hidden ? (n(), l("span", Vo, "+" + d(k.hidden) + " more", 1)) : R("", !0)
                ])) : R("", !0)
              ]),
              k.href ? (n(), ne(f(T), {
                key: 0,
                icon: "tabler:arrow-up-right",
                class: "crm-timeline-go",
                "aria-hidden": "true"
              })) : R("", !0)
            ]),
            _: 2
          }, 1032, ["class", "href", "onClick"])),
          k.body ? (n(), l("div", Lo, [
            a("p", {
              id: `${f(m)}-${k.id}`,
              class: te({ full: p.value.has(k.id) })
            }, d(p.value.has(k.id) ? k.body : k.excerpt), 11, Oo),
            k.more ? (n(), l("button", {
              key: 0,
              type: "button",
              class: "crm-text-button",
              "aria-expanded": p.value.has(k.id),
              "aria-controls": `${f(m)}-${k.id}`,
              onClick: (O) => C(k.id)
            }, d(p.value.has(k.id) ? "Show less" : "Show all"), 9, Eo)) : R("", !0)
          ])) : R("", !0),
          k.href || k.links.length ? (n(), l("p", Do, [
            k.href ? (n(), l("a", {
              key: 0,
              href: k.href,
              onClick: (O) => q(k.href, O)
            }, [
              x(f(T), {
                icon: "tabler:calendar-event",
                "aria-hidden": "true"
              }),
              M[4] || (M[4] = H("Open meeting", -1))
            ], 8, Bo)) : R("", !0),
            (n(!0), l(U, null, z(k.links, (O) => (n(), l("a", {
              key: O.key,
              href: O.href,
              target: "_blank",
              rel: "noopener noreferrer"
            }, [
              x(f(T), {
                icon: O.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              H(d(O.label), 1)
            ], 8, Fo))), 128))
          ])) : R("", !0),
          k.anchorName ? (n(), l("p", Po, [
            x(f(T), {
              icon: "tabler:corner-down-right",
              "aria-hidden": "true"
            }),
            k.anchorRoute ? (n(), l("button", {
              key: 0,
              type: "button",
              onClick: (O) => r("navigate", k.anchorRoute)
            }, d(k.anchorName), 9, Uo)) : (n(), l("span", Wo, d(k.anchorName), 1))
          ])) : R("", !0),
          k.details.length ? (n(), l("details", Ko, [
            a("summary", null, [
              x(f(T), {
                icon: "tabler:chevron-right",
                class: "crm-more-caret",
                "aria-hidden": "true"
              }),
              M[5] || (M[5] = a("span", null, "Details", -1))
            ]),
            a("dl", null, [
              (n(!0), l(U, null, z(k.details, (O) => (n(), l("div", {
                key: O.label
              }, [
                a("dt", null, d(O.label), 1),
                a("dd", null, d(O.text), 1)
              ]))), 128))
            ])
          ])) : R("", !0)
        ]))), 128))
      ])) : (n(), l("p", qo, "Nothing has been logged against this record yet.")),
      e.hasMore ? (n(), l("button", {
        key: 4,
        class: "crm-button crm-timeline-more",
        type: "button",
        disabled: e.loadingMore,
        onClick: M[1] || (M[1] = (k) => r("more"))
      }, d(e.loadingMore ? "Loading…" : "Show earlier activity"), 9, Yo)) : R("", !0)
    ]));
  }
}), Ho = {
  key: 0,
  class: "crm-card crm-related-card"
}, Qo = { class: "crm-card-head" }, Jo = { class: "crm-related-kind" }, Xo = ["onClick"], Zo = { class: "crm-avatar" }, ei = ["onClick"], ti = /* @__PURE__ */ ie({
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
    const t = e, r = o, s = wa, i = E(/* @__PURE__ */ new Set()), b = h(() => $a(_a(t.record, t.fields), t.objects).map((m) => ({
      ...m,
      visible: i.value.has(m.type) ? m.rows : m.rows.slice(0, s),
      hidden: i.value.has(m.type) ? 0 : Math.max(0, m.rows.length - s)
    }))), j = h(() => b.value.reduce((m, C) => m + C.rows.length, 0));
    function N(m) {
      return t.objects.find((C) => C.type === m)?.label || ue(m);
    }
    function y(m) {
      return t.names[m.id]?.name || N(m.type);
    }
    function w(m) {
      return oo(m, t.attributes, t.objectType);
    }
    function p(m) {
      i.value = new Set(i.value).add(m);
      const C = b.value.find(($) => $.type === m);
      C && r("hydrate", C.rows.map(($) => $.id));
    }
    return (m, C) => j.value ? (n(), l("section", Ho, [
      a("header", Qo, [
        a("div", null, [
          C[0] || (C[0] = a("h2", null, "Related", -1)),
          a("p", null, d(j.value) + " connected record" + d(j.value === 1 ? "" : "s"), 1)
        ])
      ]),
      (n(!0), l(U, null, z(b.value, ($) => (n(), l("div", {
        key: $.type,
        class: "crm-related-group"
      }, [
        a("p", Jo, [
          H(d($.label), 1),
          a("span", null, d($.rows.length), 1)
        ]),
        (n(!0), l(U, null, z($.visible, (g) => (n(), l("button", {
          key: `${g.direction}:${g.attr}:${g.id}`,
          class: "crm-related",
          type: "button",
          onClick: (L) => r("navigate", f(Ce)(g.type, g.id))
        }, [
          a("span", Zo, d(f(Fe)(y(g))), 1),
          a("span", null, [
            a("strong", null, d(y(g)), 1),
            a("small", null, d(w(g)), 1)
          ]),
          x(f(T), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, Xo))), 128)),
        $.hidden ? (n(), l("button", {
          key: 0,
          class: "crm-related-more",
          type: "button",
          onClick: (g) => p($.type)
        }, " Show " + d($.hidden) + " more ", 9, ei)) : R("", !0)
      ]))), 128))
    ])) : R("", !0);
  }
}), ai = {
  key: 0,
  class: "crm-state"
}, ni = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, li = {
  key: 2,
  class: "crm-state"
}, si = {
  key: 3,
  class: "crm-record"
}, ri = { class: "crm-record-hero" }, oi = { class: "crm-avatar large" }, ii = { class: "crm-record-title" }, ci = { class: "crm-eyebrow" }, ui = { class: "crm-hero-facts" }, di = {
  key: 0,
  class: "crm-hero-fact"
}, vi = {
  key: 1,
  class: "crm-hero-fact"
}, mi = {
  key: 2,
  class: "crm-hero-fact"
}, fi = { class: "crm-record-actions" }, bi = {
  key: 1,
  class: "crm-pill"
}, yi = { class: "crm-record-layout" }, pi = { class: "crm-record-main" }, hi = { class: "crm-card-head" }, gi = { class: "crm-record-side" }, ta = 50, ki = /* @__PURE__ */ ie({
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
    const t = e, r = o, s = E(null), i = E([]), b = E(ta), j = E(!1), N = E([]), y = E({}), w = E(!0), p = E(!1), m = E(!1), C = E(""), $ = h(() => Ne(t.attributes, t.object.type)), g = h(() => s.value ? De(s.value, $.value) : Rt(t.recordId)), L = h(() => s.value ? kn($.value, s.value.values) : {}), W = h(() => ia(ro(i.value))), F = h(() => [nt($.value)?.attr, L.value.status?.attr].filter((Y) => !!Y)), q = h(() => i.value.length >= b.value), A = h(() => {
      const Y = s.value?.values || {}, _ = $.value.find((K) => K.data_type === "email" && _n(Y[K.attr]));
      return _ ? String(Y[_.attr] ?? "") : "";
    }), M = E(/* @__PURE__ */ new Set()), k = h(() => N.value.filter((Y) => M.value.has(Y.tag)));
    async function O(Y) {
      await Promise.all(Y.map(async (_) => {
        await Ar(_.tag), customElements.get(_.tag) && M.value.add(_.tag);
      }));
    }
    async function J(Y, _) {
      const K = io(_a(Y, $.value), t.objects);
      for (const Se of _) {
        const se = ka(Se, t.recordId);
        se && !K.includes(se) && K.push(se);
      }
      const be = {};
      K.length && tt(await Me(t.crmId, K), t.object.type, be, t.attributes), y.value = be;
    }
    async function Q(Y) {
      const _ = Y.filter((K) => !y.value[K]);
      if (_.length)
        try {
          const K = { ...y.value };
          tt(await Me(t.crmId, _), t.object.type, K, t.attributes), y.value = K;
        } catch (K) {
          le.toast({ severity: "error", summary: "Could not read connected record names", detail: oe(K, "CRM query failed.") });
        }
    }
    async function I(Y = {}) {
      Y.background || (w.value = !0, C.value = "");
      try {
        const [_, K, be] = await Promise.all([
          $n(t.crmId, t.recordId),
          yt(t.crmId, t.recordId, b.value),
          wn(t.crmId, t.object.type)
        ]);
        s.value = _, i.value = K, N.value = be, O(be), await J(_, K), C.value = "";
      } catch (_) {
        Y.background || (C.value = oe(_, "Record could not load."));
      } finally {
        Y.background || (w.value = !1);
      }
    }
    async function V() {
      if (j.value) return;
      j.value = !0;
      const Y = b.value + ta;
      try {
        i.value = await yt(t.crmId, t.recordId, Y), b.value = Y, await J(s.value, i.value);
      } catch (_) {
        le.toast({ severity: "error", summary: "Could not load earlier activity", detail: oe(_, "CRM query failed.") });
      } finally {
        j.value = !1;
      }
    }
    async function S(Y) {
      if (!s.value) return;
      const _ = al(t.recordId, t.object.type, $.value, s.value.values, Y);
      if (!_.length) {
        m.value = !1;
        return;
      }
      p.value = !0;
      try {
        await et(t.crmId, _), le.toast({ severity: "success", summary: "Record saved", detail: g.value }), m.value = !1, await I();
      } catch (K) {
        le.toast({ severity: "error", summary: "Could not save record", detail: oe(K, "CRM write failed.") });
      } finally {
        p.value = !1;
      }
    }
    async function B() {
      if (await le.confirm({ header: `Delete ${ge(t.object).toLowerCase()}`, message: `Delete ${g.value}? This cannot be undone.`, icon: "tabler:trash", acceptLabel: "Delete", rejectLabel: "Cancel", acceptClass: "p-button-danger" }))
        try {
          await et(t.crmId, [{ type: je.recordDeleted, body: { record_id: t.recordId, object_type: t.object.type } }]), le.toast({ severity: "success", summary: "Record deleted", detail: g.value }), r("back");
        } catch (_) {
          le.toast({ severity: "error", summary: "Could not delete record", detail: oe(_, "CRM write failed.") });
        }
    }
    return me(() => t.revision, () => {
      I({ background: !0 });
    }), Ue(() => I()), (Y, _) => w.value ? (n(), l("div", ai, [
      x(f(T), {
        icon: "tabler:loader-2",
        class: "spin"
      }),
      _[9] || (_[9] = H(" Loading record…", -1))
    ])) : C.value ? (n(), l("div", ni, [
      x(f(T), { icon: "tabler:alert-circle" }),
      a("div", null, [
        _[10] || (_[10] = a("strong", null, "Record could not load", -1)),
        a("span", null, d(C.value), 1)
      ]),
      a("button", {
        class: "crm-button",
        onClick: _[0] || (_[0] = (K) => I())
      }, "Try again")
    ])) : s.value ? (n(), l("article", si, [
      a("header", ri, [
        a("button", {
          class: "crm-icon-button",
          "aria-label": "Back",
          onClick: _[2] || (_[2] = (K) => r("back"))
        }, [
          x(f(T), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        a("span", oi, d(f(Fe)(g.value)), 1),
        a("div", ii, [
          a("span", ci, d(f(ge)(e.object)), 1),
          a("h1", null, d(g.value), 1),
          a("div", ui, [
            L.value.relation ? (n(), l("span", di, [
              a("small", null, d(L.value.relation.label || L.value.relation.attr), 1),
              x(Pe, {
                value: s.value.values[L.value.relation.attr],
                attribute: L.value.relation,
                names: y.value,
                onNavigate: _[3] || (_[3] = (K) => r("navigate", K))
              }, null, 8, ["value", "attribute", "names"])
            ])) : R("", !0),
            L.value.status ? (n(), l("span", vi, [
              a("small", null, d(L.value.status.label || L.value.status.attr), 1),
              x(Pe, {
                value: s.value.values[L.value.status.attr],
                attribute: L.value.status,
                names: y.value
              }, null, 8, ["value", "attribute", "names"])
            ])) : R("", !0),
            W.value ? (n(), l("span", mi, [
              _[12] || (_[12] = a("small", null, "Last touch", -1)),
              a("span", null, d(W.value), 1)
            ])) : R("", !0)
          ])
        ]),
        a("div", fi, [
          e.canWrite ? (n(), l(U, { key: 0 }, [
            a("button", {
              class: "crm-button danger-text",
              onClick: B
            }, [
              x(f(T), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              _[13] || (_[13] = H("Delete", -1))
            ]),
            a("button", {
              class: "crm-button primary",
              onClick: _[4] || (_[4] = (K) => m.value = !0)
            }, [
              x(f(T), {
                icon: "tabler:edit",
                "aria-hidden": "true"
              }),
              _[14] || (_[14] = H("Edit", -1))
            ])
          ], 64)) : (n(), l("span", bi, [
            x(f(T), {
              icon: "tabler:eye",
              "aria-hidden": "true"
            }),
            _[15] || (_[15] = H("Read-only", -1))
          ]))
        ])
      ]),
      a("div", yi, [
        a("div", pi, [
          x(yo, {
            record: s.value,
            fields: $.value,
            names: y.value,
            stated: F.value,
            onNavigate: _[5] || (_[5] = (K) => r("navigate", K))
          }, null, 8, ["record", "fields", "names", "stated"]),
          x(ti, {
            record: s.value,
            fields: $.value,
            attributes: e.attributes,
            objects: e.objects,
            names: y.value,
            "object-type": e.object.type,
            onNavigate: _[6] || (_[6] = (K) => r("navigate", K)),
            onHydrate: Q
          }, null, 8, ["record", "fields", "attributes", "objects", "names", "object-type"]),
          (n(!0), l(U, null, z(k.value, (K) => (n(), l("section", {
            key: K.tag,
            class: "crm-card crm-panel-card"
          }, [
            a("header", hi, [
              a("div", null, [
                a("h2", null, d(K.title), 1)
              ])
            ]),
            (n(), ne(na(K.tag), {
              class: "crm-panel-body",
              "record-id": e.recordId,
              "crm-id": e.crmId,
              "object-type": e.object.type
            }, null, 8, ["record-id", "crm-id", "object-type"]))
          ]))), 128))
        ]),
        a("div", gi, [
          x(Go, {
            activities: i.value,
            "self-email": A.value,
            "record-id": e.recordId,
            names: y.value,
            "has-more": q.value,
            "loading-more": j.value,
            onMore: V,
            onNavigate: _[7] || (_[7] = (K) => r("navigate", K))
          }, null, 8, ["activities", "self-email", "record-id", "names", "has-more", "loading-more"])
        ])
      ]),
      m.value ? (n(), ne(fa, {
        key: 0,
        "crm-id": e.crmId,
        title: `Edit ${g.value}`,
        attributes: $.value,
        schema: e.attributes,
        record: s.value,
        saving: p.value,
        onClose: _[8] || (_[8] = (K) => m.value = !1),
        onSave: S
      }, null, 8, ["crm-id", "title", "attributes", "schema", "record", "saving"])) : R("", !0)
    ])) : (n(), l("div", li, [
      x(f(T), { icon: "tabler:file-off" }),
      _[11] || (_[11] = a("div", null, [
        a("strong", null, "Record not found"),
        a("span", null, "It may have been removed.")
      ], -1)),
      a("button", {
        class: "crm-button",
        onClick: _[1] || (_[1] = (K) => r("back"))
      }, "Back to " + d(e.object.label), 1)
    ]));
  }
}), _i = { class: "crm-page crm-review" }, $i = { class: "crm-review-bar" }, wi = { class: "crm-chip" }, Ci = {
  key: 0,
  class: "crm-state"
}, ji = {
  key: 1,
  class: "crm-state error",
  role: "alert"
}, Si = {
  key: 2,
  class: "crm-empty"
}, xi = { class: "crm-empty-icon" }, Ii = {
  key: 3,
  class: "crm-review-wrap"
}, Ri = {
  key: 0,
  class: "crm-review-group"
}, Mi = { class: "crm-card-head" }, Ni = { class: "crm-merge-grid" }, Ti = { class: "crm-merge-who" }, Ai = { class: "crm-avatar small" }, Vi = { class: "crm-flag" }, Li = { class: "crm-merge-id" }, Oi = { class: "crm-merge-vals" }, Ei = {
  key: 0,
  class: "crm-muted"
}, Di = { class: "crm-conf-line" }, Bi = ["disabled"], Fi = { class: "crm-review-foot" }, Pi = 50, Ui = /* @__PURE__ */ ie({
  __name: "ReviewQueue",
  props: {
    crmId: {},
    objects: {},
    attributes: {},
    canWrite: { type: Boolean }
  },
  setup(e) {
    const o = e, t = E([]), r = E({}), s = E(!0), i = E(""), b = h(() => Object.fromEntries(o.objects.map((W) => [W.type, W.label]))), j = h(() => {
      const W = t.value.length;
      return `${W} merge suggestion${W === 1 ? "" : "s"}`;
    }), N = h(() => !t.value.length);
    function y(W) {
      const F = r.value[W];
      return F ? De(F, Ne(o.attributes, F.object_type)) : Rt(W);
    }
    function w(W) {
      const F = r.value[W];
      if (!F) return [];
      const q = Ne(o.attributes, F.object_type), A = nt(q)?.attr, M = q.filter((O) => O.attr !== A && St(O) === "main" && Re(O).list !== !1), k = [];
      for (const O of M) {
        const J = F.values[O.attr];
        if (J == null || J === "") continue;
        const Q = O.data_type === "relation" ? xt(J, void 0, Be(O)).map((I) => I.label).join(", ") : It(J, O);
        if (Q && Q !== "—" && k.push({ attr: O.attr, label: O.label, value: Q }), k.length === 4) break;
      }
      return k;
    }
    function p(W) {
      return Nn(W.confidence ?? 0);
    }
    function m(W) {
      return Tn(W.confidence ?? 0);
    }
    function C(W) {
      return `${m(W)} confidence`;
    }
    function $(W) {
      return An(W.reason || "");
    }
    async function g() {
      s.value = !0, i.value = "";
      try {
        const W = await sa(o.crmId, { limit: Pi });
        t.value = W.rows;
        const F = /* @__PURE__ */ new Set();
        for (const A of W.rows)
          F.add(A.left_id), F.add(A.right_id);
        const q = {};
        if (F.size) for (const A of await Me(o.crmId, [...F])) q[A.record_id] = A;
        r.value = q;
      } catch (W) {
        i.value = oe(W, "Review queue could not load.");
      } finally {
        s.value = !1;
      }
    }
    function L() {
      le.navigate("/inbox");
    }
    return me(() => o.crmId, g), Ue(g), (W, F) => (n(), l("section", _i, [
      a("header", $i, [
        F[1] || (F[1] = a("div", null, [
          a("span", { class: "crm-eyebrow" }, "Queues"),
          a("h1", null, "Needs review")
        ], -1)),
        a("span", wi, d(j.value), 1),
        F[2] || (F[2] = a("span", { class: "crm-grow" }, null, -1)),
        a("button", {
          class: "crm-button",
          onClick: L
        }, [
          x(f(T), { icon: "tabler:inbox" }),
          F[0] || (F[0] = H("Open review inbox", -1))
        ])
      ]),
      s.value ? (n(), l("div", Ci, [
        x(f(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        F[3] || (F[3] = H(" Loading review queue…", -1))
      ])) : i.value ? (n(), l("div", ji, [
        x(f(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          F[4] || (F[4] = a("strong", null, "Review queue could not load", -1)),
          a("span", null, d(i.value), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: g
        }, "Try again")
      ])) : N.value ? (n(), l("div", Si, [
        a("span", xi, [
          x(f(T), { icon: "tabler:checks" })
        ]),
        F[5] || (F[5] = a("h2", null, "Nothing to review", -1)),
        F[6] || (F[6] = a("p", null, "Possible duplicate records appear here when identity resolution finds a match.", -1))
      ])) : (n(), l("div", Ii, [
        t.value.length ? (n(), l("section", Ri, [
          F[10] || (F[10] = a("h2", { class: "crm-review-h" }, "Merge suggestions", -1)),
          (n(!0), l(U, null, z(t.value, (q) => (n(), l("article", {
            key: `${q.left_id}:${q.right_id}`,
            class: "crm-card crm-merge"
          }, [
            a("header", Mi, [
              a("div", null, [
                F[7] || (F[7] = a("h2", null, "Possible duplicate", -1)),
                a("p", null, d(b.value[q.object_type] || q.object_type), 1)
              ]),
              a("span", {
                class: te(["crm-pill", `tone-${m(q)}`])
              }, d(p(q)) + "% · " + d($(q)), 3)
            ]),
            a("div", Ni, [
              (n(!0), l(U, null, z([{ id: q.left_id, tag: "Record A" }, { id: q.right_id, tag: "Record B" }], (A) => (n(), l("div", {
                key: A.id,
                class: "crm-merge-col"
              }, [
                a("div", Ti, [
                  a("span", Ai, d(f(Fe)(y(A.id))), 1),
                  a("strong", null, d(y(A.id)), 1),
                  a("span", Vi, d(A.tag), 1)
                ]),
                a("code", Li, d(A.id), 1),
                a("dl", Oi, [
                  (n(!0), l(U, null, z(w(A.id), (M) => (n(), l("div", {
                    key: M.attr
                  }, [
                    a("dt", null, d(M.label), 1),
                    a("dd", null, d(M.value), 1)
                  ]))), 128)),
                  w(A.id).length ? R("", !0) : (n(), l("p", Ei, "No hydrated field values."))
                ])
              ]))), 128))
            ]),
            a("div", Di, [
              a("span", {
                class: te(["crm-meter", `tone-${m(q)}`])
              }, [
                a("i", {
                  style: Qa({ width: p(q) + "%" })
                }, null, 4)
              ], 2),
              a("span", null, d(C(q)), 1),
              F[9] || (F[9] = a("span", { class: "crm-grow" }, null, -1)),
              a("button", {
                class: "crm-button primary",
                disabled: !e.canWrite,
                onClick: L
              }, [
                x(f(T), { icon: "tabler:external-link" }),
                F[8] || (F[8] = H("Resolve in inbox", -1))
              ], 8, Bi)
            ])
          ]))), 128))
        ])) : R("", !0),
        a("p", Fi, [
          x(f(T), { icon: "tabler:info-circle" }),
          F[11] || (F[11] = H(" Decisions are recorded through the review inbox so the durable Block resumes correctly.", -1))
        ])
      ]))
    ]));
  }
}), Wi = ["data-route", "data-record-id"], Ki = {
  key: 0,
  class: "crm-state full"
}, qi = {
  key: 1,
  class: "crm-chooser full",
  "aria-label": "Create your CRM workspace"
}, Yi = { class: "crm-chooser-card" }, zi = { class: "crm-chooser-mark" }, Gi = {
  key: 2,
  class: "crm-chooser full"
}, Hi = {
  key: 3,
  class: "crm-chooser full",
  role: "dialog",
  "aria-label": "Choose a CRM workspace"
}, Qi = { class: "crm-chooser-card" }, Ji = { class: "crm-chooser-mark" }, Xi = { class: "crm-chooser-list" }, Zi = ["onClick"], ec = { class: "crm-object-icon" }, tc = {
  key: 4,
  class: "crm-state full error",
  role: "alert"
}, ac = { class: "crm-content" }, nc = {
  key: 2,
  class: "crm-state full",
  "data-test": "unresolved-record"
}, lc = {
  key: 5,
  class: "crm-state full",
  "data-test": "unknown-object"
}, sc = {
  key: 6,
  class: "crm-state full"
}, rc = 300, oc = 2e3, ic = 3e4, cc = /* @__PURE__ */ ie({
  __name: "CrmSurface",
  setup(e) {
    const o = Wa(), t = Ka(), r = E(null), s = E(!0), i = E(""), b = E(!1), j = E(!1), N = E(!0), y = E(null), w = E(""), p = E(0);
    let m, C = null, $, g = 0, L = Date.now();
    function W(G) {
      return G ? JSON.stringify([G.crm_id, G.workspace_label, G.can_write, G.objects, G.attributes, G.pipelines, G.views]) : "";
    }
    async function F() {
      const G = g;
      try {
        const D = await Jt(be.value);
        if (G !== g) return;
        if (Xt(D)) {
          b.value = !0, j.value = D.can_create, r.value = null, m?.();
          return;
        }
        if (W(D) === W(r.value)) return;
        r.value = D, N.value = D.can_write;
      } catch {
      }
    }
    async function q() {
      const G = g, D = r.value?.crm_id;
      if (!D) return;
      try {
        await Sn(D);
      } catch {
        return;
      }
      if (G !== g) return;
      p.value++;
      const ee = Date.now();
      ee - L < ic || (L = ee, F());
    }
    const A = Un(() => {
      q();
    }, { quietMs: rc, maxWaitMs: oc }), M = /* @__PURE__ */ new Set(["review", "model"]), k = E(null);
    me(() => o.value?.route, (G) => {
      const D = String(G ?? "").replace(/^\/+|\/+$/g, "");
      C && D !== C || (k.value = D, C = null);
    });
    const O = h(() => {
      const G = String(k.value ?? o.value?.route ?? "").replace(/^\/+|\/+$/g, "");
      return G === o.value?.entryId ? "" : G;
    }), J = h(() => O.value.split("/").filter(Boolean)), Q = h(() => M.has(J.value[0]) ? J.value[0] : "records"), I = h(() => Q.value === "records" ? J.value[0] ?? "" : ""), V = h(() => {
      const G = r.value?.objects || [];
      return Q.value !== "records" || I.value === "" ? G[0] : G.find((D) => D.type === I.value);
    }), S = h(() => I.value !== "" && (r.value?.objects || []).length > 0 && !V.value ? I.value : ""), B = h(() => V.value !== void 0 && V.value.type === I.value ? Cn(J.value) : { kind: "none" }), Y = h(() => B.value.kind === "record" ? B.value.recordId : void 0), _ = h(() => B.value.kind === "unresolvable" ? B.value.segment : ""), K = h(() => String(o.value?.entryId || "").trim() || String(o.value?.componentId || "").trim()), be = h(() => w.value || K.value), Se = h(() => r.value?.workspace_label || "");
    function se(G) {
      const D = G.replace(/^\//, "");
      C = D, o.value?.entryId || t("navigate", { route: D }), k.value = D, $ && clearTimeout($), $ = setTimeout(() => {
        C = null;
      }, 1e3);
    }
    async function X() {
      const G = ++g;
      s.value = !0, i.value = "", y.value = null, b.value = !1, m?.(), m = void 0;
      try {
        const D = await Jt(be.value);
        if (G !== g) return;
        if (Xt(D)) {
          b.value = !0, j.value = D.can_create, r.value = null;
          return;
        }
        r.value = D, N.value = D.can_write;
        const ee = Kt(`kickside.thread.${D.crm_id}`, () => A.signal()), de = D.crm_id, st = Kt(`component.${de}`, (rt) => {
          En(rt, de)?.event === "component.deleted" && xe();
        });
        m = () => {
          ee(), st();
        };
      } catch (D) {
        if (G !== g) return;
        D instanceof jn ? (y.value = D.candidates, r.value = null) : i.value = oe(D, "CRM could not be opened.");
      } finally {
        G === g && (s.value = !1);
      }
    }
    function xe() {
      w.value = "", X();
    }
    function Ae(G) {
      w.value = G.id, X();
    }
    function lt(G) {
      G.crm_id !== r.value?.crm_id && (w.value = G.crm_id, X());
    }
    return Ue(X), aa(() => {
      g++, m?.(), A.cancel(), $ && clearTimeout($);
    }), (G, D) => (n(), l("main", {
      class: "crm-app",
      "data-route": O.value,
      "data-record-id": Y.value || ""
    }, [
      s.value ? (n(), l("div", Ki, [
        x(f(T), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        D[4] || (D[4] = H(" Opening CRM…", -1))
      ])) : b.value && j.value ? (n(), l("section", qi, [
        a("div", Yi, [
          a("span", zi, [
            x(f(T), {
              icon: "tabler:address-book",
              "aria-hidden": "true"
            })
          ]),
          D[5] || (D[5] = a("h1", null, "Create your CRM", -1)),
          D[6] || (D[6] = a("p", null, "Start with one workspace. Its objects, fields, and pipelines stay configuration-driven.", -1)),
          x(Vn, {
            mode: "initial",
            onCreated: Ae
          })
        ])
      ])) : b.value ? (n(), l("section", Gi, [
        x(Pn, {
          icon: "tabler:address-book",
          title: "No CRM workspace is available",
          hint: "An administrator can create a CRM workspace and share it with you."
        })
      ])) : y.value ? (n(), l("section", Hi, [
        a("div", Qi, [
          a("span", Ji, [
            x(f(T), {
              icon: "tabler:versions",
              "aria-hidden": "true"
            })
          ]),
          D[7] || (D[7] = a("h1", null, "Choose a workspace", -1)),
          D[8] || (D[8] = a("p", null, "You can reach more than one CRM. Pick which one to open.", -1)),
          a("div", Xi, [
            (n(!0), l(U, null, z(y.value, (ee) => (n(), l("button", {
              key: ee.crm_id,
              onClick: (de) => lt(ee)
            }, [
              a("span", ec, [
                x(f(T), {
                  icon: "tabler:address-book",
                  "aria-hidden": "true"
                })
              ]),
              a("span", null, [
                a("strong", null, d(ee.label), 1),
                a("small", null, d(ee.component_id), 1)
              ]),
              x(f(T), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ], 8, Zi))), 128))
          ])
        ])
      ])) : i.value || !r.value ? (n(), l("div", tc, [
        x(f(T), { icon: "tabler:alert-circle" }),
        a("div", null, [
          D[9] || (D[9] = a("strong", null, "CRM could not open", -1)),
          a("span", null, d(i.value || "No CRM data was returned."), 1)
        ]),
        a("button", {
          class: "crm-button",
          onClick: X
        }, "Try again")
      ])) : (n(), l(U, { key: 5 }, [
        x(Zn, {
          "crm-id": r.value.crm_id,
          objects: r.value.objects,
          "active-object": V.value?.type,
          "active-surface": Q.value,
          "workspace-label": Se.value,
          "can-write": N.value,
          revision: p.value,
          onNavigate: se
        }, null, 8, ["crm-id", "objects", "active-object", "active-surface", "workspace-label", "can-write", "revision"]),
        a("section", ac, [
          Q.value === "review" ? (n(), ne(Ui, {
            key: 0,
            "crm-id": r.value.crm_id,
            objects: r.value.objects,
            attributes: r.value.attributes,
            "can-write": N.value
          }, null, 8, ["crm-id", "objects", "attributes", "can-write"])) : Q.value === "model" ? (n(), ne(Rn, {
            key: 1,
            "crm-id": r.value.crm_id,
            initial: r.value,
            "can-write": N.value,
            "can-delete": r.value.can_delete === !0,
            onChanged: D[0] || (D[0] = (ee) => r.value = ee),
            onDeleted: xe
          }, null, 8, ["crm-id", "initial", "can-write", "can-delete"])) : V.value && _.value ? (n(), l("div", nc, [
            x(f(T), { icon: "tabler:file-off" }),
            a("div", null, [
              D[10] || (D[10] = a("strong", null, "Record not found", -1)),
              a("span", null, "This address does not name a record in " + d(V.value.label) + ".", 1)
            ]),
            a("button", {
              class: "crm-button",
              onClick: D[1] || (D[1] = (ee) => se(V.value.type))
            }, "Back to " + d(V.value.label), 1)
          ])) : V.value && Y.value ? (n(), ne(ki, {
            key: Y.value,
            "crm-id": r.value.crm_id,
            "record-id": Y.value,
            object: V.value,
            objects: r.value.objects,
            attributes: r.value.attributes,
            "can-write": N.value,
            revision: p.value,
            onBack: D[2] || (D[2] = (ee) => se(V.value.type)),
            onNavigate: se
          }, null, 8, ["crm-id", "record-id", "object", "objects", "attributes", "can-write", "revision"])) : V.value ? (n(), ne(Nr, {
            key: V.value.type,
            "crm-id": r.value.crm_id,
            object: V.value,
            objects: r.value.objects,
            attributes: r.value.attributes,
            pipelines: r.value.pipelines,
            views: r.value.views,
            "can-write": N.value,
            revision: p.value,
            onNavigate: se
          }, null, 8, ["crm-id", "object", "objects", "attributes", "pipelines", "views", "can-write", "revision"])) : S.value ? (n(), l("div", lc, [
            x(f(T), { icon: "tabler:category-off" }),
            a("div", null, [
              D[11] || (D[11] = a("strong", null, "Not found", -1)),
              a("span", null, "This CRM has nothing called “" + d(S.value) + "”.", 1)
            ]),
            r.value.objects[0] ? (n(), l("button", {
              key: 0,
              class: "crm-button",
              onClick: D[3] || (D[3] = (ee) => se(r.value.objects[0].type))
            }, "Back to " + d(r.value.objects[0].label), 1)) : R("", !0)
          ])) : (n(), l("div", sc, [
            x(f(T), { icon: "tabler:category-off" }),
            D[12] || (D[12] = a("div", null, [
              a("strong", null, "No CRM objects"),
              a("span", null, "Define objects in System settings under CRM to begin.")
            ], -1))
          ]))
        ])
      ], 64))
    ], 8, Wi));
  }
}), gc = {
  rootComponent: cc,
  plugins: [qa]
};
export {
  gc as mountConfig
};
//# sourceMappingURL=surface-mount-jzuO0Qe1.js.map

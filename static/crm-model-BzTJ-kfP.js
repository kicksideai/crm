import { api as a } from "@wippy-fe/proxy";
function c(r, t) {
  if (r && typeof r == "object") {
    const e = r, n = e.response?.data?.error;
    if (typeof n == "string") return n;
    if (n && typeof n == "object" && typeof n.message == "string")
      return n.message;
    if (typeof e.message == "string" && e.message) return e.message;
  }
  return t;
}
class _ extends Error {
  candidates;
  constructor(t) {
    super("Multiple CRM workspaces are available."), this.name = "CrmWorkspaceChoice", this.candidates = t;
  }
}
function E(r) {
  const t = r;
  if (t?.code !== "multiple_crm_components" || !Array.isArray(t.candidates)) return null;
  const e = [];
  for (const n of t.candidates) {
    const o = n;
    typeof o.crm_id == "string" && o.crm_id.trim() && typeof o.component_id == "string" && o.component_id.trim() && typeof o.label == "string" && o.label.trim() && e.push({ crm_id: o.crm_id.trim(), component_id: o.component_id.trim(), label: o.label.trim() });
  }
  return e.length ? e : null;
}
function F(r, t) {
  if (r?.success !== !0) throw new Error(r?.error || r?.message || t);
  if (!Object.prototype.hasOwnProperty.call(r, "data")) throw new Error(`${t} Response data is missing.`);
  return r.data;
}
function C(r) {
  if (typeof r != "object" || r === null || typeof r.record_id != "string" || typeof r.object_type != "string" || typeof r.values != "object" || r.values === null)
    throw new Error("CRM returned an invalid record.");
  return r;
}
function D(r) {
  const t = r;
  if (!t || !Array.isArray(t.rows) || !Number.isFinite(t.total) || !Number.isFinite(t.limit) || !Number.isFinite(t.offset)) throw new Error("CRM returned an invalid record page.");
  return { rows: t.rows.map(C), total: Number(t.total), limit: Number(t.limit), offset: Number(t.offset) };
}
function T(r) {
  const t = r;
  if (!t || !Array.isArray(t.rows) || !Number.isFinite(t.total) || !Number.isFinite(t.limit) || !Number.isFinite(t.offset)) throw new Error("CRM returned an invalid page.");
  return { rows: t.rows, total: Number(t.total), limit: Number(t.limit), offset: Number(t.offset) };
}
function h(r) {
  return typeof r == "object" && r !== null && !Array.isArray(r);
}
function O(r) {
  return h(r) && r.success === !0 && typeof r.crm_id == "string" && typeof r.workspace_label == "string" && !!r.workspace_label.trim() && typeof r.can_write == "boolean" && Array.isArray(r.objects) && Array.isArray(r.attributes) && Array.isArray(r.pipelines) && Array.isArray(r.views);
}
function nr(r) {
  return "provisioned" in r && r.provisioned === !1;
}
async function or(r = "") {
  try {
    const t = r ? `/api/v1/workspace/crm/${encodeURIComponent(r)}` : "/api/v1/workspace/crm", { data: e } = await a.get(t);
    if (!h(e)) throw new Error("CRM returned an invalid bootstrap response.");
    if (e.success === !0 && e.provisioned === !1) {
      if (typeof e.can_create != "boolean") throw new Error("CRM returned an invalid creation capability.");
      return { success: !0, provisioned: !1, can_create: e.can_create };
    }
    if (e.success === !1) {
      const n = E(e);
      throw n ? new _(n) : new Error(typeof e.error == "string" ? e.error : "CRM could not be opened.");
    }
    if (!O(e)) throw new Error("CRM returned an invalid bootstrap response.");
    return e;
  } catch (t) {
    if (t instanceof _) throw t;
    const e = h(t) && h(t.response) ? t.response.data : void 0, n = E(e);
    throw n ? new _(n) : new Error(c(t, "CRM could not be opened."));
  }
}
async function p(r, t) {
  try {
    const { data: e } = await a.post(`/api/v1/workspace/crm/${encodeURIComponent(r)}/query`, t);
    return F(e, "CRM query failed.");
  } catch (e) {
    throw new Error(c(e, "CRM query failed."));
  }
}
async function ir(r) {
  await p(r, { kind: "current" });
}
async function sr(r, t, e = {}) {
  const n = { kind: "records", object_type: t, filters: e.filters ?? [] };
  return e.sort && (n.sort = e.sort), e.search && e.search.trim() && (n.search = e.search.trim()), typeof e.limit == "number" && (n.limit = e.limit), typeof e.offset == "number" && (n.offset = e.offset), D(await p(r, n));
}
async function ar(r, t) {
  const e = await p(r, { kind: "count", object_type: t }), n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : 0;
}
async function cr(r, t) {
  if (!t.length) return [];
  const e = await p(r, { kind: "records_by_ids", ids: t });
  if (!Array.isArray(e)) throw new Error("CRM returned an invalid record collection.");
  return e.map(C);
}
async function dr(r, t) {
  const e = await p(r, { kind: "record", record_id: t });
  return e === null ? null : C(e);
}
async function fr(r, t) {
  try {
    const { data: e } = await a.get(`/api/v1/workspace/crm/${encodeURIComponent(r)}/panels/${encodeURIComponent(t)}`), n = e;
    if (n?.success !== !0 || !Array.isArray(n.panels)) throw new Error(typeof n?.error == "string" ? n.error : "CRM record panels could not load.");
    const o = [];
    for (const s of n.panels) {
      const i = s;
      if (typeof i.tag != "string" || !i.tag.trim() || typeof i.title != "string" || !i.title.trim() || !Number.isFinite(i.order) || !Array.isArray(i.object_types) || !i.object_types.every((d) => typeof d == "string"))
        throw new Error("CRM returned an invalid record panel.");
      o.push({ tag: i.tag, title: i.title, order: Number(i.order), object_types: i.object_types });
    }
    return o;
  } catch (e) {
    throw new Error(c(e, "CRM record panels could not load."));
  }
}
async function ur(r, t, e = {}) {
  const n = { kind: "board", collection_id: t };
  typeof e.limit == "number" && (n.limit = e.limit), typeof e.offset == "number" && (n.offset = e.offset);
  const o = await p(r, n);
  if (typeof o != "object" || o === null || Array.isArray(o)) throw new Error("CRM returned an invalid board.");
  return o;
}
function lr(r, t, e = 100) {
  return p(r, { kind: "timeline", ...t ? { record_id: t } : {}, limit: e });
}
async function pr(r, t = {}) {
  return T(await p(r, { kind: "merge_reviews", ...t }));
}
async function mr(r, t) {
  try {
    const { data: e } = await a.post(`/api/v1/workspace/crm/${encodeURIComponent(r)}/apply`, { commands: t });
    if (e?.success !== !0) throw new Error(e?.error || "CRM write failed.");
  } catch (e) {
    throw new Error(c(e, "CRM write failed."));
  }
}
async function yr(r) {
  try {
    const { data: t } = await a.delete(`/api/v1/workspace/crm/${encodeURIComponent(r)}`);
    if (t?.success !== !0) throw new Error(t?.error || "The CRM could not be deleted.");
  } catch (t) {
    throw new Error(c(t, "The CRM could not be deleted."));
  }
}
function k(r) {
  const t = r, e = t?.declaration;
  if (t?.success !== !0) throw new Error(t?.error || "CRM schema request failed.");
  if (typeof t.revision != "string" && typeof t.revision != "number" || !e || !Array.isArray(e.objects) || !Array.isArray(e.attributes) || !Array.isArray(e.pipelines) || !Array.isArray(e.views))
    throw new Error("CRM returned an invalid schema response.");
  const n = Array.isArray(t.attachment_providers) ? t.attachment_providers.filter((o) => typeof o == "string") : [];
  return { revision: String(t.revision), declaration: e, attachmentProviders: n };
}
async function wr(r) {
  try {
    const { data: t } = await a.get(`/api/v1/workspace/crm/${encodeURIComponent(r)}/schema`);
    return k(t);
  } catch (t) {
    throw new Error(c(t, "CRM schema could not load."));
  }
}
async function gr(r, t, e) {
  try {
    const { data: n } = await a.post(`/api/v1/workspace/crm/${encodeURIComponent(r)}/schema`, { expected_revision: t, declaration: e });
    return k(n);
  } catch (n) {
    throw new Error(c(n, "CRM schema could not be saved."));
  }
}
const j = "crm", M = "list_views";
async function hr() {
  try {
    const { data: r } = await a.get(`/api/v1/profile?namespace=${j}&key=${M}`);
    if (r?.success !== !0) throw new Error("CRM list-view preferences could not load.");
    if (r.value === null) return {};
    if (typeof r.value != "object" || Array.isArray(r.value)) throw new Error("CRM returned invalid list-view preferences.");
    return r.value;
  } catch (r) {
    throw new Error(c(r, "CRM list-view preferences could not load."));
  }
}
async function br(r) {
  try {
    const { data: t } = await a.put("/api/v1/profile", { namespace: j, key: M, value: r });
    if (t?.success !== !0) throw new Error(t?.error || "CRM list-view preferences could not save.");
  } catch (t) {
    throw new Error(c(t, "CRM list-view preferences could not save."));
  }
}
async function _r(r, t, e) {
  try {
    const { data: n } = await a.post(`/api/v1/workspace/crm/${encodeURIComponent(r)}/config/import`, { expected_revision: t, artifact: e });
    if (n?.success !== !0) throw new Error(n?.error || "Configuration import failed.");
    if (!n.result || typeof n.result.changed != "boolean" || typeof n.result.revision != "string" || typeof n.result.source_hash != "string") throw new Error("Configuration import returned an invalid result.");
    return n.result;
  } catch (n) {
    throw new Error(c(n, "Configuration import failed."));
  }
}
async function Cr(r) {
  try {
    const { data: t } = await a.get(`/api/v1/workspace/crm/${encodeURIComponent(r)}/config/export`);
    if (t?.success !== !0) throw new Error(t?.error || "Configuration export failed.");
    if (!t.config || typeof t.config != "object") throw new Error("Configuration export is empty.");
    return t.config;
  } catch (t) {
    throw new Error(c(t, "Configuration export failed."));
  }
}
async function Rr() {
  try {
    const { data: r } = await a.get("/api/v1/settings?namespace=kickside.crm");
    if (r?.success !== !0 || !Array.isArray(r.settings)) throw new Error("CRM returned invalid settings.");
    const t = r.settings;
    return Object.fromEntries(t.map((e) => [e.key, e.value ?? e.default]));
  } catch (r) {
    throw new Error(c(r, "CRM settings could not load."));
  }
}
async function Ar(r, t) {
  try {
    const { data: e } = await a.put("/api/v1/settings", { namespace: "kickside.crm", key: r, value: t });
    if (e?.success !== !0) throw new Error(e?.error || "Setting could not be saved.");
  } catch (e) {
    throw new Error(c(e, "Setting could not be saved."));
  }
}
const b = "r~";
function N(r) {
  const t = new TextEncoder().encode(r);
  let e = "";
  for (const n of t) e += String.fromCharCode(n);
  return btoa(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function L(r) {
  if (!/^[A-Za-z0-9_-]+$/.test(r)) return;
  const t = r.replace(/-/g, "+").replace(/_/g, "/"), e = t + "=".repeat((4 - t.length % 4) % 4);
  try {
    const n = atob(e), o = Uint8Array.from(n, (s) => s.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: !0 }).decode(o);
  } catch {
    return;
  }
}
function P(r, t) {
  return `${r}/${b}${N(t)}`;
}
function x(r) {
  if (r.length !== 2 || !r[1]?.startsWith(b)) return;
  const t = r[1].slice(b.length), e = L(t);
  return e !== void 0 && N(e) === t ? e : void 0;
}
function Er(r) {
  if (r.length < 2) return { kind: "none" };
  if (r.length > 2) return { kind: "unresolvable", segment: r.slice(1).join("/") };
  const t = r[1] ?? "";
  if (t === "") return { kind: "none" };
  if (t.startsWith(b)) {
    const e = x(r);
    return e === void 0 ? { kind: "unresolvable", segment: t } : { kind: "record", recordId: e };
  }
  try {
    const e = decodeURIComponent(t);
    return e === "" ? { kind: "none" } : { kind: "record", recordId: e };
  } catch {
    return { kind: "unresolvable", segment: t };
  }
}
function kr(r) {
  return r.toLowerCase().trim().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function jr(r) {
  return l(r.type);
}
function Mr(r, t) {
  return r.filter((e) => e.object_type === t).sort((e, n) => (e.sort_order || 0) - (n.sort_order || 0));
}
function y(r) {
  return r.config?.ui || {};
}
function g(r) {
  const t = String(y(r).section ?? "").trim();
  return t === "" || t === "main" ? "main" : t === "hidden" ? "hidden" : "collapsed";
}
function Nr(r) {
  const t = Number(y(r).span);
  return t === 1 || t === 2 || t === 3 || t === 4 ? t : 2;
}
function Ir(r) {
  if (!r) return;
  const t = r.config?.target;
  if (t && ["record", "component", "principal"].includes(t.kind)) return t;
}
function I(r) {
  return r.find((t) => y(t).role === "title" && g(t) !== "hidden");
}
function Sr(r) {
  return r.filter((t) => y(t).role === "subtitle" && g(t) !== "hidden");
}
function $r(r, t) {
  return r.find((e) => e.object_type === t.type || !!t.collection && e.collection_id === t.collection);
}
function Ur(r) {
  return (r?.stages || []).map((t, e) => typeof t == "string" ? { stage_id: t, label: t, order: (e + 1) * 10 } : { ...t, label: t.label || t.stage_id });
}
function u(r) {
  return typeof r == "object" && r !== null && !Array.isArray(r);
}
function Fr(r, t) {
  return !(t?.data_type === "relation" || r == null || typeof r != "object" || Array.isArray(r) && r.every((e) => e === null || typeof e != "object"));
}
function m(r) {
  if (r == null || r === "") return "—";
  if (typeof r == "boolean") return r ? "Yes" : "No";
  if (Array.isArray(r)) {
    const t = r.map((e) => u(e) ? V(e).map((n) => n.text).join(" ") : m(e)).filter((e) => e && e !== "—");
    return t.length ? t.join(", ") : "—";
  }
  if (u(r)) {
    const t = Object.values(r).map((e) => m(e)).filter((e) => e && e !== "—");
    return t.length ? t.join(" ") : "—";
  }
  return String(r);
}
function V(r) {
  const t = [], e = (n, o, s) => {
    if (u(n))
      for (const [i, d] of Object.entries(n)) {
        const f = o ? `${o} · ${l(i)}` : l(i);
        (u(d) || Array.isArray(d)) && s < 1 ? e(d, f, s + 1) : t.push({ label: f, text: m(d) });
      }
    else Array.isArray(n) ? n.forEach((i, d) => {
      const f = o ? `${o} ${d + 1}` : String(d + 1);
      u(i) && s < 1 ? e(i, f, s + 1) : t.push({ label: f, text: m(i) });
    }) : t.push({ label: o || "Value", text: m(n) });
  };
  return e(r, "", 0), t;
}
function z(r, t) {
  if (r == null || r === "") return "—";
  if (Array.isArray(r)) return r.map((e) => u(e) ? m(e) : String(e)).join(", ");
  if (typeof r == "boolean") return r ? "Yes" : "No";
  if (typeof r == "number" && t?.data_type === "currency") {
    const e = String(t.config?.currency_code || "USD");
    try {
      return new Intl.NumberFormat(void 0, { style: "currency", currency: e, maximumFractionDigits: t.config?.precision ?? 0 }).format(r);
    } catch {
      return String(r);
    }
  }
  if ((t?.data_type === "date" || t?.data_type === "time" || t?.data_type === "datetime") && typeof r == "string") {
    if (t.data_type === "time") {
      const n = /^(\d{2}):(\d{2})(?::(\d{2}))?/.exec(r);
      if (n) {
        const o = new Date(2e3, 0, 1, Number(n[1]), Number(n[2]), Number(n[3] || 0));
        return new Intl.DateTimeFormat(void 0, { hour: "numeric", minute: "2-digit" }).format(o);
      }
    }
    const e = new Date(r);
    if (!Number.isNaN(e.getTime()))
      return t.data_type === "date" ? new Intl.DateTimeFormat(void 0, { year: "numeric", month: "short", day: "numeric" }).format(e) : new Intl.DateTimeFormat(void 0, { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(e);
  }
  return typeof r == "object" ? "" : typeof r == "string" && t?.data_type === "select" ? v(r) : typeof r == "string" && t?.data_type === "text" ? B(r) : String(r);
}
function Dr(r) {
  return String(r || "?").trim().split(/\s+/).slice(0, 2).map((t) => t[0] || "").join("").toUpperCase() || "?";
}
function l(r) {
  return r.replace(/[_-]+/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
const S = /^[A-Za-z][A-Za-z0-9_]*$/, $ = (r) => r === r.toUpperCase() || r === r.toLowerCase();
function v(r) {
  const t = String(r ?? "").trim();
  return S.test(t) && $(t) ? l(t.toLowerCase()) : t;
}
const Y = 5;
function B(r) {
  return S.test(r) ? r.includes("_") ? $(r) ? l(r.toLowerCase()) : r : r.length >= Y && r === r.toUpperCase() && !/\d/.test(r) ? l(r.toLowerCase()) : r : r;
}
const G = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, K = /^[0-9A-HJKMNP-TV-Z]{26}$/i, q = /(^\d+$)|:/;
function W(r) {
  const t = String(r ?? ""), e = t.indexOf(":");
  return e > 0 ? { type: t.slice(0, e), slug: t.slice(e + 1) } : { type: "", slug: t };
}
function R(r) {
  const { type: t, slug: e } = W(r);
  return G.test(e) || K.test(e) || q.test(e) ? t ? l(t) : e : l(e);
}
function Z(r) {
  return typeof r == "string" && /^[a-z][a-z0-9_]*:[^\s]/i.test(r) && !r.includes(" ");
}
function Tr(r) {
  return r == null ? "" : Z(r) ? R(r) : String(r);
}
function Q(r, t = []) {
  const e = I(t), n = e ? r.values?.[e.attr] : void 0;
  return n != null && String(n).trim() !== "" ? z(n, e) : R(r.record_id);
}
function Or(r, t, e = {}, n = []) {
  for (const o of r) e[o.record_id] = { name: Q(o, n.filter((s) => s.object_type === (o.object_type || t))), type: o.object_type || t };
  return e;
}
function H(r) {
  return u(r) ? ["record", "component", "principal"].includes(String(r.kind)) && typeof r.type == "string" && typeof r.id == "string" && r.id.trim() !== "" : !1;
}
function U(r) {
  return r == null || r === "" ? [] : (Array.isArray(r) ? r : [r]).filter(H);
}
function Lr(r) {
  return U(r).map((t) => t.id);
}
function Pr(r, t, e) {
  return U(r).map((n) => {
    const o = n.kind === "record" ? t?.[n.id] : void 0, s = n.label || o?.name || R(n.id);
    let i, d;
    if (n.kind === "record") i = P(n.type, n.id);
    else if (e?.route) {
      const f = e.route.split("{id}").join(encodeURIComponent(n.id)).split("{type}").join(encodeURIComponent(n.type));
      /^https?:\/\//i.test(f) ? d = f : i = f.replace(/^\/+/, "");
    }
    return { ...n, label: s, route: i, href: d };
  });
}
function w(r) {
  return r == null || r === "" ? !1 : Array.isArray(r) ? r.length > 0 : u(r) ? Object.keys(r).length > 0 : !0;
}
const J = {
  email: "contact",
  phone: "contact",
  url: "contact",
  select: "status",
  boolean: "status",
  currency: "numbers",
  number: "numbers",
  date: "dates",
  datetime: "dates",
  time: "dates"
}, X = {
  profile: "Profile",
  contact: "Contact",
  status: "Status",
  numbers: "Numbers",
  dates: "Dates"
};
function rr(r) {
  const t = String(y(r).group ?? "").trim();
  return t !== "" ? `declared:${t}` : J[r.data_type] ?? "profile";
}
function tr(r) {
  return r.startsWith("declared:") ? r.slice(9) : X[r] ?? r;
}
function A(r) {
  return r.data_type === "relation";
}
function xr(r, t, e = []) {
  const n = /* @__PURE__ */ new Map();
  for (const o of r) {
    if (A(o) || e.includes(o.attr) || !w(t[o.attr])) continue;
    const s = rr(o), i = n.get(s);
    i ? i.push(o) : n.set(s, [o]);
  }
  return [...n].map(([o, s]) => ({ key: o, label: tr(o), fields: s }));
}
function Vr(r, t, e) {
  const n = [...t, ...r.filter((o) => !w(e[o.attr]))].filter((o) => !A(o));
  return [
    ...n.filter((o) => w(e[o.attr])),
    ...n.filter((o) => !w(e[o.attr]))
  ];
}
function zr(r, t) {
  const e = r.filter((n) => g(n) !== "hidden" && w(t[n.attr]));
  return {
    relation: e.find(A),
    status: e.find((n) => n.data_type === "select")
  };
}
function vr(r) {
  const t = [], e = [], n = [];
  for (const o of r) {
    const s = g(o);
    s === "hidden" ? n.push(o) : s === "collapsed" ? e.push(o) : t.push(o);
  }
  return { reading: t, system: e, hidden: n };
}
function Yr(r) {
  const t = r.filter((o) => g(o) === "main" && y(o).list !== !1), e = I(t), n = e ? [e.attr] : [];
  for (const o of t) !n.includes(o.attr) && n.length < 6 && n.push(o.attr);
  return n;
}
function Br(r) {
  if (!r) return "";
  const t = new Date(r);
  if (Number.isNaN(t.getTime())) return r;
  const e = Math.floor((Date.now() - t.getTime()) / 1e3);
  return e < 60 ? "just now" : e < 3600 ? `${Math.floor(e / 60)}m ago` : e < 86400 ? `${Math.floor(e / 3600)}h ago` : e < 604800 ? `${Math.floor(e / 86400)}d ago` : t.toLocaleDateString(void 0, { month: "short", day: "numeric", year: t.getFullYear() !== (/* @__PURE__ */ new Date()).getFullYear() ? "numeric" : void 0 });
}
function Gr(r) {
  if (!r) return "";
  const t = new Date(r);
  return Number.isNaN(t.getTime()) ? r : new Intl.DateTimeFormat(void 0, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(t);
}
function Kr(r) {
  return `${r}:${crypto.randomUUID()}`;
}
export {
  Rr as $,
  sr as A,
  lr as B,
  ur as C,
  cr as D,
  Kr as E,
  mr as F,
  kr as G,
  hr as H,
  Or as I,
  Lr as J,
  br as K,
  u as L,
  vr as M,
  xr as N,
  Vr as O,
  Br as P,
  Tr as Q,
  zr as R,
  w as S,
  dr as T,
  fr as U,
  g as V,
  Er as W,
  nr as X,
  _ as Y,
  ir as Z,
  wr as _,
  R as a,
  Ar as a0,
  yr as a1,
  _r as a2,
  Cr as a3,
  gr as a4,
  or as b,
  ar as c,
  Q as d,
  c as e,
  Ir as f,
  Pr as g,
  l as h,
  z as i,
  Fr as j,
  v as k,
  y as l,
  pr as m,
  Nr as n,
  Mr as o,
  Sr as p,
  $r as q,
  U as r,
  V as s,
  I as t,
  Yr as u,
  jr as v,
  P as w,
  Dr as x,
  Ur as y,
  Gr as z
};
//# sourceMappingURL=crm-model-BzTJ-kfP.js.map

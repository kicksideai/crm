import { api as u } from "@wippy-fe/proxy";
function f(t, r) {
  if (t && typeof t == "object") {
    const e = t, n = e.response?.data?.error;
    if (typeof n == "string") return n;
    if (n && typeof n == "object" && typeof n.message == "string")
      return n.message;
    if (typeof e.message == "string" && e.message) return e.message;
  }
  return r;
}
const R = "r~";
function O(t) {
  const r = new TextEncoder().encode(t);
  let e = "";
  for (const n of r) e += String.fromCharCode(n);
  return btoa(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function Y(t) {
  if (!/^[A-Za-z0-9_-]+$/.test(t)) return;
  const r = t.replace(/-/g, "+").replace(/_/g, "/"), e = r + "=".repeat((4 - r.length % 4) % 4);
  try {
    const n = atob(e), o = Uint8Array.from(n, (s) => s.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: !0 }).decode(o);
  } catch {
    return;
  }
}
function G(t, r) {
  return `${t}/${R}${O(r)}`;
}
function K(t) {
  if (t.length !== 2 || !t[1]?.startsWith(R)) return;
  const r = t[1].slice(R.length), e = Y(r);
  return e !== void 0 && O(e) === r ? e : void 0;
}
function kt(t) {
  if (t.length < 2) return { kind: "none" };
  if (t.length > 2) return { kind: "unresolvable", segment: t.slice(1).join("/") };
  const r = t[1] ?? "";
  if (r === "") return { kind: "none" };
  if (r.startsWith(R)) {
    const e = K(t);
    return e === void 0 ? { kind: "unresolvable", segment: r } : { kind: "record", recordId: e };
  }
  try {
    const e = decodeURIComponent(r);
    return e === "" ? { kind: "none" } : { kind: "record", recordId: e };
  } catch {
    return { kind: "unresolvable", segment: r };
  }
}
function j(t) {
  return t.toLowerCase().trim().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function Mt(t) {
  return l(t.type);
}
function jt(t, r) {
  const e = (n) => n.sort_order ?? Number.POSITIVE_INFINITY;
  return t.filter((n) => n.object_type === r).sort((n, o) => e(n) === e(o) ? 0 : e(n) - e(o));
}
function b(t) {
  return t.config?.ui || {};
}
function N(t) {
  const r = String(b(t).section ?? "").trim();
  return r === "" || r === "main" ? "main" : r === "hidden" ? "hidden" : "collapsed";
}
function It(t) {
  const r = Number(b(t).span);
  return r === 1 || r === 2 || r === 3 || r === 4 ? r : 2;
}
function vt(t) {
  if (!t) return;
  const r = t.config?.target;
  if (r && ["record", "component", "principal"].includes(r.kind)) return r;
}
function W(t) {
  return t.find((r) => b(r).role === "title" && N(r) !== "hidden");
}
function Ft(t) {
  return t.filter((r) => b(r).role === "subtitle" && N(r) !== "hidden");
}
function $t(t, r) {
  return t.find((e) => e.object_type === r.type || !!r.collection && e.collection_id === r.collection);
}
function Lt(t) {
  return (t?.stages || []).map((r, e) => typeof r == "string" ? { stage_id: r, label: r, order: (e + 1) * 10 } : { ...r, label: r.label || r.stage_id });
}
function p(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ot(t, r) {
  return !(r?.data_type === "relation" || t == null || typeof t != "object" || Array.isArray(t) && t.every((e) => e === null || typeof e != "object"));
}
function w(t) {
  if (t == null || t === "") return "—";
  if (typeof t == "boolean") return t ? "Yes" : "No";
  if (Array.isArray(t)) {
    const r = t.map((e) => p(e) ? Z(e).map((n) => n.text).join(" ") : w(e)).filter((e) => e && e !== "—");
    return r.length ? r.join(", ") : "—";
  }
  if (p(t)) {
    const r = Object.values(t).map((e) => w(e)).filter((e) => e && e !== "—");
    return r.length ? r.join(" ") : "—";
  }
  return String(t);
}
function Z(t) {
  const r = [], e = (n, o, s) => {
    if (p(n))
      for (const [i, a] of Object.entries(n)) {
        const c = o ? `${o} · ${l(i)}` : l(i);
        (p(a) || Array.isArray(a)) && s < 1 ? e(a, c, s + 1) : r.push({ label: c, text: w(a) });
      }
    else Array.isArray(n) ? n.forEach((i, a) => {
      const c = o ? `${o} ${a + 1}` : String(a + 1);
      p(i) && s < 1 ? e(i, c, s + 1) : r.push({ label: c, text: w(i) });
    }) : r.push({ label: o || "Value", text: w(n) });
  };
  return e(t, "", 0), r;
}
function Q(t, r) {
  if (t == null || t === "") return "—";
  if (Array.isArray(t)) return t.map((e) => p(e) ? w(e) : String(e)).join(", ");
  if (typeof t == "boolean") return t ? "Yes" : "No";
  if (typeof t == "number" && r?.data_type === "currency") {
    const e = String(r.config?.currency_code || "USD");
    try {
      return new Intl.NumberFormat(void 0, { style: "currency", currency: e, maximumFractionDigits: r.config?.precision ?? 0 }).format(t);
    } catch {
      return String(t);
    }
  }
  if ((r?.data_type === "date" || r?.data_type === "time" || r?.data_type === "datetime") && typeof t == "string") {
    if (r.data_type === "time") {
      const n = /^(\d{2}):(\d{2})(?::(\d{2}))?/.exec(t);
      if (n) {
        const o = new Date(2e3, 0, 1, Number(n[1]), Number(n[2]), Number(n[3] || 0));
        return new Intl.DateTimeFormat(void 0, { hour: "numeric", minute: "2-digit" }).format(o);
      }
    }
    const e = new Date(t);
    if (!Number.isNaN(e.getTime()))
      return r.data_type === "date" ? new Intl.DateTimeFormat(void 0, { year: "numeric", month: "short", day: "numeric" }).format(e) : new Intl.DateTimeFormat(void 0, { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(e);
  }
  return typeof t == "object" ? "" : typeof t == "string" && r?.data_type === "select" ? U(t) : typeof t == "string" && r?.data_type === "text" ? X(t) : String(t);
}
function xt(t) {
  return String(t || "?").trim().split(/\s+/).slice(0, 2).map((r) => r[0] || "").join("").toUpperCase() || "?";
}
function l(t) {
  return t.replace(/[_-]+/g, " ").replace(/\b\w/g, (r) => r.toUpperCase());
}
const x = /^[A-Za-z][A-Za-z0-9_]*$/, T = (t) => t === t.toUpperCase() || t === t.toLowerCase();
function U(t) {
  const r = String(t ?? "").trim();
  return x.test(r) && T(r) ? l(r.toLowerCase()) : r;
}
const H = 5;
function X(t) {
  return x.test(t) ? t.includes("_") ? T(t) ? l(t.toLowerCase()) : t : t.length >= H && t === t.toUpperCase() && !/\d/.test(t) ? l(t.toLowerCase()) : t : t;
}
const J = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, tt = /^[0-9A-HJKMNP-TV-Z]{26}$/i, rt = /(^\d+$)|:/;
function et(t) {
  const r = String(t ?? ""), e = r.indexOf(":");
  return e > 0 ? { type: r.slice(0, e), slug: r.slice(e + 1) } : { type: "", slug: r };
}
function S(t) {
  const { type: r, slug: e } = et(t);
  return J.test(e) || tt.test(e) || rt.test(e) ? r ? l(r) : e : l(e);
}
function nt(t) {
  return typeof t == "string" && /^[a-z][a-z0-9_]*:[^\s]/i.test(t) && !t.includes(" ");
}
function Tt(t) {
  return t == null ? "" : nt(t) ? S(t) : String(t);
}
function ot(t, r = []) {
  const e = W(r), n = e ? t.values?.[e.attr] : void 0;
  return n != null && String(n).trim() !== "" ? Q(n, e) : S(t.record_id);
}
function Ut(t, r, e = {}, n = []) {
  for (const o of t) e[o.record_id] = { name: ot(o, n.filter((s) => s.object_type === (o.object_type || r))), type: o.object_type || r };
  return e;
}
function it(t) {
  return p(t) ? ["record", "component", "principal"].includes(String(t.kind)) && typeof t.type == "string" && typeof t.id == "string" && t.id.trim() !== "" : !1;
}
function P(t) {
  return t == null || t === "" ? [] : (Array.isArray(t) ? t : [t]).filter(it);
}
function Pt(t) {
  return P(t).map((r) => r.id);
}
function Dt(t, r, e) {
  return P(t).map((n) => {
    const o = n.kind === "record" ? r?.[n.id] : void 0, s = n.label || o?.name || S(n.id);
    let i, a;
    if (n.kind === "record") i = G(n.type, n.id);
    else if (e?.route) {
      const c = e.route.split("{id}").join(encodeURIComponent(n.id)).split("{type}").join(encodeURIComponent(n.type));
      /^https?:\/\//i.test(c) ? a = c : i = c.replace(/^\/+/, "");
    }
    return { ...n, label: s, route: i, href: a };
  });
}
function h(t) {
  return t == null || t === "" ? !1 : Array.isArray(t) ? t.length > 0 : p(t) ? Object.keys(t).length > 0 : !0;
}
const st = {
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
}, at = {
  profile: "Profile",
  contact: "Contact",
  status: "Status",
  numbers: "Numbers",
  dates: "Dates"
};
function ct(t) {
  const r = String(b(t).group ?? "").trim();
  return r !== "" ? `declared:${r}` : st[t.data_type] ?? "profile";
}
function ut(t) {
  return t.startsWith("declared:") ? t.slice(9) : at[t] ?? t;
}
function I(t) {
  return t.data_type === "relation";
}
function qt(t, r, e = []) {
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    if (I(o) || e.includes(o.attr) || !h(r[o.attr])) continue;
    const s = ct(o), i = n.get(s);
    i ? i.push(o) : n.set(s, [o]);
  }
  return [...n].map(([o, s]) => ({ key: o, label: ut(o), fields: s }));
}
function Vt(t, r, e) {
  const n = [...r, ...t.filter((o) => !h(e[o.attr]))].filter((o) => !I(o));
  return [
    ...n.filter((o) => h(e[o.attr])),
    ...n.filter((o) => !h(e[o.attr]))
  ];
}
function zt(t, r) {
  const e = t.filter((n) => N(n) !== "hidden" && h(r[n.attr]));
  return {
    relation: e.find(I),
    status: e.find((n) => n.data_type === "select")
  };
}
function Bt(t) {
  const r = [], e = [], n = [];
  for (const o of t) {
    const s = N(o);
    s === "hidden" ? n.push(o) : s === "collapsed" ? e.push(o) : r.push(o);
  }
  return { reading: r, system: e, hidden: n };
}
function Yt(t) {
  if (!t) return "";
  const r = new Date(t);
  if (Number.isNaN(r.getTime())) return t;
  const e = Math.floor((Date.now() - r.getTime()) / 1e3);
  return e < -60 ? ft(t) : e < 60 ? "just now" : e < 3600 ? `${Math.floor(e / 60)}m ago` : e < 86400 ? `${Math.floor(e / 3600)}h ago` : e < 604800 ? `${Math.floor(e / 86400)}d ago` : r.toLocaleDateString(void 0, { month: "short", day: "numeric", year: r.getFullYear() !== (/* @__PURE__ */ new Date()).getFullYear() ? "numeric" : void 0 });
}
function ft(t) {
  if (!t) return "";
  const r = new Date(t);
  return Number.isNaN(r.getTime()) ? t : new Intl.DateTimeFormat(void 0, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(r);
}
function Gt(t) {
  return `${t}:${crypto.randomUUID()}`;
}
function Kt(t, r, e) {
  const n = r.toLowerCase().split(/\s+/).filter(Boolean), o = (i) => n.some((a) => {
    for (let c = i.indexOf(a); c >= 0; c = i.indexOf(a, c + 1)) if (c === 0 || !/[\p{L}\p{N}]/u.test(i[c - 1])) return !0;
    return !1;
  }), s = new Map((e?.config?.choices || []).filter(p).map((i) => [String(i.value ?? ""), String(i.label ?? "")]));
  return (Array.isArray(t) ? t : []).map(String).filter((i) => o(i.toLowerCase()) || o((s.get(i) || "").toLowerCase())).map((i) => s.get(i) || U(i));
}
function Wt(t, r, e = 36) {
  const n = String(t ?? "").replace(/\s+/g, " ").trim(), o = n.toLowerCase();
  for (const s of r.toLowerCase().split(/\s+/))
    if (s)
      for (let i = o.indexOf(s); i >= 0; i = o.indexOf(s, i + 1)) {
        if (i > 0 && /[\p{L}\p{N}]/u.test(o[i - 1])) continue;
        const a = i > e ? n.indexOf(" ", i - e) + 1 || i : 0, c = a > i ? i : a, _ = i + s.length + e, C = _ < n.length ? Math.max(n.lastIndexOf(" ", _), i + s.length) : n.length;
        return `${c > 0 ? "…" : ""}${n.slice(c, C)}${C < n.length ? "…" : ""}`;
      }
  return n.length > e * 2 ? `${n.slice(0, e * 2)}…` : n;
}
const g = {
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
function lt(t) {
  return !0;
}
function dt(t) {
  return t.filter(lt);
}
const m = ["is_set", "is_empty"];
function pt(t) {
  switch (t) {
    case "number":
    case "currency":
      return ["eq", "neq", "gt", "gte", "lt", "lte", "between", ...m];
    case "date":
      return ["before", "after", "between", ...m];
    case "boolean":
      return ["eq", ...m];
    case "select":
      return ["eq", "any_of", "neq", ...m];
    case "multi_select":
      return ["any_of", "eq", ...m];
    case "relation":
      return ["eq", ...m];
    default:
      return ["contains", "eq", "neq", ...m];
  }
}
function yt(t) {
  return pt(t)[0];
}
function D(t, r) {
  return t.find((e) => e.attr === r);
}
let $ = 0;
function q() {
  return $ += 1, `fc_${$}_${Math.random().toString(36).slice(2, 8)}`;
}
function v(t, r) {
  return g[r].arity === "list" ? [] : t === "boolean" ? !0 : "";
}
function Zt(t) {
  const r = yt(t.data_type);
  return { id: q(), attr: t.attr, op: r, value: v(t.data_type, r) };
}
function Qt(t, r, e) {
  const n = e?.data_type || "text";
  return { ...t, op: r, value: v(n, r), value2: void 0 };
}
function k(t) {
  return t == null ? !1 : typeof t == "string" ? t.trim() !== "" : Array.isArray(t) ? t.length > 0 : !0;
}
function mt(t) {
  const r = g[t.op]?.arity;
  return !t.attr || !r ? !1 : r === "none" ? !0 : r === "list" ? Array.isArray(t.value) && t.value.length > 0 : r === "two" ? k(t.value) && k(t.value2) : k(t.value);
}
function d(t, r) {
  if (t == null) return "";
  if (r === "number" || r === "currency") {
    const e = typeof t == "number" ? t : Number(String(t));
    return Number.isFinite(e) ? e : "";
  }
  return r === "boolean" ? typeof t == "boolean" ? t : String(t) === "true" : t;
}
function wt(t) {
  return t === null || ["string", "number", "boolean"].includes(typeof t);
}
function Ht(t, r) {
  const e = [];
  for (const n of t) {
    if (!mt(n)) continue;
    const o = D(r, n.attr)?.data_type || "text", s = g[n.op].arity;
    if (s === "none") {
      e.push({ attr: n.attr, op: n.op, value: null });
      continue;
    }
    if (s === "two") {
      e.push({ attr: n.attr, op: n.op, value: [d(n.value, o), d(n.value2, o)] });
      continue;
    }
    if (s === "list") {
      const i = Array.isArray(n.value) ? n.value : [n.value];
      e.push({ attr: n.attr, op: n.op, value: i.map((a) => d(a, o)) });
      continue;
    }
    e.push({ attr: n.attr, op: n.op, value: d(n.value, o) });
  }
  return e;
}
function gt(t) {
  return t.flatMap(({ attr: r, op: e, value: n }) => e === "any_of" ? [{ attr: r, op: "in_list", value: n }] : e === "is_empty" ? [{ attr: r, op: "is_null", value: !0 }] : e === "is_set" ? [{ attr: r, op: "is_null", value: !1 }] : e === "before" ? [{ attr: r, op: "lt", value: n }] : e === "after" ? [{ attr: r, op: "gt", value: n }] : e === "between" && Array.isArray(n) ? [{ attr: r, op: "gte", value: n[0] }, { attr: r, op: "lte", value: n[1] }] : [{ attr: r, op: e, value: n }]);
}
function ht(t) {
  return t.op === "in_list" ? { ...t, op: "any_of" } : t.op === "is_null" ? { ...t, op: t.value === !1 ? "is_set" : "is_empty", value: null } : t;
}
function Xt(t, r) {
  if (!Array.isArray(t)) return [];
  const e = [];
  for (const n of t) {
    if (!n || typeof n.attr != "string" || typeof n.op != "string") throw new Error("Invalid saved-view filter");
    const o = ht(n), s = o.op;
    if (!g[s]) throw new Error("Unknown saved-view filter operator: " + o.op);
    const i = D(r, o.attr)?.data_type || "text", a = g[s].arity, c = { id: q(), attr: o.attr, op: s, value: v(i, s) };
    if (a === "two" && Array.isArray(o.value))
      c.value = d(o.value[0], i), c.value2 = d(o.value[1], i);
    else if (a === "list") {
      if (!Array.isArray(o.value)) throw new Error("Saved-view list filter requires an array");
      const _ = o.value;
      c.value = _.map((C) => d(C, i)).filter(wt);
    } else a === "one" && (c.value = d(o.value, i));
    e.push(c);
  }
  return e;
}
function bt(t, r) {
  const e = t.toLowerCase();
  return dt(r).find(
    (n) => n.attr.toLowerCase() === e || j(n.label || "") === e || (n.label || "").toLowerCase() === e || l(n.attr).toLowerCase() === e
  );
}
const _t = ["text", "email", "phone", "url"];
function Ct(t, r) {
  if (_t.includes(t.data_type)) return { attr: t.attr, op: "contains", value: r };
  const e = (t.config?.choices || []).find((n) => typeof n == "string" && (n.toLowerCase() === r.toLowerCase() || j(n) === j(r)));
  return { attr: t.attr, op: "eq", value: e ?? d(r, t.data_type) };
}
function Jt(t, r) {
  const e = [], n = [];
  for (const o of String(t || "").split(/\s+/)) {
    if (!o) continue;
    const s = /^([A-Za-z][\w]*):(.+)$/.exec(o), i = s ? bt(s[1], r) : void 0;
    s && i ? e.push(Ct(i, s[2])) : n.push(o);
  }
  return { filters: e, text: n.join(" ") };
}
function A(t, r) {
  return t == null || t === "" ? "" : typeof t == "boolean" ? t ? "Yes" : "No" : r?.data_type === "relation" ? S(String(t)) : String(t);
}
function tr(t, r) {
  const e = g[t.op], n = r?.label || l(t.attr);
  return e ? e.arity === "none" ? { field: n, op: e.label, value: "" } : e.arity === "two" ? { field: n, op: e.label, value: `${A(t.value, r)} – ${A(t.value2, r)}` } : e.arity === "list" ? { field: n, op: e.label, value: (Array.isArray(t.value) ? t.value : []).map((o) => A(o, r)).join(", ") } : { field: n, op: e.label, value: A(t.value, r) } : { field: n, op: t.op, value: "" };
}
class M extends Error {
  candidates;
  constructor(r) {
    super("Multiple CRM workspaces are available."), this.name = "CrmWorkspaceChoice", this.candidates = r;
  }
}
function L(t) {
  const r = t;
  if (r?.code !== "multiple_crm_components" || !Array.isArray(r.candidates)) return null;
  const e = [];
  for (const n of r.candidates) {
    const o = n;
    typeof o.crm_id == "string" && o.crm_id.trim() && typeof o.component_id == "string" && o.component_id.trim() && typeof o.label == "string" && o.label.trim() && e.push({ crm_id: o.crm_id.trim(), component_id: o.component_id.trim(), label: o.label.trim() });
  }
  return e.length ? e : null;
}
function At(t, r) {
  if (t?.success !== !0) throw new Error(t?.error || t?.message || r);
  if (!Object.prototype.hasOwnProperty.call(t, "data")) throw new Error(`${r} Response data is missing.`);
  return t.data;
}
function F(t) {
  if (typeof t != "object" || t === null || typeof t.record_id != "string" || typeof t.object_type != "string" || typeof t.values != "object" || t.values === null)
    throw new Error("CRM returned an invalid record.");
  return t;
}
function Et(t) {
  const r = t;
  if (!r || !Array.isArray(r.rows) || !Number.isFinite(r.total) || !Number.isFinite(r.limit) || !Number.isFinite(r.offset)) throw new Error("CRM returned an invalid record page.");
  return { rows: r.rows.map(F), total: Number(r.total), limit: Number(r.limit), offset: Number(r.offset) };
}
function Rt(t) {
  const r = t;
  if (!r || !Array.isArray(r.rows) || !Number.isFinite(r.total) || !Number.isFinite(r.limit) || !Number.isFinite(r.offset)) throw new Error("CRM returned an invalid page.");
  return { rows: r.rows, total: Number(r.total), limit: Number(r.limit), offset: Number(r.offset) };
}
function E(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Nt(t) {
  return E(t) && t.success === !0 && typeof t.crm_id == "string" && typeof t.workspace_label == "string" && !!t.workspace_label.trim() && typeof t.can_write == "boolean" && Array.isArray(t.objects) && Array.isArray(t.attributes) && Array.isArray(t.pipelines) && Array.isArray(t.views);
}
function rr(t) {
  return "provisioned" in t && t.provisioned === !1;
}
async function er(t = "") {
  try {
    const r = t ? `/api/v1/workspace/crm/${encodeURIComponent(t)}` : "/api/v1/workspace/crm", { data: e } = await u.get(r);
    if (!E(e)) throw new Error("CRM returned an invalid bootstrap response.");
    if (e.success === !0 && e.provisioned === !1) {
      if (typeof e.can_create != "boolean") throw new Error("CRM returned an invalid creation capability.");
      return { success: !0, provisioned: !1, can_create: e.can_create };
    }
    if (e.success === !1) {
      const n = L(e);
      throw n ? new M(n) : new Error(typeof e.error == "string" ? e.error : "CRM could not be opened.");
    }
    if (!Nt(e)) throw new Error("CRM returned an invalid bootstrap response.");
    return e;
  } catch (r) {
    if (r instanceof M) throw r;
    const e = E(r) && E(r.response) ? r.response.data : void 0, n = L(e);
    throw n ? new M(n) : new Error(f(r, "CRM could not be opened."));
  }
}
async function y(t, r) {
  try {
    const { data: e } = await u.post(`/api/v1/workspace/crm/${encodeURIComponent(t)}/query`, r);
    return At(e, "CRM query failed.");
  } catch (e) {
    throw new Error(f(e, "CRM query failed."));
  }
}
async function nr(t) {
  await y(t, { kind: "current" });
}
async function or(t, r, e = {}) {
  const n = { kind: "records", object_type: r, filters: gt(e.filters ?? []) };
  return e.sort && (n.sort = e.sort), e.search && e.search.trim() && (n.search = e.search.trim()), e.lastActivity && (n.last_activity = !0), typeof e.limit == "number" && (n.limit = e.limit), typeof e.offset == "number" && (n.offset = e.offset), Et(await y(t, n));
}
async function ir(t, r) {
  const e = await y(t, { kind: "count", object_type: r }), n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : 0;
}
async function sr(t, r) {
  if (!r.length) return [];
  const e = await y(t, { kind: "records_by_ids", ids: r });
  if (!Array.isArray(e)) throw new Error("CRM returned an invalid record collection.");
  return e.map(F);
}
async function ar(t, r) {
  const e = await y(t, { kind: "record", record_id: r });
  return e === null ? null : F(e);
}
async function cr(t, r) {
  try {
    const { data: e } = await u.get(`/api/v1/workspace/crm/${encodeURIComponent(t)}/panels/${encodeURIComponent(r)}`), n = e;
    if (n?.success !== !0 || !Array.isArray(n.panels)) throw new Error(typeof n?.error == "string" ? n.error : "CRM record panels could not load.");
    const o = [];
    for (const s of n.panels) {
      const i = s;
      if (typeof i.tag != "string" || !i.tag.trim() || typeof i.title != "string" || !i.title.trim() || !Number.isFinite(i.order) || !Array.isArray(i.object_types) || !i.object_types.every((a) => typeof a == "string"))
        throw new Error("CRM returned an invalid record panel.");
      o.push({ tag: i.tag, title: i.title, order: Number(i.order), object_types: i.object_types });
    }
    return o;
  } catch (e) {
    throw new Error(f(e, "CRM record panels could not load."));
  }
}
async function ur(t, r, e = {}) {
  const n = { kind: "board", collection_id: r };
  typeof e.limit == "number" && (n.limit = e.limit), typeof e.offset == "number" && (n.offset = e.offset);
  const o = await y(t, n);
  if (typeof o != "object" || o === null || Array.isArray(o)) throw new Error("CRM returned an invalid board.");
  return o;
}
function fr(t, r, e = 100) {
  return y(t, { kind: "timeline", ...r ? { record_id: r } : {}, limit: e });
}
async function lr(t, r = {}) {
  return Rt(await y(t, { kind: "merge_reviews", ...r }));
}
async function dr(t, r) {
  try {
    const { data: e } = await u.post(`/api/v1/workspace/crm/${encodeURIComponent(t)}/apply`, { commands: r });
    if (e?.success !== !0) throw new Error(e?.error || "CRM write failed.");
  } catch (e) {
    throw new Error(f(e, "CRM write failed."));
  }
}
async function pr(t) {
  try {
    const { data: r } = await u.delete(`/api/v1/workspace/crm/${encodeURIComponent(t)}`);
    if (r?.success !== !0) throw new Error(r?.error || "The CRM could not be deleted.");
  } catch (r) {
    throw new Error(f(r, "The CRM could not be deleted."));
  }
}
function V(t) {
  const r = t, e = r?.declaration;
  if (r?.success !== !0) throw new Error(r?.error || "CRM schema request failed.");
  if (typeof r.revision != "string" && typeof r.revision != "number" || !e || !Array.isArray(e.objects) || !Array.isArray(e.attributes) || !Array.isArray(e.pipelines) || !Array.isArray(e.views))
    throw new Error("CRM returned an invalid schema response.");
  const n = Array.isArray(r.attachment_providers) ? r.attachment_providers.filter((o) => typeof o == "string") : [];
  return { revision: String(r.revision), declaration: e, attachmentProviders: n };
}
async function yr(t) {
  try {
    const { data: r } = await u.get(`/api/v1/workspace/crm/${encodeURIComponent(t)}/schema`);
    return V(r);
  } catch (r) {
    throw new Error(f(r, "CRM schema could not load."));
  }
}
async function mr(t, r, e) {
  try {
    const { data: n } = await u.post(`/api/v1/workspace/crm/${encodeURIComponent(t)}/schema`, { expected_revision: r, declaration: e });
    return V(n);
  } catch (n) {
    throw new Error(f(n, "CRM schema could not be saved."));
  }
}
const z = "crm", B = "list_views";
async function wr() {
  try {
    const { data: t } = await u.get(`/api/v1/profile?namespace=${z}&key=${B}`);
    if (t?.success !== !0) throw new Error("CRM list-view preferences could not load.");
    if (t.value === null) return {};
    if (typeof t.value != "object" || Array.isArray(t.value)) throw new Error("CRM returned invalid list-view preferences.");
    return t.value;
  } catch (t) {
    throw new Error(f(t, "CRM list-view preferences could not load."));
  }
}
async function gr(t) {
  try {
    const { data: r } = await u.put("/api/v1/profile", { namespace: z, key: B, value: t });
    if (r?.success !== !0) throw new Error(r?.error || "CRM list-view preferences could not save.");
  } catch (r) {
    throw new Error(f(r, "CRM list-view preferences could not save."));
  }
}
async function hr(t, r, e) {
  try {
    const { data: n } = await u.post(`/api/v1/workspace/crm/${encodeURIComponent(t)}/config/import`, { expected_revision: r, artifact: e });
    if (n?.success !== !0) throw new Error(n?.error || "Configuration import failed.");
    if (!n.result || typeof n.result.changed != "boolean" || typeof n.result.revision != "string" || typeof n.result.source_hash != "string") throw new Error("Configuration import returned an invalid result.");
    return n.result;
  } catch (n) {
    throw new Error(f(n, "Configuration import failed."));
  }
}
async function br(t) {
  try {
    const { data: r } = await u.get(`/api/v1/workspace/crm/${encodeURIComponent(t)}/config/export`);
    if (r?.success !== !0) throw new Error(r?.error || "Configuration export failed.");
    if (!r.config || typeof r.config != "object") throw new Error("Configuration export is empty.");
    return r.config;
  } catch (r) {
    throw new Error(f(r, "Configuration export failed."));
  }
}
async function _r() {
  try {
    const { data: t } = await u.get("/api/v1/settings?namespace=kickside.crm");
    if (t?.success !== !0 || !Array.isArray(t.settings)) throw new Error("CRM returned invalid settings.");
    const r = t.settings;
    return Object.fromEntries(r.map((e) => [e.key, e.value ?? e.default]));
  } catch (t) {
    throw new Error(f(t, "CRM settings could not load."));
  }
}
async function Cr(t, r) {
  try {
    const { data: e } = await u.put("/api/v1/settings", { namespace: "kickside.crm", key: t, value: r });
    if (e?.success !== !0) throw new Error(e?.error || "Setting could not be saved.");
  } catch (e) {
    throw new Error(f(e, "Setting could not be saved."));
  }
}
export {
  Yt as $,
  It as A,
  Ft as B,
  Ht as C,
  $t as D,
  Mt as E,
  G as F,
  xt as G,
  ft as H,
  Kt as I,
  Wt as J,
  or as K,
  fr as L,
  ur as M,
  sr as N,
  g as O,
  Gt as P,
  dr as Q,
  Xt as R,
  wr as S,
  Ut as T,
  Pt as U,
  gr as V,
  Jt as W,
  p as X,
  Bt as Y,
  qt as Z,
  Vt as _,
  N as a,
  Tt as a0,
  zt as a1,
  h as a2,
  ar as a3,
  cr as a4,
  kt as a5,
  rr as a6,
  M as a7,
  nr as a8,
  yr as a9,
  _r as aa,
  Cr as ab,
  pr as ac,
  hr as ad,
  br as ae,
  mr as af,
  er as b,
  ir as c,
  j as d,
  f as e,
  b as f,
  ot as g,
  l as h,
  dt as i,
  mt as j,
  vt as k,
  D as l,
  lr as m,
  pt as n,
  jt as o,
  tr as p,
  Zt as q,
  P as r,
  Lt as s,
  W as t,
  Dt as u,
  Q as v,
  Qt as w,
  Ot as x,
  Z as y,
  U as z
};
//# sourceMappingURL=crm-api-CPkGlqUn.js.map

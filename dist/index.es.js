import { inject as H, computed as y, isRef as Z, provide as Me, ref as G, watch as K, defineComponent as j, mergeModels as L, useModel as A, createBlock as M, openBlock as h, unref as i, resolveDynamicComponent as _, h as re, useSlots as Te, createElementBlock as N, Fragment as P, renderSlot as Q, createVNode as x, withCtx as $, renderList as B, createTextVNode as C, toDisplayString as F, createCommentVNode as E, createSlots as Oe, onMounted as Nt, normalizeClass as Ft, withModifiers as At, normalizeProps as te, guardReactiveProps as be, mergeProps as ee, toHandlers as Et, shallowRef as Ct, createElementVNode as W, normalizeStyle as Lt } from "vue";
import { VCheckbox as we, VRow as jt, VCol as It, VAlert as st, VInput as Ne, VCard as ie, VCardItem as he, VCardTitle as ke, VCardSubtitle as rt, VBtn as D, VCardText as Ve, VAutocomplete as Ut, VCombobox as Dt, VSelect as it, VTextField as Fe, VTextarea as Rt, VForm as Pt, VSpacer as Bt, VDataTableServer as Kt, VDataTable as qt, VMenu as zt, VProgressLinear as Yt, VList as Jt, VListSubheader as Gt, VListItem as Zt, VDivider as Je, VIcon as Ht } from "vuetify/components";
import { sortOptions as Wt, filterOptions as Xt } from "model-algebra-common";
const ut = /* @__PURE__ */ new Map([
  ["integer", void 0],
  ["INT16", [-32768, 32767]],
  ["INT32", [-2147483648, 2147483647]],
  ["INT64", void 0]
]), Qt = /* @__PURE__ */ new Set(["number", "FLOAT32", "FLOAT64", "DECIMAL"]), _t = /* @__PURE__ */ new Set(["string", "STRING", "UUID", "DURATION"]), en = /* @__PURE__ */ new Set(["DATETIME", "TIMESTAMP", "TIMESTAMP_TZ"]), tn = /* @__PURE__ */ new Set(["JSON", "UNION", "object", "array"]);
function q(e) {
  const t = e.constraints;
  return t == null ? {} : Array.isArray(t) ? Object.fromEntries(t.map((n) => [n.name, n.value])) : t;
}
function Ae(e) {
  const t = q(e).enum;
  if (Array.isArray(t)) return t;
  const n = e.type === "ARRAY" ? e.parameters?.items : e, l = n?.type === "ENUM" ? n.parameters?.values : void 0;
  return Array.isArray(l) ? l : void 0;
}
function ye(e) {
  const t = e.type;
  return ut.has(t) ? "integer" : Qt.has(t) ? "number" : _t.has(t) ? "text" : t === "TEXT" ? "longText" : t === "boolean" || t === "BOOLEAN" ? "boolean" : t === "ENUM" ? "enum" : t === "date" || t === "DATE" ? "date" : t === "TIME" ? "time" : en.has(t) ? "datetime" : t === "OBJECT" ? "object" : tn.has(t) ? "json" : "unsupported";
}
function z(e) {
  if (e.type === "ARRAY") {
    if (Ae(e) !== void 0) return "multiEnum";
    const t = e.parameters?.items, n = t !== void 0 ? ye(t) : "json";
    return n === "text" ? "tags" : n === "object" ? "objectList" : "json";
  }
  return q(e).enum !== void 0 && ye(e) === "text" ? "enum" : ye(e);
}
function Ee(e) {
  const t = q(e), n = t.foreignKey ?? t.foreign_key;
  if (typeof n?.ref == "string")
    return { ref: n.ref, field: typeof n.field == "string" ? n.field : "id" };
}
function nn(e) {
  const t = e.type === "ARRAY" ? e.parameters?.items : e, n = t?.type === "OBJECT" ? t.parameters?.ref : void 0;
  return typeof n == "string" ? n : void 0;
}
function U(e) {
  return e.label ?? dt(e.name);
}
function dt(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((n) => n.length > 0).map((n, l) => {
    const o = n.length > 1 && n === n.toUpperCase() ? n : n.toLowerCase();
    return l === 0 ? o[0].toUpperCase() + o.slice(1) : o;
  }).join(" ");
}
function me(e) {
  const t = q(e);
  return t.nullable === !1 || t.required === !0;
}
function ct(e, t) {
  return !(t === "create" && q(e).identity !== void 0);
}
function ln(e, t) {
  if (t === "view" || z(e) === "unsupported") return !1;
  const n = q(e);
  return n.identity === "always" ? !1 : !(t === "edit" && (n.primaryKey === !0 || n.identity !== void 0));
}
function mt(e, t, n = []) {
  const l = new Map(e.fields.map((a) => [a.name, a]));
  return (t === void 0 ? e.fields : t.map((a) => {
    const r = l.get(a);
    if (r === void 0)
      throw new Error(`Model ${e.metadata.name} has no field ${a}`);
    return r;
  })).filter((a) => !n.includes(a.name));
}
function an(e) {
  const t = e.fields.find((l) => q(l).primaryKey === !0);
  if (t !== void 0) return t.name;
  const n = e.constraints?.find((l) => l.type === "primaryKey");
  return n?.fields?.length === 1 ? n.fields[0] : void 0;
}
function Ce(e) {
  return Object.fromEntries(e.fields.map((t) => {
    const n = q(t).default, l = n !== null && typeof n == "object" && "value" in n ? n.value : null;
    return [t.name, l];
  }));
}
const ne = (e, t = 2) => String(e).padStart(t, "0"), Ge = (e) => `${e.getFullYear()}-${ne(e.getMonth() + 1)}-${ne(e.getDate())}`, Ze = (e) => `${ne(e.getHours())}:${ne(e.getMinutes())}:${ne(e.getSeconds())}`;
function He(e) {
  if (e instanceof Date) return e;
  if (typeof e == "string" && /(Z|[+-]\d\d:?\d\d)$/.test(e)) return new Date(e);
}
function ae(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function We(e, t) {
  const n = z(e);
  switch (n) {
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t : [];
    case "boolean":
    case "enum":
    case "unsupported":
      return t ?? null;
  }
  if (t == null) return "";
  switch (n) {
    case "date": {
      const l = He(t);
      return l !== void 0 ? Ge(l) : String(t).slice(0, 10);
    }
    case "time":
      return t instanceof Date ? Ze(t) : String(t);
    case "datetime": {
      const l = He(t);
      return l !== void 0 ? `${Ge(l)}T${Ze(l)}` : String(t).replace(" ", "T").slice(0, 19);
    }
    case "json":
    case "object":
    case "objectList":
      return JSON.stringify(t, null, 2);
    default:
      return String(t);
  }
}
function $e(e, t) {
  const n = z(e);
  if (n === "multiEnum" || n === "tags")
    return { ok: !0, value: Array.isArray(t) ? t : [] };
  if (ae(t)) return { ok: !0, value: null };
  switch (n) {
    case "integer":
    case "number": {
      const l = typeof t == "number" ? t : Number(String(t).trim());
      return Number.isFinite(l) ? { ok: !0, value: l } : { ok: !1, error: "number" };
    }
    case "datetime": {
      if (e.type !== "TIMESTAMP_TZ") return { ok: !0, value: t };
      const l = new Date(String(t));
      return Number.isNaN(l.getTime()) ? { ok: !1, error: "date" } : { ok: !0, value: l.toISOString() };
    }
    case "json":
    case "object":
    case "objectList":
      try {
        return { ok: !0, value: JSON.parse(String(t)) };
      } catch {
        return { ok: !1, error: "json" };
      }
    default:
      return { ok: !0, value: t };
  }
}
const on = {
  "=": "equal to",
  "!=": "different from",
  "<": "less than",
  "<=": "at most",
  ">": "greater than",
  ">=": "at least"
}, Xe = {
  required: (e) => `${e} is required`,
  number: (e) => `${e} must be a number`,
  integer: (e) => `${e} must be a whole number`,
  min: (e, t) => `${e} must be at least ${t}`,
  max: (e, t) => `${e} must be at most ${t}`,
  decimals: (e, t) => `${e} must have at most ${t} decimal places`,
  maxLength: (e, t) => `${e} must be at most ${t} characters`,
  oneOf: (e, t) => `${e} must be one of ${t.join(", ")}`,
  pattern: (e, t) => `${e} must match ${t}`,
  uuid: (e) => `${e} must be a UUID`,
  duration: (e) => `${e} must be an ISO 8601 duration, e.g. P1DT2H`,
  date: (e) => `${e} must be a valid date`,
  json: (e) => `${e} must be valid JSON`,
  check: (e, t, n) => `${e} must be ${on[t]} ${n}`
};
function Le(e) {
  return e === void 0 ? Xe : { ...Xe, ...e };
}
const sn = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, rn = /^-?P(?!$)(\d+(\.\d+)?Y)?(\d+(\.\d+)?M)?(\d+(\.\d+)?W)?(\d+(\.\d+)?D)?(T(?=\d)(\d+(\.\d+)?H)?(\d+(\.\d+)?M)?(\d+(\.\d+)?S)?)?$/;
function un(e) {
  const [t, n] = String(e).split("e"), l = t.split(".")[1]?.length ?? 0;
  return Math.max(0, l - Number(n ?? 0));
}
const dn = (e) => e instanceof Date ? !Number.isNaN(e.getTime()) : !Number.isNaN(new Date(String(e)).getTime());
function fe(e, t) {
  const n = Le(t), l = U(e), o = z(e), a = q(e), r = e.parameters ?? {}, d = [], s = (u, c) => d.push((p) => u(p) || c);
  if ((o === "integer" || o === "number") && s((u) => typeof u == "number" && Number.isFinite(u), n.number(l)), o === "integer") {
    s((c) => Number.isInteger(c), n.integer(l));
    const u = ut.get(e.type);
    u !== void 0 && (s((c) => c >= u[0], n.min(l, u[0])), s((c) => c <= u[1], n.max(l, u[1])));
  }
  if (e.type === "DECIMAL" && typeof r.scale == "number" && s((u) => un(u) <= r.scale, n.decimals(l, r.scale)), typeof a.min == "number" && s((u) => u >= a.min, n.min(l, a.min)), typeof a.max == "number" && s((u) => u <= a.max, n.max(l, a.max)), e.type === "STRING" && typeof r.length == "number" && s((u) => String(u).length <= r.length, n.maxLength(l, r.length)), e.type === "UUID" && s((u) => sn.test(String(u)), n.uuid(l)), e.type === "DURATION" && s((u) => rn.test(String(u)), n.duration(l)), typeof a.regex == "string" && e.type !== "ARRAY") {
    const u = new RegExp(a.regex);
    s((c) => u.test(String(c)), n.pattern(l, a.regex));
  }
  const m = Ae(e);
  m !== void 0 && s(
    (u) => Array.isArray(u) ? u.every((c) => m.includes(c)) : m.includes(u),
    n.oneOf(l, m)
  ), (o === "date" || o === "datetime") && s(dn, n.date(l));
  const g = me(e);
  return [(u) => {
    if (ae(u)) return g ? n.required(l) : !0;
    for (const c of d) {
      const p = c(u);
      if (p !== !0) return p;
    }
    return !0;
  }];
}
function cn(e, t) {
  const n = Le(t), l = U(e), o = fe(e, t);
  return [(a) => {
    const r = $e(e, a);
    if (!r.ok) return n[r.error](l);
    for (const d of o) {
      const s = d(r.value);
      if (s !== !0) return s;
    }
    return !0;
  }];
}
const Qe = (e) => e instanceof Date ? e.getTime() : e;
function mn(e, t, n) {
  switch (e) {
    case "=":
      return t === n;
    case "!=":
      return t !== n;
    case "<":
      return t < n;
    case "<=":
      return t <= n;
    case ">":
      return t > n;
    case ">=":
      return t >= n;
  }
}
function fn(e, t, n) {
  const l = Le(n), o = new Map(e.fields.map((d) => [d.name, d])), a = (d) => {
    const s = o.get(d);
    return s !== void 0 ? U(s) : d;
  }, r = [];
  for (const d of e.constraints ?? []) {
    if (d.type !== "check" || d.rule === void 0) continue;
    const s = d.rule, m = t[s.field], g = s.otherField !== void 0 ? t[s.otherField] : s.value;
    if (!(ae(m) || ae(g)) && !mn(s.op, Qe(m), Qe(g))) {
      const u = s.otherField !== void 0 ? a(s.otherField) : String(s.value);
      r.push(l.check(a(s.field), s.op, u));
    }
  }
  return r;
}
const _e = 60;
function et(e) {
  if (e instanceof Date) return e;
  const t = String(e), n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n !== null ? new Date(Number(n[1]), Number(n[2]) - 1, Number(n[3])) : new Date(t);
}
function Se(e, t, n) {
  if (t == null) return "";
  switch (z(e)) {
    case "integer":
    case "number": {
      if (typeof t != "number") return String(t);
      const l = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return new Intl.NumberFormat(n, typeof l == "number" ? { minimumFractionDigits: l, maximumFractionDigits: l } : { maximumFractionDigits: 20 }).format(t);
    }
    case "boolean":
      return t ? "Yes" : "No";
    case "date": {
      const l = et(t);
      return Number.isNaN(l.getTime()) ? String(t) : l.toLocaleDateString(n);
    }
    case "datetime": {
      const l = et(t);
      return Number.isNaN(l.getTime()) ? String(t) : l.toLocaleString(n);
    }
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t.join(", ") : String(t);
    case "json":
    case "object":
    case "objectList": {
      const l = JSON.stringify(t);
      return l.length > _e ? `${l.slice(0, _e - 1)}…` : l;
    }
    case "unsupported":
      return t instanceof Uint8Array ? `${t.length} bytes` : String(t);
    default:
      return String(t);
  }
}
function tt(e) {
  if (typeof e == "function") return e;
  const t = new Map(Array.isArray(e) ? e.map((n) => [n.metadata.name, n]) : Object.entries(e));
  return (n) => t.get(n);
}
const vn = { "=": "=", "!=": "≠", "<": "<", "<=": "≤", ">": ">", ">=": "≥" }, je = (e) => {
  const t = dt(e);
  return t.charAt(0).toLowerCase() + t.slice(1);
}, yn = {
  sortBy: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  clearFilters: "Clear filters",
  name: je
};
function pn(...e) {
  return Object.assign({}, yn, ...e.filter((t) => t !== void 0));
}
const ft = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function gn(e) {
  return e.fields.some((t) => t.sortable !== void 0 || t.filterable !== void 0) || e.sortings !== void 0 || e.filters !== void 0;
}
const vt = (e) => Wt(e), Ie = (e) => Xt(e);
function oe(e, t) {
  return e.fields.find((n) => n.name === t);
}
function bn(e, t, n) {
  const l = n?.name ?? je;
  if (t.field === void 0) return ft(l(t.key));
  const o = U(oe(e, t.field));
  return t.definitionName === "" ? o : `${o}: ${l(t.definitionName)}`;
}
function yt(e, t, n) {
  const l = n?.name ?? je;
  if (t.scope === "model") return ft(l(t.name));
  const o = U(oe(e, t.field)), a = t.definitionName !== "" ? `${o}: ${l(t.definitionName)}` : o;
  if (t.predicate !== void 0) return t.definitionName !== "" ? a : `${o}: ${l(t.predicate)}`;
  const r = t.op === "=" && t.input === "value" ? "" : ` ${vn[t.op]}`;
  if (t.input === "value") return `${a}${r}`;
  if (t.definitionName !== "") return a;
  const d = t.otherField !== void 0 ? U(oe(e, t.otherField)) : String(t.value);
  return `${o}${r} ${d}`;
}
function hn(e, t, n) {
  const l = t.valueType === "field" || t.valueType === void 0, o = t.valueType === "field" || t.valueType === void 0 ? oe(e, t.field) : t.valueType, a = l && (t.op === "=" || t.op === "!=") ? Ee(oe(e, t.field)) : void 0;
  return {
    name: t.name,
    label: yt(e, t, n),
    type: o.type,
    ...o.parameters !== void 0 ? { parameters: o.parameters } : {},
    ...a !== void 0 ? { constraints: { foreignKey: a } } : {}
  };
}
function Ue(e, t) {
  return e.input === "switch" ? t === !0 : !ae(t);
}
function le(e, t, n, l) {
  const o = e?.[t];
  if (o === void 0) throw new Error(`No ${n} ${t}: give it to the table in ${n === "function" ? "functions" : "predicates"}`);
  return o(...l);
}
const ue = (e) => e instanceof Date ? e.getTime() : e;
function kn(e, t, n) {
  if (e == null || n === null || n === void 0) return !1;
  const l = ue(e), o = ue(n);
  switch (t) {
    case "=":
      return l === o;
    case "!=":
      return l !== o;
    case "<":
      return l < o;
    case "<=":
      return l <= o;
    case ">":
      return l > o;
    case ">=":
      return l >= o;
  }
}
function Vn(e, t, n, l) {
  if (e.search !== void 0) {
    const s = String(n).toLocaleLowerCase();
    return e.search.some((m) => t[m] !== null && t[m] !== void 0 && String(t[m]).toLocaleLowerCase().includes(s));
  }
  const o = e.input === "value" ? [n] : [];
  if (e.predicate !== void 0) {
    const s = e.scope === "field" ? [t[e.field], t, ...o] : [t, ...o];
    return le(l.predicates, e.predicate, "predicate", s) === !0;
  }
  const a = t[e.field], r = e.function !== void 0 ? le(l.functions, e.function, "function", [a, t]) : a, d = e.input === "value" ? n : e.otherField !== void 0 ? t[e.otherField] : e.value;
  return kn(r, e.op, d);
}
function $n(e, t, n, l = {}) {
  const o = Ie(e).filter((a) => Ue(a, n[a.name]));
  return o.length === 0 ? t : t.filter((a) => o.every((r) => Vn(r, a, n[r.name], l)));
}
function nt(e, t, n, l = "last") {
  const o = e == null, a = t == null;
  if (o || a) return o === a ? 0 : o === (l === "first") ? -1 : 1;
  const r = ue(e), d = ue(t);
  return (typeof r == "string" && typeof d == "string" ? r.localeCompare(d) : r < d ? -1 : r > d ? 1 : 0) * n;
}
function de(e, t) {
  const n = vt(e);
  return n.find((l) => l.key === t) ?? n.find((l) => l.field === t);
}
function Sn(e, t, n, l = {}) {
  const o = n.map((a) => {
    const r = de(e, a.key);
    if (r === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${a.key}`);
    const d = a.order === "desc" ? -1 : 1;
    if (r.sortKeys !== void 0) {
      const u = r.sortKeys.map((c) => ({
        value: (p) => c.field === void 0 ? le(l.functions, c.function, "function", [p]) : c.function !== void 0 ? le(l.functions, c.function, "function", [p[c.field], p]) : p[c.field],
        sign: c.direction === "desc" ? -1 : 1,
        nulls: c.nulls
      }));
      return (c, p) => {
        for (const k of u) {
          const v = nt(k.value(c), k.value(p), k.sign * d, k.nulls);
          if (v !== 0) return v;
        }
        return 0;
      };
    }
    const { field: s, definition: m } = r, g = (u) => m.function !== void 0 ? le(l.functions, m.function, "function", [u[s], u]) : u[s];
    return (u, c) => nt(g(u), g(c), d, m.nulls);
  });
  return o.length === 0 ? t : [...t].sort((a, r) => {
    for (const d of o) {
      const s = d(a, r);
      if (s !== 0) return s;
    }
    return 0;
  });
}
function xn(e, t) {
  return t.map((n) => {
    const l = de(e, n.key);
    if (l === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${n.key}`);
    return n.order === "desc" ? `-${l.key}` : l.key;
  });
}
function Mn(e, t) {
  const n = {};
  t.itemsPerPage > 0 && (n.limit = t.itemsPerPage, n.offset = (t.page - 1) * t.itemsPerPage);
  const l = xn(e, t.sort);
  l.length > 0 && (n.sort = l.join(","));
  for (const o of Ie(e))
    Ue(o, t.filters[o.name]) && (n[o.name] = t.filters[o.name]);
  return n;
}
const ce = (e) => e.form ?? {}, pt = (e) => e.form ?? {};
function Tn(e) {
  const { label: t, hint: n } = ce(e);
  return t === void 0 && n === void 0 ? e : Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    ...t !== void 0 ? { label: t } : {},
    ...n !== void 0 ? { description: n } : {}
  });
}
function On(e) {
  const t = new Map(e.map((a) => [a.value, { ...a }])), n = (a) => a.parent === void 0 || a.parent === null ? void 0 : t.get(a.parent), l = (a, r) => {
    const d = /* @__PURE__ */ new Set();
    for (let s = a; s !== void 0 && !d.has(s.value); s = n(s)) {
      if (s.value === r) return !0;
      d.add(s.value);
    }
    return !1;
  }, o = [];
  for (const a of t.values()) {
    const r = n(a);
    r === void 0 || l(r, a.value) ? o.push(a) : (r.children ??= []).push(a);
  }
  return o;
}
function wn(e, t, n = 40) {
  const l = [], o = [];
  let a = 0;
  const r = (d) => {
    a++;
    let s = !1;
    for (const m of d.children ?? []) s = r(m) || s;
    return d.children && (l.push(d.value), s && o.push(d.value)), s || t.has(d.value);
  };
  return e.forEach(r), a <= n ? l : o;
}
function Nn(e, t, n = "") {
  const l = n.trim().toLocaleLowerCase(), o = [], a = /* @__PURE__ */ new Map(), r = (s) => {
    let m = s.title.toLocaleLowerCase().includes(l);
    for (const g of s.children ?? []) m = r(g) || m;
    return a.set(s.value, m), m;
  };
  l && e.forEach(r);
  const d = (s, m, g) => {
    const u = l !== "" && s.title.toLocaleLowerCase().includes(l);
    if (l && !g && !a.get(s.value)) return;
    const c = s.children !== void 0, p = l !== "" && !g && (s.children ?? []).some((v) => a.get(v.value)), k = c && (p || t.has(s.value));
    if (o.push({ node: s, depth: m, branch: c, open: k }), k) for (const v of s.children) d(v, m + 1, g || u && t.has(s.value));
  };
  for (const s of e) d(s, 0, !1);
  return o;
}
const Fn = {
  search: "Search",
  noItems: "No items",
  selectedNotListed: "Selected, not listed",
  clear: "Clear",
  expand: "Expand",
  collapse: "Collapse"
}, lt = /* @__PURE__ */ Symbol("vuetify-bridge models"), An = () => {
};
function gt(e) {
  const t = H(lt, void 0), n = y(() => {
    const l = e();
    return l !== void 0 ? tt(l) : t === void 0 ? An : Z(t) ? t.value : tt(t);
  });
  return Me(lt, n), n;
}
const En = /* @__PURE__ */ Symbol("vuetify-bridge references");
function bt() {
  return H(En, void 0);
}
const at = (e, t) => e === t || JSON.stringify(e) === JSON.stringify(t);
function se(e, t, n) {
  const l = G(We(e(), t.value));
  return K(l, (o) => {
    const a = $e(e(), o);
    a.ok && !at(a.value, t.value) && (t.value = a.value);
  }), K([t, e], ([o]) => {
    const a = $e(e(), l.value);
    (!a.ok || !at(a.value, o)) && (l.value = We(e(), o));
  }, { deep: !0 }), {
    input: l,
    kind: y(() => z(e())),
    label: y(() => U(e())),
    hint: y(() => e().description),
    required: y(() => me(e())),
    rules: y(() => cn(e(), n()))
  };
}
const Cn = /* @__PURE__ */ j({
  __name: "ModelBooleanField",
  props: /* @__PURE__ */ L({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), { input: l, label: o, hint: a, rules: r } = se(() => t.field, n, () => t.messages);
    return (d, s) => (h(), M(i(we), {
      modelValue: i(l),
      "onUpdate:modelValue": s[0] || (s[0] = (m) => Z(l) ? l.value = m : null),
      label: i(o),
      hint: i(a),
      "persistent-hint": i(a) !== void 0,
      rules: i(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "persistent-hint", "rules", "readonly"]));
  }
}), Ln = /* @__PURE__ */ j({
  __name: "ModelInputControl",
  props: /* @__PURE__ */ L({
    field: {},
    readonly: { type: Boolean },
    messages: {},
    control: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), { input: l, label: o, hint: a, rules: r } = se(() => t.field, n, () => t.messages);
    return (d, s) => (h(), M(_(e.control), {
      modelValue: i(l),
      "onUpdate:modelValue": s[0] || (s[0] = (m) => Z(l) ? l.value = m : null),
      label: i(o),
      hint: i(a),
      rules: i(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"]));
  }
}), xe = /* @__PURE__ */ Symbol("FormComponents"), ht = (e) => (t) => typeof t != "string" ? t : e()[t] ?? _(t);
function jn(e) {
  const t = H(xe, {}), n = y(() => ({ ...i(t), ...e() }));
  return Me(xe, n), ht(() => n.value);
}
function In() {
  const e = H(xe, {});
  return ht(() => i(e));
}
const kt = /* @__PURE__ */ Symbol("FormFields");
function Un(e) {
  Me(kt, e);
}
function Dn() {
  const e = H(kt, void 0);
  if (e === void 0) throw new Error("ModelFormField must be inside a ModelForm or ModelFields");
  return e;
}
function ot(e, t) {
  if (typeof e == "string") return !1;
  const n = e.props;
  return Array.isArray(n) ? n.includes(t) : typeof n == "object" && n !== null && t in n;
}
const Rn = j({
  name: "ModelFormField",
  inheritAttrs: !1,
  props: {
    /** Name of the field. */
    name: { type: String, required: !0 },
    /** The field itself, instead of looking it up by name. */
    field: { type: Object, default: void 0 }
  },
  setup(e, { attrs: t }) {
    const n = Dn(), l = In(), o = y(() => {
      if (e.field !== void 0) return e.field;
      const a = n.model(), r = a.fields.find((d) => d.name === e.name);
      if (r === void 0) throw new Error(`Model ${a.metadata.name} has no field ${e.name}`);
      return r;
    });
    return () => {
      const a = ce(o.value), r = Tn(o.value), d = n.mode();
      if (a.hidden === !0 || !ct(r, d)) return null;
      const s = n.record.value[r.name], m = (k) => n.update(r.name, k), g = !ln(r, d), u = n.messages(), c = n.slots[`field.${r.name}`], p = () => {
        if (c !== void 0) return c({ field: r, value: s, update: m, readonly: g });
        const k = { ...a.props, ...t, modelValue: s, "onUpdate:modelValue": m, field: r, readonly: g, messages: u };
        if (a.control === void 0) return re(Vt, { ...k, mode: d });
        const v = l(a.control);
        return ot(v, "field") ? re(v, ot(v, "mode") ? { ...k, mode: d } : k) : re(Ln, { ...k, control: v });
      };
      return a.row === void 0 ? p() : re(
        l(a.row),
        { field: r, value: s, update: m, readonly: g, mode: d, record: n.record.value },
        { default: p }
      );
    };
  }
}), De = /* @__PURE__ */ j({
  __name: "ModelFields",
  props: /* @__PURE__ */ L({
    model: {},
    mode: { default: "edit" },
    fields: {},
    exclude: {},
    messages: {},
    models: {}
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), l = Te(), o = y(() => mt(t.model, t.fields ?? pt(t.model).order, t.exclude).filter((g) => ct(g, t.mode) && ce(g).hidden !== !0)), a = y(() => fn(t.model, n.value, t.messages)), r = [() => a.value.length === 0 || a.value[0]], d = /* @__PURE__ */ new Set(["longText", "json", "tags", "multiEnum", "object", "objectList"]), s = (g) => ce(g).cols ?? (d.has(z(g)) ? 12 : 6);
    function m(g, u) {
      n.value = { ...n.value, [g]: u };
    }
    return Un({
      model: () => t.model,
      record: n,
      update: m,
      mode: () => t.mode,
      messages: () => t.messages,
      slots: l
    }), (g, u) => (h(), N(P, null, [
      Q(g.$slots, "default", {
        fields: o.value,
        record: n.value,
        update: m,
        mode: e.mode
      }, () => [
        x(i(jt), null, {
          default: $(() => [
            (h(!0), N(P, null, B(o.value, (c) => (h(), M(i(It), {
              key: c.name,
              cols: "12",
              md: s(c)
            }, {
              default: $(() => [
                x(i(Rn), {
                  name: c.name,
                  field: c
                }, null, 8, ["name", "field"])
              ]),
              _: 2
            }, 1032, ["md"]))), 128))
          ]),
          _: 1
        })
      ]),
      (h(!0), N(P, null, B(a.value, (c) => (h(), M(i(st), {
        key: c,
        type: "error",
        variant: "tonal",
        density: "compact",
        class: "mb-2"
      }, {
        default: $(() => [
          C(F(c), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      x(i(Ne), {
        "model-value": n.value,
        rules: r,
        class: "d-none",
        "hide-details": ""
      }, null, 8, ["model-value"])
    ], 64));
  }
}), Pn = /* @__PURE__ */ j({
  __name: "ModelObjectField",
  props: /* @__PURE__ */ L({
    model: {},
    mode: {},
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), l = y(() => U(t.field)), o = y(() => me(t.field)), a = y(() => fe(t.field, t.messages)), r = G(!1), d = y(() => t.readonly ? "view" : r.value ? "create" : t.mode ?? "edit");
    function s() {
      r.value = !0, n.value = Ce(t.model);
    }
    function m() {
      r.value = !1, n.value = null;
    }
    return (g, u) => (h(), M(i(Ne), {
      "model-value": n.value,
      rules: a.value,
      class: "model-object-field"
    }, {
      default: $(() => [
        x(i(ie), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: $(() => [
            x(i(he), null, {
              append: $(() => [
                n.value == null && !e.readonly ? (h(), M(i(D), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: s
                }, {
                  default: $(() => [...u[1] || (u[1] = [
                    C("Add", -1)
                  ])]),
                  _: 1
                })) : n.value != null && !e.readonly && !o.value ? (h(), M(i(D), {
                  key: 1,
                  variant: "text",
                  size: "small",
                  "prepend-icon": "$delete",
                  onClick: m
                }, {
                  default: $(() => [...u[2] || (u[2] = [
                    C("Remove", -1)
                  ])]),
                  _: 1
                })) : E("", !0)
              ]),
              default: $(() => [
                x(i(ke), { class: "text-body-1" }, {
                  default: $(() => [
                    C(F(l.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), M(i(rt), { key: 0 }, {
                  default: $(() => [
                    C(F(e.field.description), 1)
                  ]),
                  _: 1
                })) : E("", !0)
              ]),
              _: 1
            }),
            n.value != null ? (h(), M(i(Ve), { key: 0 }, {
              default: $(() => [
                x(De, {
                  modelValue: n.value,
                  "onUpdate:modelValue": u[0] || (u[0] = (c) => n.value = c),
                  model: e.model,
                  mode: d.value,
                  messages: e.messages
                }, null, 8, ["modelValue", "model", "mode", "messages"])
              ]),
              _: 1
            })) : E("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "rules"]));
  }
}), Bn = {
  key: 0,
  class: "text-medium-emphasis"
}, Kn = /* @__PURE__ */ j({
  __name: "ModelObjectListField",
  props: /* @__PURE__ */ L({
    model: {},
    mode: {},
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), l = y(() => n.value ?? []), o = y(() => U(t.field)), a = y(() => U({ name: t.model.metadata.name })), r = y(() => fe(t.field, t.messages));
    let d = 0;
    const s = G([]), m = G(/* @__PURE__ */ new Set());
    K(() => l.value.length, (v) => {
      s.value.length !== v && (s.value = Array.from({ length: v }, () => d++));
    }, { immediate: !0 });
    const g = (v) => t.readonly ? "view" : m.value.has(s.value[v]) ? "create" : t.mode ?? "edit";
    function u(v, V) {
      n.value = l.value.map((b, f) => f === v ? V : b);
    }
    function c() {
      const v = d++;
      s.value = [...s.value, v], m.value = new Set(m.value).add(v), n.value = [...l.value, Ce(t.model)];
    }
    function p(v) {
      s.value = s.value.filter((V, b) => b !== v), n.value = l.value.filter((V, b) => b !== v);
    }
    function k(v, V) {
      const b = (f) => {
        const O = [...f];
        return [O[v], O[v + V]] = [O[v + V], O[v]], O;
      };
      s.value = b(s.value), n.value = b(l.value);
    }
    return (v, V) => (h(), M(i(Ne), {
      "model-value": l.value,
      rules: r.value,
      class: "model-object-list-field"
    }, {
      default: $(() => [
        x(i(ie), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: $(() => [
            x(i(he), null, {
              append: $(() => [
                e.readonly ? E("", !0) : (h(), M(i(D), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: c
                }, {
                  default: $(() => [
                    C(" Add " + F(a.value.toLowerCase()), 1)
                  ]),
                  _: 1
                }))
              ]),
              default: $(() => [
                x(i(ke), { class: "text-body-1" }, {
                  default: $(() => [
                    C(F(o.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), M(i(rt), { key: 0 }, {
                  default: $(() => [
                    C(F(e.field.description), 1)
                  ]),
                  _: 1
                })) : E("", !0)
              ]),
              _: 1
            }),
            x(i(Ve), null, {
              default: $(() => [
                l.value.length === 0 ? (h(), N("p", Bn, "No " + F(a.value.toLowerCase()) + " items.", 1)) : E("", !0),
                (h(!0), N(P, null, B(l.value, (b, f) => (h(), M(i(ie), {
                  key: s.value[f],
                  variant: "tonal",
                  class: "mb-3",
                  "aria-label": `${a.value} ${f + 1}`
                }, {
                  default: $(() => [
                    x(i(he), null, Oe({
                      default: $(() => [
                        x(i(ke), { class: "text-body-2" }, {
                          default: $(() => [
                            C(F(a.value) + " " + F(f + 1), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, [
                      e.readonly ? void 0 : {
                        name: "append",
                        fn: $(() => [
                          x(i(D), {
                            icon: "$expand",
                            variant: "text",
                            size: "small",
                            disabled: f === l.value.length - 1,
                            "aria-label": `Move ${a.value} ${f + 1} down`,
                            onClick: (O) => k(f, 1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          x(i(D), {
                            icon: "$collapse",
                            variant: "text",
                            size: "small",
                            disabled: f === 0,
                            "aria-label": `Move ${a.value} ${f + 1} up`,
                            onClick: (O) => k(f, -1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          x(i(D), {
                            icon: "$delete",
                            variant: "text",
                            size: "small",
                            "aria-label": `Remove ${a.value} ${f + 1}`,
                            onClick: (O) => p(f)
                          }, null, 8, ["aria-label", "onClick"])
                        ]),
                        key: "0"
                      }
                    ]), 1024),
                    x(i(Ve), null, {
                      default: $(() => [
                        x(De, {
                          "model-value": b,
                          model: e.model,
                          mode: g(f),
                          messages: e.messages,
                          "onUpdate:modelValue": (O) => u(f, O)
                        }, null, 8, ["model-value", "model", "mode", "messages", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["aria-label"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "rules"]));
  }
}), qn = /* @__PURE__ */ j({
  __name: "ModelReferenceField",
  props: /* @__PURE__ */ L({
    field: {},
    readonly: { type: Boolean },
    messages: {},
    debounce: { default: 250 }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), l = bt(), o = y(() => Ee(t.field)), a = G([]), r = G(!1), d = y(() => fe(t.field, t.messages)), s = y(() => me(t.field)), m = (b) => b != null && b !== "", g = () => a.value.find((b) => b.value === n.value);
    function u(b) {
      const f = g();
      return f !== void 0 && !b.some((O) => O.value === f.value) ? [f, ...b] : b;
    }
    let c = 0;
    async function p(b) {
      if (l === void 0 || o.value === void 0) return;
      const f = ++c;
      r.value = !0;
      try {
        const O = await l.search(o.value, b);
        f === c && (a.value = u(O));
      } catch {
      } finally {
        f === c && (r.value = !1);
      }
    }
    async function k() {
      if (!m(n.value) || g() !== void 0 || l === void 0 || o.value === void 0) return;
      const b = n.value;
      let f;
      try {
        f = await l.get(o.value, b);
      } catch {
        f = void 0;
      }
      n.value === b && g() === void 0 && (a.value = [f ?? { value: b, title: `#${String(b)}` }, ...a.value]);
    }
    let v;
    function V(b) {
      b !== null && b === g()?.title || (clearTimeout(v), v = setTimeout(() => p(b ?? ""), t.debounce));
    }
    return Nt(async () => {
      await k(), await p("");
    }), K(n, k), K(o, () => p("")), (b, f) => (h(), M(i(Ut), {
      modelValue: n.value,
      "onUpdate:modelValue": f[0] || (f[0] = (O) => n.value = O),
      items: a.value,
      label: i(U)(e.field),
      hint: e.field.description,
      rules: d.value,
      readonly: e.readonly,
      loading: r.value,
      clearable: !s.value && !e.readonly,
      "no-filter": "",
      "onUpdate:search": V
    }, null, 8, ["modelValue", "items", "label", "hint", "rules", "readonly", "loading", "clearable"]));
  }
}), zn = /* @__PURE__ */ Symbol("vuetify-bridge enum titles");
function Yn() {
  const e = H(zn, void 0);
  return (t, n) => {
    const l = i(e);
    return l !== void 0 ? l(t, n) : t;
  };
}
const pe = /* @__PURE__ */ j({
  __name: "ModelSelectField",
  props: /* @__PURE__ */ L({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), { input: l, kind: o, label: a, hint: r, required: d, rules: s } = se(() => t.field, n, () => t.messages), m = Yn(), g = y(() => (Ae(t.field) ?? []).map((u) => ({ value: u, title: m(u, t.field) })));
    return (u, c) => i(o) === "tags" ? (h(), M(i(Dt), {
      key: 0,
      modelValue: i(l),
      "onUpdate:modelValue": c[0] || (c[0] = (p) => Z(l) ? l.value = p : null),
      label: i(a),
      hint: i(r),
      rules: i(s),
      readonly: e.readonly,
      multiple: "",
      chips: "",
      "closable-chips": "",
      "hide-no-data": ""
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"])) : (h(), M(i(it), {
      key: 1,
      modelValue: i(l),
      "onUpdate:modelValue": c[1] || (c[1] = (p) => Z(l) ? l.value = p : null),
      items: g.value,
      multiple: i(o) === "multiEnum",
      chips: i(o) === "multiEnum",
      clearable: !i(d) && !e.readonly,
      label: i(a),
      hint: i(r),
      rules: i(s),
      readonly: e.readonly
    }, null, 8, ["modelValue", "items", "multiple", "chips", "clearable", "label", "hint", "rules", "readonly"]));
  }
}), X = /* @__PURE__ */ j({
  __name: "ModelTextField",
  props: /* @__PURE__ */ L({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), { input: l, kind: o, label: a, hint: r, rules: d } = se(() => t.field, n, () => t.messages), s = {
      integer: "number",
      number: "number",
      date: "date",
      time: "time",
      datetime: "datetime-local"
    }, m = y(() => s[o.value] ?? "text"), g = y(() => {
      switch (o.value) {
        case "integer":
          return 1;
        case "number": {
          const c = t.field.type === "DECIMAL" ? t.field.parameters?.scale : void 0;
          return typeof c == "number" ? 10 ** -c : "any";
        }
        case "time":
        case "datetime":
          return 1;
        default:
          return;
      }
    }), u = y(() => t.field.type === "STRING" && typeof t.field.parameters?.length == "number" ? t.field.parameters.length : void 0);
    return (c, p) => (h(), M(i(Fe), {
      modelValue: i(l),
      "onUpdate:modelValue": p[0] || (p[0] = (k) => Z(l) ? l.value = k : null),
      type: m.value,
      step: g.value,
      counter: u.value,
      label: i(a),
      hint: i(r),
      rules: i(d),
      readonly: e.readonly
    }, null, 8, ["modelValue", "type", "step", "counter", "label", "hint", "rules", "readonly"]));
  }
}), Jn = /* @__PURE__ */ j({
  __name: "ModelTextareaField",
  props: /* @__PURE__ */ L({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), { input: l, kind: o, label: a, hint: r, rules: d } = se(() => t.field, n, () => t.messages);
    return (s, m) => (h(), M(i(Rt), {
      modelValue: i(l),
      "onUpdate:modelValue": m[0] || (m[0] = (g) => Z(l) ? l.value = g : null),
      class: Ft({ "model-json-field": i(o) !== "longText" }),
      label: i(a),
      hint: i(r),
      rules: i(d),
      readonly: e.readonly,
      "auto-grow": "",
      rows: "3"
    }, null, 8, ["modelValue", "class", "label", "hint", "rules", "readonly"]));
  }
}), Re = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, o] of t)
    n[l] = o;
  return n;
}, ge = /* @__PURE__ */ Re(Jn, [["__scopeId", "data-v-9ba3dee9"]]), Vt = /* @__PURE__ */ j({
  __name: "ModelField",
  props: /* @__PURE__ */ L({
    field: {},
    readonly: { type: Boolean },
    messages: {},
    mode: {},
    models: { type: [Array, Object, Function] }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), l = {
      integer: X,
      number: X,
      text: X,
      date: X,
      time: X,
      datetime: X,
      longText: ge,
      json: ge,
      boolean: Cn,
      enum: pe,
      multiEnum: pe,
      tags: pe,
      object: Pn,
      objectList: Kn
    }, o = gt(() => t.models), a = bt(), r = y(() => z(t.field)), d = y(() => {
      const m = nn(t.field);
      return m !== void 0 ? o.value(m) : void 0;
    }), s = y(() => {
      if (a !== void 0 && Ee(t.field) !== void 0) return qn;
      if (r.value !== "unsupported")
        return (r.value === "object" || r.value === "objectList") && d.value === void 0 ? ge : l[r.value];
    });
    return (m, g) => s.value === void 0 ? (h(), M(i(Fe), {
      key: 0,
      "model-value": i(Se)(e.field, n.value),
      label: i(U)(e.field),
      hint: e.field.description,
      readonly: ""
    }, null, 8, ["model-value", "label", "hint"])) : d.value !== void 0 ? (h(), M(_(s.value), {
      key: 1,
      modelValue: n.value,
      "onUpdate:modelValue": g[0] || (g[0] = (u) => n.value = u),
      field: e.field,
      model: d.value,
      mode: e.mode,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "model", "mode", "readonly", "messages"])) : (h(), M(_(s.value), {
      key: 2,
      modelValue: n.value,
      "onUpdate:modelValue": g[1] || (g[1] = (u) => n.value = u),
      field: e.field,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "readonly", "messages"]));
  }
}), Gn = {
  key: 1,
  class: "d-flex ga-2"
}, gl = /* @__PURE__ */ j({
  __name: "ModelForm",
  props: /* @__PURE__ */ L({
    model: {},
    mode: { default: "edit" },
    fields: {},
    exclude: {},
    messages: {},
    models: {},
    submitText: {},
    cancelText: {},
    hideActions: { type: Boolean },
    components: {}
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ L(["submit", "cancel"], ["update:modelValue"]),
  setup(e, { expose: t, emit: n }) {
    const l = e, o = A(e, "modelValue"), a = n;
    gt(() => l.models);
    const r = jn(() => l.components), d = Te(), s = y(() => Object.keys(d).filter((v) => v.startsWith("field."))), m = y(() => pt(l.model)), g = y(() => ({
      submit: p,
      cancel: k,
      validate: c,
      mode: l.mode,
      record: o.value,
      submitText: l.submitText ?? m.value.submitText ?? "Save",
      cancelText: l.cancelText ?? m.value.cancelText ?? "Cancel"
    })), u = G();
    async function c() {
      return (await u.value?.validate())?.valid ?? !1;
    }
    async function p() {
      await c() && a("submit", o.value);
    }
    function k() {
      a("cancel");
    }
    return K(() => l.mode, (v) => {
      v === "create" && (o.value = { ...Ce(l.model), ...o.value });
    }, { immediate: !0 }), t({
      validate: c,
      resetValidation: () => u.value?.resetValidation()
    }), (v, V) => (h(), M(i(Pt), {
      ref_key: "form",
      ref: u,
      onSubmit: At(p, ["prevent"])
    }, {
      default: $(() => [
        x(De, {
          modelValue: o.value,
          "onUpdate:modelValue": V[0] || (V[0] = (b) => o.value = b),
          model: e.model,
          mode: e.mode,
          fields: e.fields,
          exclude: e.exclude,
          messages: e.messages
        }, Oe({ _: 2 }, [
          i(d).default ? {
            name: "default",
            fn: $((b) => [
              Q(v.$slots, "default", te(be(b)))
            ]),
            key: "0"
          } : void 0,
          B(s.value, (b) => ({
            name: b,
            fn: $((f) => [
              Q(v.$slots, b, te(be(f)))
            ])
          }))
        ]), 1032, ["modelValue", "model", "mode", "fields", "exclude", "messages"]),
        e.mode !== "view" ? Q(v.$slots, "actions", te(ee({ key: 0 }, g.value)), () => [
          e.hideActions ? E("", !0) : (h(), N(P, { key: 0 }, [
            m.value.actions !== void 0 ? (h(), M(_(i(r)(m.value.actions)), te(ee({ key: 0 }, g.value)), null, 16)) : (h(), N("div", Gn, [
              x(i(Bt)),
              x(i(D), {
                variant: "text",
                onClick: k
              }, {
                default: $(() => [
                  C(F(g.value.cancelText), 1)
                ]),
                _: 1
              }),
              x(i(D), {
                type: "submit",
                color: "primary"
              }, {
                default: $(() => [
                  C(F(g.value.submitText), 1)
                ]),
                _: 1
              })
            ]))
          ], 64))
        ]) : E("", !0)
      ]),
      _: 3
    }, 512));
  }
}), Zn = /* @__PURE__ */ Symbol("vuetify-bridge list texts");
function Hn(e) {
  const t = H(Zn, void 0);
  return y(() => pn(i(t), e()));
}
const Wn = { class: "model-table-filters d-flex flex-wrap align-center ga-3" }, Xn = {
  key: 0,
  class: "d-flex align-center"
}, Qn = /* @__PURE__ */ j({
  __name: "ModelTableFilters",
  props: /* @__PURE__ */ L({
    model: {},
    filterOptions: {},
    sortOptions: {},
    texts: {}
  }, {
    filters: { required: !0 },
    filtersModifiers: {},
    sort: { required: !0 },
    sortModifiers: {}
  }),
  emits: ["update:filters", "update:sort"],
  setup(e) {
    const t = e, n = Hn(() => t.texts), l = A(e, "filters"), o = A(e, "sort"), a = y(() => t.filterOptions.filter((p) => p.input === "value")), r = y(() => t.filterOptions.filter((p) => p.input === "switch")), d = y(() => t.filterOptions.some((p) => Ue(p, l.value[p.name])));
    function s(p, k) {
      const v = { ...l.value };
      k == null || k === "" || k === !1 ? delete v[p] : v[p] = k, l.value = v;
    }
    const m = y(() => t.sortOptions.find((p) => p.key === o.value[0]?.key)), g = y(() => t.sortOptions.map((p) => ({ title: bn(t.model, p, n.value), value: p.key })));
    function u(p) {
      const k = t.sortOptions.find((v) => v.key === p);
      o.value = k !== void 0 ? [{ key: k.key, order: k.directions[0] }] : [];
    }
    function c() {
      const [p, ...k] = o.value;
      o.value = [{ key: p.key, order: p.order === "asc" ? "desc" : "asc" }, ...k];
    }
    return (p, k) => (h(), N("div", Wn, [
      (h(!0), N(P, null, B(a.value, (v) => (h(), M(Vt, {
        key: v.name,
        field: i(hn)(e.model, v, i(n)),
        "model-value": l.value[v.name] ?? null,
        class: "model-table-filter",
        density: "compact",
        variant: "outlined",
        "hide-details": "",
        clearable: "",
        "onUpdate:modelValue": (V) => s(v.name, V)
      }, null, 8, ["field", "model-value", "onUpdate:modelValue"]))), 128)),
      (h(!0), N(P, null, B(r.value, (v) => (h(), M(i(we), {
        key: v.name,
        label: i(yt)(e.model, v, i(n)),
        "model-value": l.value[v.name] === !0,
        class: "flex-grow-0",
        density: "compact",
        "hide-details": "",
        "onUpdate:modelValue": (V) => s(v.name, V === !0)
      }, null, 8, ["label", "model-value", "onUpdate:modelValue"]))), 128)),
      e.sortOptions.length > 0 ? (h(), N("div", Xn, [
        x(i(it), {
          "model-value": m.value?.key ?? null,
          items: g.value,
          label: i(n).sortBy,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": u
        }, null, 8, ["model-value", "items", "label"]),
        m.value !== void 0 && m.value.directions.length > 1 ? (h(), M(i(D), {
          key: 0,
          icon: o.value[0].order === "asc" ? "$sortAsc" : "$sortDesc",
          "aria-label": o.value[0].order === "asc" ? i(n).ascending : i(n).descending,
          variant: "text",
          size: "small",
          onClick: c
        }, null, 8, ["icon", "aria-label"])) : E("", !0)
      ])) : E("", !0),
      d.value ? (h(), M(i(D), {
        key: 1,
        variant: "text",
        size: "small",
        onClick: k[0] || (k[0] = (v) => l.value = {})
      }, {
        default: $(() => [
          C(F(i(n).clearFilters), 1)
        ]),
        _: 1
      })) : E("", !0)
    ]));
  }
}), _n = /* @__PURE__ */ Re(Qn, [["__scopeId", "data-v-9d6af9eb"]]), el = { class: "model-table" }, bl = /* @__PURE__ */ j({
  inheritAttrs: !1,
  __name: "ModelTable",
  props: /* @__PURE__ */ L({
    model: {},
    items: {},
    fields: {},
    exclude: {},
    itemKey: {},
    locale: {},
    itemsLength: {},
    functions: {},
    predicates: {},
    filterBar: { type: Boolean, default: !0 },
    texts: {}
  }, {
    filters: { default: () => ({}) },
    filtersModifiers: {},
    sort: { default: () => [] },
    sortModifiers: {},
    page: { default: 1 },
    pageModifiers: {},
    itemsPerPage: { default: 10 },
    itemsPerPageModifiers: {}
  }),
  emits: /* @__PURE__ */ L(["update:query"], ["update:filters", "update:sort", "update:page", "update:itemsPerPage"]),
  setup(e, { emit: t }) {
    const n = e, l = A(e, "filters"), o = A(e, "sort"), a = A(e, "page"), r = A(e, "itemsPerPage"), d = t, s = Te(), m = /* @__PURE__ */ new Set(["integer", "number"]), g = /* @__PURE__ */ new Set(["json", "object", "objectList", "tags", "multiEnum", "unsupported"]), u = y(() => mt(n.model, n.fields, n.exclude)), c = y(() => gn(n.model)), p = y(() => n.itemsLength !== void 0), k = y(() => c.value ? vt(n.model) : []), v = y(() => c.value ? Ie(n.model) : []), V = y(() => new Set(k.value.map((S) => S.field).filter(Boolean))), b = y(() => new Set(u.value.map((S) => S.name))), f = (S) => k.value.find((T) => T.key === S) ?? k.value.find((T) => T.field === S), O = y(() => k.value.filter((S) => S.field === void 0 || !b.value.has(S.field) ? !0 : S.key !== f(S.field)?.key)), $t = y(() => u.value.map((S) => {
      const T = z(S);
      return {
        title: U(S),
        key: S.name,
        align: m.has(T) ? "end" : "start",
        sortable: c.value ? V.value.has(S.name) : !g.has(T)
      };
    }));
    function Pe(S, T) {
      return T === void 0 ? S.directions[0] : T === S.directions[0] ? S.directions[1] : void 0;
    }
    const ve = y({
      get: () => o.value.map((S) => {
        const T = de(n.model, S.key)?.field;
        return T !== void 0 && b.value.has(T) ? { key: T, order: S.order } : S;
      }),
      set: (S) => {
        const T = ve.value, w = (I) => o.value.find((R) => de(n.model, R.key)?.field === I), Y = S.flatMap((I) => {
          const R = f(I.key);
          if (R === void 0) return [I];
          const J = w(I.key);
          if (J !== void 0 && T.some((Ye) => Ye.key === I.key && Ye.order === I.order)) return [J];
          const ze = Pe(R, J?.order);
          return ze === void 0 ? [] : [{ key: I.key, order: ze }];
        });
        if (!S.some((I) => !T.some((R) => R.key === I.key)))
          for (const I of T.filter((R) => !S.some((J) => J.key === R.key))) {
            const R = f(I.key), J = R !== void 0 ? Pe(R, w(I.key)?.order) : void 0;
            J !== void 0 && Y.push({ key: I.key, order: J });
          }
        o.value = Y;
      }
    }), Be = y(() => ({ functions: n.functions, predicates: n.predicates })), Ke = y(() => $n(n.model, n.items, l.value, Be.value)), qe = y(() => Sn(n.model, Ke.value, o.value, Be.value)), St = y(() => r.value <= 0 ? qe.value : qe.value.slice((a.value - 1) * r.value, a.value * r.value)), xt = y(() => !c.value || p.value ? n.items : St.value), Mt = y(() => c.value && !p.value ? Ke.value.length : n.itemsLength);
    K(l, () => {
      a.value = 1;
    }, { deep: !0 }), K([c, p, o, l, a, r], () => {
      c.value && p.value && d("update:query", Mn(n.model, { sort: o.value, filters: l.value, page: a.value, itemsPerPage: r.value }));
    }, { immediate: !0, deep: !0 });
    const Tt = y(() => n.itemKey ?? an(n.model) ?? "id"), Ot = y(() => new Set(u.value.map((S) => `item.${S.name}`))), wt = y(() => Object.keys(s).filter((S) => !Ot.value.has(S)));
    return (S, T) => (h(), N("div", el, [
      c.value && e.filterBar && (v.value.length > 0 || O.value.length > 0) ? (h(), M(_n, {
        key: 0,
        filters: l.value,
        "onUpdate:filters": T[0] || (T[0] = (w) => l.value = w),
        sort: o.value,
        "onUpdate:sort": T[1] || (T[1] = (w) => o.value = w),
        model: e.model,
        "filter-options": v.value,
        "sort-options": O.value,
        texts: e.texts,
        class: "mb-2"
      }, null, 8, ["filters", "sort", "model", "filter-options", "sort-options", "texts"])) : E("", !0),
      (h(), M(_(c.value || e.itemsLength !== void 0 ? i(Kt) : i(qt)), ee(S.$attrs, {
        page: a.value,
        "onUpdate:page": T[2] || (T[2] = (w) => a.value = w),
        "items-per-page": r.value,
        "onUpdate:itemsPerPage": T[3] || (T[3] = (w) => r.value = w),
        headers: $t.value,
        items: xt.value,
        "item-value": Tt.value,
        "items-length": Mt.value
      }, Et(c.value ? { "update:sortBy": (w) => {
        ve.value = w;
      } } : {}), {
        "sort-by": c.value ? ve.value : void 0
      }), Oe({ _: 2 }, [
        B(u.value, (w) => ({
          name: `item.${w.name}`,
          fn: $((Y) => [
            Q(S.$slots, `item.${w.name}`, ee(Y, {
              field: w,
              formatted: i(Se)(w, Y.value, e.locale)
            }), () => [
              C(F(i(Se)(w, Y.value, e.locale)), 1)
            ])
          ])
        })),
        B(wt.value, (w) => ({
          name: w,
          fn: $((Y) => [
            Q(S.$slots, w, te(be(Y ?? {})))
          ])
        }))
      ]), 1040, ["page", "items-per-page", "headers", "items", "item-value", "items-length", "sort-by"]))
    ]));
  }
}), tl = { class: "pa-2 pb-0" }, nl = { class: "overflow-y-auto flex-grow-1" }, ll = {
  key: 2,
  class: "tree-select-items py-1",
  role: "tree"
}, al = ["aria-expanded"], ol = ["aria-label", "onClick"], sl = {
  key: 1,
  class: "tree-select-toggle"
}, rl = { class: "tree-select-label" }, il = ["checked", "onChange"], ul = { class: "tree-select-title" }, dl = {
  key: 2,
  class: "tree-select-count text-medium-emphasis text-caption"
}, cl = {
  key: 3,
  class: "pa-4 text-medium-emphasis"
}, ml = { class: "d-flex justify-end pa-1" }, fl = /* @__PURE__ */ j({
  inheritAttrs: !1,
  __name: "TreeSelect",
  props: /* @__PURE__ */ L({
    items: {},
    label: {},
    titles: {},
    loading: { type: Boolean },
    error: {},
    texts: {}
  }, {
    modelValue: { required: !0 },
    modelModifiers: {},
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:modelValue", "update:open"],
  setup(e) {
    const t = e, n = A(e, "modelValue"), l = A(e, "open"), o = G(""), a = Ct(/* @__PURE__ */ new Set()), r = y(() => ({ ...Fn, ...t.texts })), d = y(() => On(t.items)), s = y(() => Nn(d.value, a.value, o.value ?? "")), m = y(() => new Set(n.value)), g = y(() => new Map(t.items.map((V) => [V.value, V.title]))), u = y(() => n.value.filter((V) => !g.value.has(V))), c = (V) => g.value.get(V) ?? t.titles?.get(V), p = y(() => {
      const V = n.value;
      return V.length === 0 ? t.label : (V.length === 1 ? c(V[0]) : void 0) ?? `${t.label}: ${V.length}`;
    });
    K(d, (V, b) => {
      V.length > 0 && !b?.length && (a.value = new Set(wn(V, m.value)));
    }, { immediate: !0 });
    function k(V) {
      const b = new Set(a.value);
      b.delete(V) || b.add(V), a.value = b;
    }
    function v(V, b) {
      const f = n.value.filter((O) => O !== V);
      b && f.push(V), n.value = f;
    }
    return (V, b) => (h(), M(i(zt), {
      modelValue: l.value,
      "onUpdate:modelValue": b[2] || (b[2] = (f) => l.value = f),
      "close-on-content-click": !1
    }, {
      activator: $(({ props: f }) => [
        x(i(D), ee({
          "append-icon": "mdi-menu-down",
          variant: "outlined",
          density: "compact",
          height: "40"
        }, ee(f, V.$attrs), { class: "tree-select" }), {
          default: $(() => [
            C(F(p.value), 1)
          ]),
          _: 1
        }, 16)
      ]),
      default: $(() => [
        x(i(ie), {
          width: "400",
          "max-height": "520",
          class: "d-flex flex-column"
        }, {
          default: $(() => [
            W("div", tl, [
              x(i(Fe), {
                modelValue: o.value,
                "onUpdate:modelValue": b[0] || (b[0] = (f) => o.value = f),
                placeholder: r.value.search,
                "prepend-inner-icon": "mdi-magnify",
                density: "compact",
                variant: "outlined",
                "hide-details": "",
                clearable: ""
              }, null, 8, ["modelValue", "placeholder"])
            ]),
            x(i(Yt), {
              active: e.loading,
              indeterminate: "",
              height: "2"
            }, null, 8, ["active"]),
            W("div", nl, [
              e.error ? (h(), M(i(st), {
                key: 0,
                type: "error",
                variant: "tonal",
                density: "compact",
                class: "ma-2"
              }, {
                default: $(() => [
                  C(F(e.error), 1)
                ]),
                _: 1
              })) : E("", !0),
              u.value.length > 0 ? (h(), M(i(Jt), {
                key: 1,
                density: "compact",
                class: "py-0"
              }, {
                default: $(() => [
                  x(i(Gt), null, {
                    default: $(() => [
                      C(F(r.value.selectedNotListed), 1)
                    ]),
                    _: 1
                  }),
                  (h(!0), N(P, null, B(u.value, (f) => (h(), M(i(Zt), {
                    key: f,
                    density: "compact"
                  }, {
                    default: $(() => [
                      x(i(we), {
                        "model-value": !0,
                        label: c(f) ?? `#${f}`,
                        density: "compact",
                        "hide-details": "",
                        "onUpdate:modelValue": (O) => v(f, !1)
                      }, null, 8, ["label", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024))), 128)),
                  x(i(Je))
                ]),
                _: 1
              })) : E("", !0),
              d.value.length > 0 ? (h(), N("div", ll, [
                (h(!0), N(P, null, B(s.value, (f) => (h(), N("div", {
                  key: f.node.value,
                  class: "tree-select-row",
                  role: "treeitem",
                  "aria-expanded": f.branch ? f.open : void 0,
                  style: Lt({ paddingInlineStart: `${f.depth * 20 + 4}px` })
                }, [
                  f.branch ? (h(), N("button", {
                    key: 0,
                    type: "button",
                    class: "tree-select-toggle",
                    "aria-label": f.open ? r.value.collapse : r.value.expand,
                    onClick: (O) => k(f.node.value)
                  }, [
                    x(i(Ht), {
                      icon: f.open ? "mdi-menu-down" : "mdi-menu-right",
                      size: "20"
                    }, null, 8, ["icon"])
                  ], 8, ol)) : (h(), N("span", sl)),
                  W("label", rl, [
                    W("input", {
                      type: "checkbox",
                      checked: m.value.has(f.node.value),
                      onChange: (O) => v(f.node.value, O.target.checked)
                    }, null, 40, il),
                    W("span", ul, F(f.node.title), 1)
                  ]),
                  f.node.count !== void 0 ? (h(), N("span", dl, F(f.node.count), 1)) : E("", !0)
                ], 12, al))), 128))
              ])) : !e.loading && !e.error ? (h(), N("div", cl, F(r.value.noItems), 1)) : E("", !0)
            ]),
            n.value.length > 0 ? (h(), N(P, { key: 0 }, [
              x(i(Je)),
              W("div", ml, [
                x(i(D), {
                  variant: "text",
                  size: "small",
                  onClick: b[1] || (b[1] = (f) => n.value = [])
                }, {
                  default: $(() => [
                    C(F(r.value.clear), 1)
                  ]),
                  _: 1
                })
              ])
            ], 64)) : E("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}), hl = /* @__PURE__ */ Re(fl, [["__scopeId", "data-v-c15c6ec4"]]);
export {
  zn as EnumTitlesKey,
  xe as FormComponentsKey,
  ut as INTEGER_RANGES,
  Zn as ListTextsKey,
  Cn as ModelBooleanField,
  Vt as ModelField,
  De as ModelFields,
  gl as ModelForm,
  Rn as ModelFormField,
  Ln as ModelInputControl,
  Pn as ModelObjectField,
  Kn as ModelObjectListField,
  qn as ModelReferenceField,
  pe as ModelSelectField,
  bl as ModelTable,
  _n as ModelTableFilters,
  X as ModelTextField,
  ge as ModelTextareaField,
  lt as ModelsKey,
  En as ReferencesKey,
  hl as TreeSelect,
  On as buildTree,
  yn as defaultListTexts,
  Xe as defaultMessages,
  Fn as defaultTreeTexts,
  Ce as emptyRecord,
  Ae as enumValues,
  q as fieldConstraints,
  z as fieldKind,
  U as fieldLabel,
  fe as fieldRules,
  hn as filterField,
  yt as filterLabel,
  $n as filterRows,
  Ee as foreignKeyOf,
  Tn as formField,
  pt as formOf,
  ce as formOptions,
  Se as formatValue,
  $e as fromInput,
  gn as hasListOptions,
  dt as humanize,
  wn as initiallyOpened,
  cn as inputRules,
  ln as isEditable,
  ae as isEmpty,
  Ue as isFilterOn,
  me as isRequired,
  ct as isVisible,
  Ie as listFilterOptions,
  Mn as listQuery,
  vt as listSortOptions,
  an as primaryKeyField,
  fn as recordErrors,
  nn as referencedModel,
  pn as resolveListTexts,
  Le as resolveMessages,
  mt as selectFields,
  bn as sortLabel,
  de as sortOptionOf,
  xn as sortParameter,
  Sn as sortRows,
  We as toInput,
  tt as toResolver,
  Yn as useEnumTitle,
  se as useFieldInput,
  In as useFormComponents,
  Dn as useFormFields,
  Hn as useListTexts,
  gt as useModels,
  bt as useReferences,
  Nn as visibleRows
};

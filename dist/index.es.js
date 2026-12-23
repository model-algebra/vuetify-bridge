import { inject as W, computed as v, isRef as H, provide as Fe, ref as q, watch as B, defineComponent as j, mergeModels as C, useModel as A, createBlock as T, openBlock as h, unref as i, resolveDynamicComponent as ee, h as ue, useSlots as Ne, createElementBlock as O, Fragment as P, renderSlot as _, createVNode as x, withCtx as k, renderList as z, createTextVNode as E, toDisplayString as N, createCommentVNode as L, createSlots as Ae, onMounted as Lt, normalizeClass as rt, withModifiers as Et, normalizeProps as te, guardReactiveProps as $e, mergeProps as Z, toHandlers as Ct, shallowRef as jt, createElementVNode as X, normalizeStyle as It } from "vue";
import { VCheckbox as Le, VRow as Ut, VCol as Dt, VAlert as it, VInput as Ee, VCard as ce, VCardItem as Se, VCardTitle as xe, VCardSubtitle as ut, VBtn as D, VCardText as Te, VAutocomplete as Rt, VCombobox as Pt, VSelect as dt, VTextField as ae, VTextarea as Bt, VForm as Kt, VSpacer as qt, VDataTableServer as zt, VDataTable as Yt, VMenu as Jt, VProgressLinear as Gt, VList as Zt, VListSubheader as Ht, VListItem as Wt, VDivider as Ze, VIcon as Xt } from "vuetify/components";
import { sortOptions as Qt, filterOptions as _t } from "model-algebra-common";
const ct = /* @__PURE__ */ new Map([
  ["integer", void 0],
  ["INT16", [-32768, 32767]],
  ["INT32", [-2147483648, 2147483647]],
  ["INT64", void 0]
]), el = /* @__PURE__ */ new Set(["number", "FLOAT32", "FLOAT64", "DECIMAL"]), tl = /* @__PURE__ */ new Set(["string", "STRING", "UUID", "DURATION"]), ll = /* @__PURE__ */ new Set(["DATETIME", "TIMESTAMP", "TIMESTAMP_TZ"]), nl = /* @__PURE__ */ new Set(["JSON", "UNION", "object", "array"]);
function Y(e) {
  const t = e.constraints;
  return t == null ? {} : Array.isArray(t) ? Object.fromEntries(t.map((l) => [l.name, l.value])) : t;
}
function Ce(e) {
  const t = Y(e).enum;
  if (Array.isArray(t)) return t;
  const l = e.type === "ARRAY" ? e.parameters?.items : e, n = l?.type === "ENUM" ? l.parameters?.values : void 0;
  return Array.isArray(n) ? n : void 0;
}
function he(e) {
  const t = e.type;
  return ct.has(t) ? "integer" : el.has(t) ? "number" : tl.has(t) ? "text" : t === "TEXT" ? "longText" : t === "boolean" || t === "BOOLEAN" ? "boolean" : t === "ENUM" ? "enum" : t === "date" || t === "DATE" ? "date" : t === "TIME" ? "time" : ll.has(t) ? "datetime" : t === "OBJECT" ? "object" : nl.has(t) ? "json" : "unsupported";
}
function K(e) {
  if (e.type === "ARRAY") {
    if (Ce(e) !== void 0) return "multiEnum";
    const t = e.parameters?.items, l = t !== void 0 ? he(t) : "json";
    return l === "text" ? "tags" : l === "object" ? "objectList" : "json";
  }
  return Y(e).enum !== void 0 && he(e) === "text" ? "enum" : he(e);
}
function je(e) {
  const t = Y(e), l = t.foreignKey ?? t.foreign_key;
  if (typeof l?.ref == "string")
    return { ref: l.ref, field: typeof l.field == "string" ? l.field : "id" };
}
function al(e) {
  const t = e.type === "ARRAY" ? e.parameters?.items : e, l = t?.type === "OBJECT" ? t.parameters?.ref : void 0;
  return typeof l == "string" ? l : void 0;
}
function I(e) {
  return e.label ?? mt(e.name);
}
function mt(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((l) => l.length > 0).map((l, n) => {
    const a = l.length > 1 && l === l.toUpperCase() ? l : l.toLowerCase();
    return n === 0 ? a[0].toUpperCase() + a.slice(1) : a;
  }).join(" ");
}
function ye(e) {
  const t = Y(e);
  return t.nullable === !1 || t.required === !0;
}
function ft(e, t) {
  return !(t === "create" && Y(e).identity !== void 0);
}
function sl(e, t) {
  if (t === "view" || K(e) === "unsupported") return !1;
  const l = Y(e);
  return l.identity === "always" ? !1 : !(t === "edit" && (l.primaryKey === !0 || l.identity !== void 0));
}
function vt(e, t, l = []) {
  const n = new Map(e.fields.map((s) => [s.name, s]));
  return (t === void 0 ? e.fields : t.map((s) => {
    const o = n.get(s);
    if (o === void 0)
      throw new Error(`Model ${e.metadata.name} has no field ${s}`);
    return o;
  })).filter((s) => !l.includes(s.name));
}
function ol(e) {
  const t = e.fields.find((n) => Y(n).primaryKey === !0);
  if (t !== void 0) return t.name;
  const l = e.constraints?.find((n) => n.type === "primaryKey");
  return l?.fields?.length === 1 ? l.fields[0] : void 0;
}
function Ie(e) {
  return Object.fromEntries(e.fields.map((t) => {
    const l = Y(t).default, n = l !== null && typeof l == "object" && "value" in l ? l.value : null;
    return [t.name, n];
  }));
}
const le = (e, t = 2) => String(e).padStart(t, "0"), He = (e) => `${e.getFullYear()}-${le(e.getMonth() + 1)}-${le(e.getDate())}`, We = (e) => `${le(e.getHours())}:${le(e.getMinutes())}:${le(e.getSeconds())}`;
function Xe(e) {
  if (e instanceof Date) return e;
  if (typeof e == "string" && /(Z|[+-]\d\d:?\d\d)$/.test(e)) return new Date(e);
}
function yt(e) {
  return typeof e == "string" && /^\d{4}-\d\d-\d\d$/.test(e);
}
function se(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function Me(e, t) {
  const l = K(e);
  switch (l) {
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t : [];
    case "boolean":
    case "enum":
    case "unsupported":
      return t ?? null;
  }
  if (t == null) return "";
  switch (l) {
    case "date": {
      const n = Xe(t);
      return n !== void 0 ? He(n) : String(t).slice(0, 10);
    }
    case "time":
      return t instanceof Date ? We(t) : String(t);
    case "datetime": {
      const n = Xe(t);
      return n !== void 0 ? `${He(n)}T${We(n)}` : String(t).replace(" ", "T").slice(0, 19);
    }
    case "json":
    case "object":
    case "objectList":
      return JSON.stringify(t, null, 2);
    default:
      return String(t);
  }
}
function oe(e, t) {
  const l = K(e);
  if (l === "multiEnum" || l === "tags")
    return { ok: !0, value: Array.isArray(t) ? t : [] };
  if (se(t)) return { ok: !0, value: null };
  switch (l) {
    case "integer":
    case "number": {
      const n = typeof t == "number" ? t : Number(String(t).trim());
      return Number.isFinite(n) ? { ok: !0, value: n } : { ok: !1, error: "number" };
    }
    case "datetime": {
      if (e.type !== "TIMESTAMP_TZ") return { ok: !0, value: t };
      const n = new Date(String(t));
      return Number.isNaN(n.getTime()) ? { ok: !1, error: "date" } : { ok: !0, value: n.toISOString() };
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
const rl = {
  "=": "equal to",
  "!=": "different from",
  "<": "less than",
  "<=": "at most",
  ">": "greater than",
  ">=": "at least"
}, Qe = {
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
  check: (e, t, l) => `${e} must be ${rl[t]} ${l}`
};
function Ue(e) {
  return e === void 0 ? Qe : { ...Qe, ...e };
}
const il = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, ul = /^-?P(?!$)(\d+(\.\d+)?Y)?(\d+(\.\d+)?M)?(\d+(\.\d+)?W)?(\d+(\.\d+)?D)?(T(?=\d)(\d+(\.\d+)?H)?(\d+(\.\d+)?M)?(\d+(\.\d+)?S)?)?$/;
function dl(e) {
  const [t, l] = String(e).split("e"), n = t.split(".")[1]?.length ?? 0;
  return Math.max(0, n - Number(l ?? 0));
}
const cl = (e) => e instanceof Date ? !Number.isNaN(e.getTime()) : !Number.isNaN(new Date(String(e)).getTime());
function pe(e, t) {
  const l = Ue(t), n = I(e), a = K(e), s = Y(e), o = e.parameters ?? {}, u = [], r = (d, c) => u.push(($) => d($) || c);
  if ((a === "integer" || a === "number") && r((d) => typeof d == "number" && Number.isFinite(d), l.number(n)), a === "integer") {
    r((c) => Number.isInteger(c), l.integer(n));
    const d = ct.get(e.type);
    d !== void 0 && (r((c) => c >= d[0], l.min(n, d[0])), r((c) => c <= d[1], l.max(n, d[1])));
  }
  if (e.type === "DECIMAL" && typeof o.scale == "number" && r((d) => dl(d) <= o.scale, l.decimals(n, o.scale)), typeof s.min == "number" && r((d) => d >= s.min, l.min(n, s.min)), typeof s.max == "number" && r((d) => d <= s.max, l.max(n, s.max)), e.type === "STRING" && typeof o.length == "number" && r((d) => String(d).length <= o.length, l.maxLength(n, o.length)), e.type === "UUID" && r((d) => il.test(String(d)), l.uuid(n)), e.type === "DURATION" && r((d) => ul.test(String(d)), l.duration(n)), typeof s.regex == "string" && e.type !== "ARRAY") {
    const d = new RegExp(s.regex);
    r((c) => d.test(String(c)), l.pattern(n, s.regex));
  }
  const m = Ce(e);
  m !== void 0 && r(
    (d) => Array.isArray(d) ? d.every((c) => m.includes(c)) : m.includes(d),
    l.oneOf(n, m)
  ), (a === "date" || a === "datetime") && r(cl, l.date(n));
  const g = ye(e);
  return [(d) => {
    if (se(d)) return g ? l.required(n) : !0;
    for (const c of u) {
      const $ = c(d);
      if ($ !== !0) return $;
    }
    return !0;
  }];
}
function ml(e, t) {
  const l = Ue(t), n = I(e), a = pe(e, t);
  return [(s) => {
    const o = oe(e, s);
    if (!o.ok) return l[o.error](n);
    for (const u of a) {
      const r = u(o.value);
      if (r !== !0) return r;
    }
    return !0;
  }];
}
const _e = (e) => e instanceof Date ? e.getTime() : e;
function fl(e, t, l) {
  switch (e) {
    case "=":
      return t === l;
    case "!=":
      return t !== l;
    case "<":
      return t < l;
    case "<=":
      return t <= l;
    case ">":
      return t > l;
    case ">=":
      return t >= l;
  }
}
function vl(e, t, l) {
  const n = Ue(l), a = new Map(e.fields.map((u) => [u.name, u])), s = (u) => {
    const r = a.get(u);
    return r !== void 0 ? I(r) : u;
  }, o = [];
  for (const u of e.constraints ?? []) {
    if (u.type !== "check" || u.rule === void 0) continue;
    const r = u.rule, m = t[r.field], g = r.otherField !== void 0 ? t[r.otherField] : r.value;
    if (!(se(m) || se(g)) && !fl(r.op, _e(m), _e(g))) {
      const d = r.otherField !== void 0 ? s(r.otherField) : String(r.value);
      o.push(n.check(s(r.field), r.op, d));
    }
  }
  return o;
}
const et = 60;
function tt(e) {
  if (e instanceof Date) return e;
  const t = String(e), l = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return l !== null ? new Date(Number(l[1]), Number(l[2]) - 1, Number(l[3])) : new Date(t);
}
function we(e, t, l) {
  if (t == null) return "";
  switch (K(e)) {
    case "integer":
    case "number": {
      if (typeof t != "number") return String(t);
      const n = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return new Intl.NumberFormat(l, typeof n == "number" ? { minimumFractionDigits: n, maximumFractionDigits: n } : { maximumFractionDigits: 20 }).format(t);
    }
    case "boolean":
      return t ? "Yes" : "No";
    case "date": {
      const n = tt(t);
      return Number.isNaN(n.getTime()) ? String(t) : n.toLocaleDateString(l);
    }
    case "datetime": {
      const n = tt(t);
      return Number.isNaN(n.getTime()) ? String(t) : n.toLocaleString(l);
    }
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t.join(", ") : String(t);
    case "json":
    case "object":
    case "objectList": {
      const n = JSON.stringify(t);
      return n.length > et ? `${n.slice(0, et - 1)}…` : n;
    }
    case "unsupported":
      return t instanceof Uint8Array ? `${t.length} bytes` : String(t);
    default:
      return String(t);
  }
}
function lt(e) {
  if (typeof e == "function") return e;
  const t = new Map(Array.isArray(e) ? e.map((l) => [l.metadata.name, l]) : Object.entries(e));
  return (l) => t.get(l);
}
const yl = { "=": "=", "!=": "≠", "<": "<", "<=": "≤", ">": ">", ">=": "≥" }, De = (e) => {
  const t = mt(e);
  return t.charAt(0).toLowerCase() + t.slice(1);
}, pl = {
  sortBy: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  clearFilters: "Clear filters",
  time: "Time",
  name: De
};
function gl(...e) {
  return Object.assign({}, pl, ...e.filter((t) => t !== void 0));
}
const pt = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function bl(e) {
  return e.fields.some((t) => t.sortable !== void 0 || t.filterable !== void 0) || e.sortings !== void 0 || e.filters !== void 0;
}
const gt = (e) => Qt(e), Re = (e) => _t(e);
function re(e, t) {
  return e.fields.find((l) => l.name === t);
}
function hl(e, t, l) {
  const n = l?.name ?? De;
  if (t.field === void 0) return pt(n(t.key));
  const a = I(re(e, t.field));
  return t.definitionName === "" ? a : `${a}: ${n(t.definitionName)}`;
}
function bt(e, t, l) {
  const n = l?.name ?? De;
  if (t.scope === "model") return pt(n(t.name));
  const a = I(re(e, t.field)), s = t.definitionName !== "" ? `${a}: ${n(t.definitionName)}` : a;
  if (t.predicate !== void 0) return t.definitionName !== "" ? s : `${a}: ${n(t.predicate)}`;
  const o = t.op === "=" && t.input === "value" ? "" : ` ${yl[t.op]}`;
  if (t.input === "value") return `${s}${o}`;
  if (t.definitionName !== "") return s;
  const u = t.otherField !== void 0 ? I(re(e, t.otherField)) : String(t.value);
  return `${a}${o} ${u}`;
}
function de(e, t, l) {
  const n = t.valueType === "field" || t.valueType === void 0, a = t.valueType === "field" || t.valueType === void 0 ? re(e, t.field) : t.valueType, s = n && (t.op === "=" || t.op === "!=") ? je(re(e, t.field)) : void 0;
  return {
    name: t.name,
    label: bt(e, t, l),
    type: a.type,
    ...a.parameters !== void 0 ? { parameters: a.parameters } : {},
    ...s !== void 0 ? { constraints: { foreignKey: s } } : {}
  };
}
function Pe(e, t) {
  return e.input === "switch" ? t === !0 : !se(t);
}
function ne(e, t, l, n) {
  const a = e?.[t];
  if (a === void 0) throw new Error(`No ${l} ${t}: give it to the table in ${l === "function" ? "functions" : "predicates"}`);
  return a(...n);
}
const me = (e) => e instanceof Date ? e.getTime() : e;
function Vl(e, t, l) {
  if (e == null || l === null || l === void 0) return !1;
  const n = me(e), a = me(l);
  switch (t) {
    case "=":
      return n === a;
    case "!=":
      return n !== a;
    case "<":
      return n < a;
    case "<=":
      return n <= a;
    case ">":
      return n > a;
    case ">=":
      return n >= a;
  }
}
function kl(e, t, l, n) {
  if (e.search !== void 0) {
    const r = String(l).toLocaleLowerCase();
    return e.search.some((m) => t[m] !== null && t[m] !== void 0 && String(t[m]).toLocaleLowerCase().includes(r));
  }
  const a = e.input === "value" ? [l] : [];
  if (e.predicate !== void 0) {
    const r = e.scope === "field" ? [t[e.field], t, ...a] : [t, ...a];
    return ne(n.predicates, e.predicate, "predicate", r) === !0;
  }
  const s = t[e.field], o = e.function !== void 0 ? ne(n.functions, e.function, "function", [s, t]) : s, u = e.input === "value" ? l : e.otherField !== void 0 ? t[e.otherField] : e.value;
  return Vl(o, e.op, u);
}
function $l(e, t, l) {
  if (t.input !== "value" || t.search !== void 0 || !yt(l)) return l;
  const n = de(e, t);
  if (K(n) !== "datetime") return l;
  const a = oe(n, `${l}T00:00:00`);
  return a.ok ? a.value : l;
}
function Sl(e, t, l, n = {}) {
  const a = Re(e).filter((o) => Pe(o, l[o.name]));
  if (a.length === 0) return t;
  const s = a.map((o) => $l(e, o, l[o.name]));
  return t.filter((o) => a.every((u, r) => kl(u, o, s[r], n)));
}
function nt(e, t, l, n = "last") {
  const a = e == null, s = t == null;
  if (a || s) return a === s ? 0 : a === (n === "first") ? -1 : 1;
  const o = me(e), u = me(t);
  return (typeof o == "string" && typeof u == "string" ? o.localeCompare(u) : o < u ? -1 : o > u ? 1 : 0) * l;
}
function fe(e, t) {
  const l = gt(e);
  return l.find((n) => n.key === t) ?? l.find((n) => n.field === t);
}
function xl(e, t, l, n = {}) {
  const a = l.map((s) => {
    const o = fe(e, s.key);
    if (o === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${s.key}`);
    const u = s.order === "desc" ? -1 : 1;
    if (o.sortKeys !== void 0) {
      const d = o.sortKeys.map((c) => ({
        value: ($) => c.field === void 0 ? ne(n.functions, c.function, "function", [$]) : c.function !== void 0 ? ne(n.functions, c.function, "function", [$[c.field], $]) : $[c.field],
        sign: c.direction === "desc" ? -1 : 1,
        nulls: c.nulls
      }));
      return (c, $) => {
        for (const V of d) {
          const y = nt(V.value(c), V.value($), V.sign * u, V.nulls);
          if (y !== 0) return y;
        }
        return 0;
      };
    }
    const { field: r, definition: m } = o, g = (d) => m.function !== void 0 ? ne(n.functions, m.function, "function", [d[r], d]) : d[r];
    return (d, c) => nt(g(d), g(c), u, m.nulls);
  });
  return a.length === 0 ? t : [...t].sort((s, o) => {
    for (const u of a) {
      const r = u(s, o);
      if (r !== 0) return r;
    }
    return 0;
  });
}
function Tl(e, t) {
  return t.map((l) => {
    const n = fe(e, l.key);
    if (n === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${l.key}`);
    return l.order === "desc" ? `-${n.key}` : n.key;
  });
}
function Ml(e, t) {
  const l = {};
  t.itemsPerPage > 0 && (l.limit = t.itemsPerPage, l.offset = (t.page - 1) * t.itemsPerPage);
  const n = Tl(e, t.sort);
  n.length > 0 && (l.sort = n.join(","));
  for (const a of Re(e))
    Pe(a, t.filters[a.name]) && (l[a.name] = t.filters[a.name]);
  return l;
}
const ve = (e) => e.form ?? {}, ht = (e) => e.form ?? {};
function wl(e) {
  const { label: t, hint: l } = ve(e);
  return t === void 0 && l === void 0 ? e : Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    ...t !== void 0 ? { label: t } : {},
    ...l !== void 0 ? { description: l } : {}
  });
}
function Ol(e) {
  const t = new Map(e.map((s) => [s.value, { ...s }])), l = (s) => s.parent === void 0 || s.parent === null ? void 0 : t.get(s.parent), n = (s, o) => {
    const u = /* @__PURE__ */ new Set();
    for (let r = s; r !== void 0 && !u.has(r.value); r = l(r)) {
      if (r.value === o) return !0;
      u.add(r.value);
    }
    return !1;
  }, a = [];
  for (const s of t.values()) {
    const o = l(s);
    o === void 0 || n(o, s.value) ? a.push(s) : (o.children ??= []).push(s);
  }
  return a;
}
function Fl(e, t, l = 40) {
  const n = [], a = [];
  let s = 0;
  const o = (u) => {
    s++;
    let r = !1;
    for (const m of u.children ?? []) r = o(m) || r;
    return u.children && (n.push(u.value), r && a.push(u.value)), r || t.has(u.value);
  };
  return e.forEach(o), s <= l ? n : a;
}
function Nl(e, t, l = "") {
  const n = l.trim().toLocaleLowerCase(), a = [], s = /* @__PURE__ */ new Map(), o = (r) => {
    let m = r.title.toLocaleLowerCase().includes(n);
    for (const g of r.children ?? []) m = o(g) || m;
    return s.set(r.value, m), m;
  };
  n && e.forEach(o);
  const u = (r, m, g) => {
    const d = n !== "" && r.title.toLocaleLowerCase().includes(n);
    if (n && !g && !s.get(r.value)) return;
    const c = r.children !== void 0, $ = n !== "" && !g && (r.children ?? []).some((y) => s.get(y.value)), V = c && ($ || t.has(r.value));
    if (a.push({ node: r, depth: m, branch: c, open: V }), V) for (const y of r.children) u(y, m + 1, g || d && t.has(r.value));
  };
  for (const r of e) u(r, 0, !1);
  return a;
}
const Al = {
  search: "Search",
  noItems: "No items",
  selectedNotListed: "Selected, not listed",
  clear: "Clear",
  expand: "Expand",
  collapse: "Collapse"
}, at = /* @__PURE__ */ Symbol("vuetify-bridge models"), Ll = () => {
};
function Vt(e) {
  const t = W(at, void 0), l = v(() => {
    const n = e();
    return n !== void 0 ? lt(n) : t === void 0 ? Ll : H(t) ? t.value : lt(t);
  });
  return Fe(at, l), l;
}
const El = /* @__PURE__ */ Symbol("vuetify-bridge references");
function kt() {
  return W(El, void 0);
}
const st = (e, t) => e === t || JSON.stringify(e) === JSON.stringify(t);
function ie(e, t, l) {
  const n = q(Me(e(), t.value));
  return B(n, (a) => {
    const s = oe(e(), a);
    s.ok && !st(s.value, t.value) && (t.value = s.value);
  }), B([t, e], ([a]) => {
    const s = oe(e(), n.value);
    (!s.ok || !st(s.value, a)) && (n.value = Me(e(), a));
  }, { deep: !0 }), {
    input: n,
    kind: v(() => K(e())),
    label: v(() => I(e())),
    hint: v(() => e().description),
    required: v(() => ye(e())),
    rules: v(() => ml(e(), l()))
  };
}
const Cl = /* @__PURE__ */ j({
  __name: "ModelBooleanField",
  props: /* @__PURE__ */ C({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = A(e, "modelValue"), { input: n, label: a, hint: s, rules: o } = ie(() => t.field, l, () => t.messages);
    return (u, r) => (h(), T(i(Le), {
      modelValue: i(n),
      "onUpdate:modelValue": r[0] || (r[0] = (m) => H(n) ? n.value = m : null),
      label: i(a),
      hint: i(s),
      "persistent-hint": i(s) !== void 0,
      rules: i(o),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "persistent-hint", "rules", "readonly"]));
  }
}), jl = /* @__PURE__ */ j({
  __name: "ModelInputControl",
  props: /* @__PURE__ */ C({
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
    const t = e, l = A(e, "modelValue"), { input: n, label: a, hint: s, rules: o } = ie(() => t.field, l, () => t.messages);
    return (u, r) => (h(), T(ee(e.control), {
      modelValue: i(n),
      "onUpdate:modelValue": r[0] || (r[0] = (m) => H(n) ? n.value = m : null),
      label: i(a),
      hint: i(s),
      rules: i(o),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"]));
  }
}), Oe = /* @__PURE__ */ Symbol("FormComponents"), $t = (e) => (t) => typeof t != "string" ? t : e()[t] ?? ee(t);
function Il(e) {
  const t = W(Oe, {}), l = v(() => ({ ...i(t), ...e() }));
  return Fe(Oe, l), $t(() => l.value);
}
function Ul() {
  const e = W(Oe, {});
  return $t(() => i(e));
}
const St = /* @__PURE__ */ Symbol("FormFields");
function Dl(e) {
  Fe(St, e);
}
function Rl() {
  const e = W(St, void 0);
  if (e === void 0) throw new Error("ModelFormField must be inside a ModelForm or ModelFields");
  return e;
}
function ot(e, t) {
  if (typeof e == "string") return !1;
  const l = e.props;
  return Array.isArray(l) ? l.includes(t) : typeof l == "object" && l !== null && t in l;
}
const Pl = j({
  name: "ModelFormField",
  inheritAttrs: !1,
  props: {
    /** Name of the field. */
    name: { type: String, required: !0 },
    /** The field itself, instead of looking it up by name. */
    field: { type: Object, default: void 0 }
  },
  setup(e, { attrs: t }) {
    const l = Rl(), n = Ul(), a = v(() => {
      if (e.field !== void 0) return e.field;
      const s = l.model(), o = s.fields.find((u) => u.name === e.name);
      if (o === void 0) throw new Error(`Model ${s.metadata.name} has no field ${e.name}`);
      return o;
    });
    return () => {
      const s = ve(a.value), o = wl(a.value), u = l.mode();
      if (s.hidden === !0 || !ft(o, u)) return null;
      const r = l.record.value[o.name], m = (V) => l.update(o.name, V), g = !sl(o, u), d = l.messages(), c = l.slots[`field.${o.name}`], $ = () => {
        if (c !== void 0) return c({ field: o, value: r, update: m, readonly: g });
        const V = { ...s.props, ...t, modelValue: r, "onUpdate:modelValue": m, field: o, readonly: g, messages: d };
        if (s.control === void 0) return ue(xt, { ...V, mode: u });
        const y = n(s.control);
        return ot(y, "field") ? ue(y, ot(y, "mode") ? { ...V, mode: u } : V) : ue(jl, { ...V, control: y });
      };
      return s.row === void 0 ? $() : ue(
        n(s.row),
        { field: o, value: r, update: m, readonly: g, mode: u, record: l.record.value },
        { default: $ }
      );
    };
  }
}), Be = /* @__PURE__ */ j({
  __name: "ModelFields",
  props: /* @__PURE__ */ C({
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
    const t = e, l = A(e, "modelValue"), n = Ne(), a = v(() => vt(t.model, t.fields ?? ht(t.model).order, t.exclude).filter((g) => ft(g, t.mode) && ve(g).hidden !== !0)), s = v(() => vl(t.model, l.value, t.messages)), o = [() => s.value.length === 0 || s.value[0]], u = /* @__PURE__ */ new Set(["longText", "json", "tags", "multiEnum", "object", "objectList"]), r = (g) => ve(g).cols ?? (u.has(K(g)) ? 12 : 6);
    function m(g, d) {
      l.value = { ...l.value, [g]: d };
    }
    return Dl({
      model: () => t.model,
      record: l,
      update: m,
      mode: () => t.mode,
      messages: () => t.messages,
      slots: n
    }), (g, d) => (h(), O(P, null, [
      _(g.$slots, "default", {
        fields: a.value,
        record: l.value,
        update: m,
        mode: e.mode
      }, () => [
        x(i(Ut), null, {
          default: k(() => [
            (h(!0), O(P, null, z(a.value, (c) => (h(), T(i(Dt), {
              key: c.name,
              cols: "12",
              md: r(c)
            }, {
              default: k(() => [
                x(i(Pl), {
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
      (h(!0), O(P, null, z(s.value, (c) => (h(), T(i(it), {
        key: c,
        type: "error",
        variant: "tonal",
        density: "compact",
        class: "mb-2"
      }, {
        default: k(() => [
          E(N(c), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      x(i(Ee), {
        "model-value": l.value,
        rules: o,
        class: "d-none",
        "hide-details": ""
      }, null, 8, ["model-value"])
    ], 64));
  }
}), Bl = /* @__PURE__ */ j({
  __name: "ModelObjectField",
  props: /* @__PURE__ */ C({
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
    const t = e, l = A(e, "modelValue"), n = v(() => I(t.field)), a = v(() => ye(t.field)), s = v(() => pe(t.field, t.messages)), o = q(!1), u = v(() => t.readonly ? "view" : o.value ? "create" : t.mode ?? "edit");
    function r() {
      o.value = !0, l.value = Ie(t.model);
    }
    function m() {
      o.value = !1, l.value = null;
    }
    return (g, d) => (h(), T(i(Ee), {
      "model-value": l.value,
      rules: s.value,
      class: "model-object-field"
    }, {
      default: k(() => [
        x(i(ce), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: k(() => [
            x(i(Se), null, {
              append: k(() => [
                l.value == null && !e.readonly ? (h(), T(i(D), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: r
                }, {
                  default: k(() => [...d[1] || (d[1] = [
                    E("Add", -1)
                  ])]),
                  _: 1
                })) : l.value != null && !e.readonly && !a.value ? (h(), T(i(D), {
                  key: 1,
                  variant: "text",
                  size: "small",
                  "prepend-icon": "$delete",
                  onClick: m
                }, {
                  default: k(() => [...d[2] || (d[2] = [
                    E("Remove", -1)
                  ])]),
                  _: 1
                })) : L("", !0)
              ]),
              default: k(() => [
                x(i(xe), { class: "text-body-1" }, {
                  default: k(() => [
                    E(N(n.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), T(i(ut), { key: 0 }, {
                  default: k(() => [
                    E(N(e.field.description), 1)
                  ]),
                  _: 1
                })) : L("", !0)
              ]),
              _: 1
            }),
            l.value != null ? (h(), T(i(Te), { key: 0 }, {
              default: k(() => [
                x(Be, {
                  modelValue: l.value,
                  "onUpdate:modelValue": d[0] || (d[0] = (c) => l.value = c),
                  model: e.model,
                  mode: u.value,
                  messages: e.messages
                }, null, 8, ["modelValue", "model", "mode", "messages"])
              ]),
              _: 1
            })) : L("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "rules"]));
  }
}), Kl = {
  key: 0,
  class: "text-medium-emphasis"
}, ql = /* @__PURE__ */ j({
  __name: "ModelObjectListField",
  props: /* @__PURE__ */ C({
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
    const t = e, l = A(e, "modelValue"), n = v(() => l.value ?? []), a = v(() => I(t.field)), s = v(() => I({ name: t.model.metadata.name })), o = v(() => pe(t.field, t.messages));
    let u = 0;
    const r = q([]), m = q(/* @__PURE__ */ new Set());
    B(() => n.value.length, (y) => {
      r.value.length !== y && (r.value = Array.from({ length: y }, () => u++));
    }, { immediate: !0 });
    const g = (y) => t.readonly ? "view" : m.value.has(r.value[y]) ? "create" : t.mode ?? "edit";
    function d(y, b) {
      l.value = n.value.map((p, f) => f === y ? b : p);
    }
    function c() {
      const y = u++;
      r.value = [...r.value, y], m.value = new Set(m.value).add(y), l.value = [...n.value, Ie(t.model)];
    }
    function $(y) {
      r.value = r.value.filter((b, p) => p !== y), l.value = n.value.filter((b, p) => p !== y);
    }
    function V(y, b) {
      const p = (f) => {
        const w = [...f];
        return [w[y], w[y + b]] = [w[y + b], w[y]], w;
      };
      r.value = p(r.value), l.value = p(n.value);
    }
    return (y, b) => (h(), T(i(Ee), {
      "model-value": n.value,
      rules: o.value,
      class: "model-object-list-field"
    }, {
      default: k(() => [
        x(i(ce), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: k(() => [
            x(i(Se), null, {
              append: k(() => [
                e.readonly ? L("", !0) : (h(), T(i(D), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: c
                }, {
                  default: k(() => [
                    E(" Add " + N(s.value.toLowerCase()), 1)
                  ]),
                  _: 1
                }))
              ]),
              default: k(() => [
                x(i(xe), { class: "text-body-1" }, {
                  default: k(() => [
                    E(N(a.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), T(i(ut), { key: 0 }, {
                  default: k(() => [
                    E(N(e.field.description), 1)
                  ]),
                  _: 1
                })) : L("", !0)
              ]),
              _: 1
            }),
            x(i(Te), null, {
              default: k(() => [
                n.value.length === 0 ? (h(), O("p", Kl, "No " + N(s.value.toLowerCase()) + " items.", 1)) : L("", !0),
                (h(!0), O(P, null, z(n.value, (p, f) => (h(), T(i(ce), {
                  key: r.value[f],
                  variant: "tonal",
                  class: "mb-3",
                  "aria-label": `${s.value} ${f + 1}`
                }, {
                  default: k(() => [
                    x(i(Se), null, Ae({
                      default: k(() => [
                        x(i(xe), { class: "text-body-2" }, {
                          default: k(() => [
                            E(N(s.value) + " " + N(f + 1), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, [
                      e.readonly ? void 0 : {
                        name: "append",
                        fn: k(() => [
                          x(i(D), {
                            icon: "$expand",
                            variant: "text",
                            size: "small",
                            disabled: f === n.value.length - 1,
                            "aria-label": `Move ${s.value} ${f + 1} down`,
                            onClick: (w) => V(f, 1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          x(i(D), {
                            icon: "$collapse",
                            variant: "text",
                            size: "small",
                            disabled: f === 0,
                            "aria-label": `Move ${s.value} ${f + 1} up`,
                            onClick: (w) => V(f, -1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          x(i(D), {
                            icon: "$delete",
                            variant: "text",
                            size: "small",
                            "aria-label": `Remove ${s.value} ${f + 1}`,
                            onClick: (w) => $(f)
                          }, null, 8, ["aria-label", "onClick"])
                        ]),
                        key: "0"
                      }
                    ]), 1024),
                    x(i(Te), null, {
                      default: k(() => [
                        x(Be, {
                          "model-value": p,
                          model: e.model,
                          mode: g(f),
                          messages: e.messages,
                          "onUpdate:modelValue": (w) => d(f, w)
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
}), zl = /* @__PURE__ */ j({
  __name: "ModelReferenceField",
  props: /* @__PURE__ */ C({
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
    const t = e, l = A(e, "modelValue"), n = kt(), a = v(() => je(t.field)), s = q([]), o = q(!1), u = v(() => pe(t.field, t.messages)), r = v(() => ye(t.field)), m = (p) => p != null && p !== "", g = () => s.value.find((p) => p.value === l.value);
    function d(p) {
      const f = g();
      return f !== void 0 && !p.some((w) => w.value === f.value) ? [f, ...p] : p;
    }
    let c = 0;
    async function $(p) {
      if (n === void 0 || a.value === void 0) return;
      const f = ++c;
      o.value = !0;
      try {
        const w = await n.search(a.value, p);
        f === c && (s.value = d(w));
      } catch {
      } finally {
        f === c && (o.value = !1);
      }
    }
    async function V() {
      if (!m(l.value) || g() !== void 0 || n === void 0 || a.value === void 0) return;
      const p = l.value;
      let f;
      try {
        f = await n.get(a.value, p);
      } catch {
        f = void 0;
      }
      l.value === p && g() === void 0 && (s.value = [f ?? { value: p, title: `#${String(p)}` }, ...s.value]);
    }
    let y;
    function b(p) {
      p !== null && p === g()?.title || (clearTimeout(y), y = setTimeout(() => $(p ?? ""), t.debounce));
    }
    return Lt(async () => {
      await V(), await $("");
    }), B(l, V), B(a, () => $("")), (p, f) => (h(), T(i(Rt), {
      modelValue: l.value,
      "onUpdate:modelValue": f[0] || (f[0] = (w) => l.value = w),
      items: s.value,
      label: i(I)(e.field),
      hint: e.field.description,
      rules: u.value,
      readonly: e.readonly,
      loading: o.value,
      clearable: !r.value && !e.readonly,
      "no-filter": "",
      "onUpdate:search": b
    }, null, 8, ["modelValue", "items", "label", "hint", "rules", "readonly", "loading", "clearable"]));
  }
}), Yl = /* @__PURE__ */ Symbol("vuetify-bridge enum titles");
function Jl() {
  const e = W(Yl, void 0);
  return (t, l) => {
    const n = i(e);
    return n !== void 0 ? n(t, l) : t;
  };
}
const Ve = /* @__PURE__ */ j({
  __name: "ModelSelectField",
  props: /* @__PURE__ */ C({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = A(e, "modelValue"), { input: n, kind: a, label: s, hint: o, required: u, rules: r } = ie(() => t.field, l, () => t.messages), m = Jl(), g = v(() => (Ce(t.field) ?? []).map((d) => ({ value: d, title: m(d, t.field) })));
    return (d, c) => i(a) === "tags" ? (h(), T(i(Pt), {
      key: 0,
      modelValue: i(n),
      "onUpdate:modelValue": c[0] || (c[0] = ($) => H(n) ? n.value = $ : null),
      label: i(s),
      hint: i(o),
      rules: i(r),
      readonly: e.readonly,
      multiple: "",
      chips: "",
      "closable-chips": "",
      "hide-no-data": ""
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"])) : (h(), T(i(dt), {
      key: 1,
      modelValue: i(n),
      "onUpdate:modelValue": c[1] || (c[1] = ($) => H(n) ? n.value = $ : null),
      items: g.value,
      multiple: i(a) === "multiEnum",
      chips: i(a) === "multiEnum",
      clearable: !i(u) && !e.readonly,
      label: i(s),
      hint: i(o),
      rules: i(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "items", "multiple", "chips", "clearable", "label", "hint", "rules", "readonly"]));
  }
}), Q = /* @__PURE__ */ j({
  __name: "ModelTextField",
  props: /* @__PURE__ */ C({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = A(e, "modelValue"), { input: n, kind: a, label: s, hint: o, rules: u } = ie(() => t.field, l, () => t.messages), r = {
      integer: "number",
      number: "number",
      date: "date",
      time: "time",
      datetime: "datetime-local"
    }, m = v(() => r[a.value] ?? "text"), g = v(() => {
      switch (a.value) {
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
    }), d = v(() => t.field.type === "STRING" && typeof t.field.parameters?.length == "number" ? t.field.parameters.length : void 0);
    return (c, $) => (h(), T(i(ae), {
      modelValue: i(n),
      "onUpdate:modelValue": $[0] || ($[0] = (V) => H(n) ? n.value = V : null),
      type: m.value,
      step: g.value,
      counter: d.value,
      label: i(s),
      hint: i(o),
      rules: i(u),
      readonly: e.readonly
    }, null, 8, ["modelValue", "type", "step", "counter", "label", "hint", "rules", "readonly"]));
  }
}), Gl = /* @__PURE__ */ j({
  __name: "ModelTextareaField",
  props: /* @__PURE__ */ C({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = A(e, "modelValue"), { input: n, kind: a, label: s, hint: o, rules: u } = ie(() => t.field, l, () => t.messages);
    return (r, m) => (h(), T(i(Bt), {
      modelValue: i(n),
      "onUpdate:modelValue": m[0] || (m[0] = (g) => H(n) ? n.value = g : null),
      class: rt({ "model-json-field": i(a) !== "longText" }),
      label: i(s),
      hint: i(o),
      rules: i(u),
      readonly: e.readonly,
      "auto-grow": "",
      rows: "3"
    }, null, 8, ["modelValue", "class", "label", "hint", "rules", "readonly"]));
  }
}), ge = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, a] of t)
    l[n] = a;
  return l;
}, ke = /* @__PURE__ */ ge(Gl, [["__scopeId", "data-v-9ba3dee9"]]), xt = /* @__PURE__ */ j({
  __name: "ModelField",
  props: /* @__PURE__ */ C({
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
    const t = e, l = A(e, "modelValue"), n = {
      integer: Q,
      number: Q,
      text: Q,
      date: Q,
      time: Q,
      datetime: Q,
      longText: ke,
      json: ke,
      boolean: Cl,
      enum: Ve,
      multiEnum: Ve,
      tags: Ve,
      object: Bl,
      objectList: ql
    }, a = Vt(() => t.models), s = kt(), o = v(() => K(t.field)), u = v(() => {
      const m = al(t.field);
      return m !== void 0 ? a.value(m) : void 0;
    }), r = v(() => {
      if (s !== void 0 && je(t.field) !== void 0) return zl;
      if (o.value !== "unsupported")
        return (o.value === "object" || o.value === "objectList") && u.value === void 0 ? ke : n[o.value];
    });
    return (m, g) => r.value === void 0 ? (h(), T(i(ae), {
      key: 0,
      "model-value": i(we)(e.field, l.value),
      label: i(I)(e.field),
      hint: e.field.description,
      readonly: ""
    }, null, 8, ["model-value", "label", "hint"])) : u.value !== void 0 ? (h(), T(ee(r.value), {
      key: 1,
      modelValue: l.value,
      "onUpdate:modelValue": g[0] || (g[0] = (d) => l.value = d),
      field: e.field,
      model: u.value,
      mode: e.mode,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "model", "mode", "readonly", "messages"])) : (h(), T(ee(r.value), {
      key: 2,
      modelValue: l.value,
      "onUpdate:modelValue": g[1] || (g[1] = (d) => l.value = d),
      field: e.field,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "readonly", "messages"]));
  }
}), Zl = {
  key: 1,
  class: "d-flex ga-2"
}, $n = /* @__PURE__ */ j({
  __name: "ModelForm",
  props: /* @__PURE__ */ C({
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
  emits: /* @__PURE__ */ C(["submit", "cancel"], ["update:modelValue"]),
  setup(e, { expose: t, emit: l }) {
    const n = e, a = A(e, "modelValue"), s = l;
    Vt(() => n.models);
    const o = Il(() => n.components), u = Ne(), r = v(() => Object.keys(u).filter((y) => y.startsWith("field."))), m = v(() => ht(n.model)), g = v(() => ({
      submit: $,
      cancel: V,
      validate: c,
      mode: n.mode,
      record: a.value,
      submitText: n.submitText ?? m.value.submitText ?? "Save",
      cancelText: n.cancelText ?? m.value.cancelText ?? "Cancel"
    })), d = q();
    async function c() {
      return (await d.value?.validate())?.valid ?? !1;
    }
    async function $() {
      await c() && s("submit", a.value);
    }
    function V() {
      s("cancel");
    }
    return B(() => n.mode, (y) => {
      y === "create" && (a.value = { ...Ie(n.model), ...a.value });
    }, { immediate: !0 }), t({
      validate: c,
      resetValidation: () => d.value?.resetValidation()
    }), (y, b) => (h(), T(i(Kt), {
      ref_key: "form",
      ref: d,
      onSubmit: Et($, ["prevent"])
    }, {
      default: k(() => [
        x(Be, {
          modelValue: a.value,
          "onUpdate:modelValue": b[0] || (b[0] = (p) => a.value = p),
          model: e.model,
          mode: e.mode,
          fields: e.fields,
          exclude: e.exclude,
          messages: e.messages
        }, Ae({ _: 2 }, [
          i(u).default ? {
            name: "default",
            fn: k((p) => [
              _(y.$slots, "default", te($e(p)))
            ]),
            key: "0"
          } : void 0,
          z(r.value, (p) => ({
            name: p,
            fn: k((f) => [
              _(y.$slots, p, te($e(f)))
            ])
          }))
        ]), 1032, ["modelValue", "model", "mode", "fields", "exclude", "messages"]),
        e.mode !== "view" ? _(y.$slots, "actions", te(Z({ key: 0 }, g.value)), () => [
          e.hideActions ? L("", !0) : (h(), O(P, { key: 0 }, [
            m.value.actions !== void 0 ? (h(), T(ee(i(o)(m.value.actions)), te(Z({ key: 0 }, g.value)), null, 16)) : (h(), O("div", Zl, [
              x(i(qt)),
              x(i(D), {
                variant: "text",
                onClick: V
              }, {
                default: k(() => [
                  E(N(g.value.cancelText), 1)
                ]),
                _: 1
              }),
              x(i(D), {
                type: "submit",
                color: "primary"
              }, {
                default: k(() => [
                  E(N(g.value.submitText), 1)
                ]),
                _: 1
              })
            ]))
          ], 64))
        ]) : L("", !0)
      ]),
      _: 3
    }, 512));
  }
}), Hl = ["aria-label"], Wl = /* @__PURE__ */ j({
  inheritAttrs: !1,
  __name: "ModelDateTimeFilter",
  props: /* @__PURE__ */ C({
    field: {},
    timeLabel: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = A(e, "modelValue"), n = q(""), a = q(""), s = v(() => {
      if (!n.value || n.value < "1000") return null;
      if (!a.value) return n.value;
      const o = oe(t.field, `${n.value}T${a.value}`);
      return o.ok ? o.value : null;
    });
    return B(l, (o) => {
      if ((o ?? null) === s.value) return;
      const u = yt(o) ? o : String(Me(t.field, o));
      n.value = u.slice(0, 10), a.value = u.slice(11).replace(/^(\d\d:\d\d):00$/, "$1");
    }, { immediate: !0 }), B(s, (o) => {
      o !== (l.value ?? null) && (l.value = o);
    }), (o, u) => (h(), O("div", {
      class: rt(["model-date-time-filter", o.$attrs.class]),
      role: "group",
      "aria-label": i(I)(e.field)
    }, [
      x(i(ae), Z({ ...o.$attrs, class: void 0 }, {
        modelValue: n.value,
        "onUpdate:modelValue": u[0] || (u[0] = (r) => n.value = r),
        type: "date",
        max: "9999-12-31",
        label: i(I)(e.field)
      }), null, 16, ["modelValue", "label"]),
      x(i(ae), Z({ ...o.$attrs, class: void 0 }, {
        modelValue: a.value,
        "onUpdate:modelValue": u[1] || (u[1] = (r) => a.value = r),
        type: "time",
        label: e.timeLabel,
        disabled: !n.value,
        class: "model-date-time-filter-time"
      }), null, 16, ["modelValue", "label", "disabled"])
    ], 10, Hl));
  }
}), Xl = /* @__PURE__ */ ge(Wl, [["__scopeId", "data-v-828a115b"]]), Ql = /* @__PURE__ */ Symbol("vuetify-bridge list texts");
function _l(e) {
  const t = W(Ql, void 0);
  return v(() => gl(i(t), e()));
}
const en = { class: "model-table-filters d-flex flex-wrap align-center ga-3" }, tn = {
  key: 0,
  class: "d-flex align-center"
}, ln = /* @__PURE__ */ j({
  __name: "ModelTableFilters",
  props: /* @__PURE__ */ C({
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
    const t = e, l = _l(() => t.texts), n = A(e, "filters"), a = A(e, "sort"), s = v(() => t.filterOptions.filter((V) => V.input === "value")), o = (V) => K(de(t.model, V)) === "datetime", u = v(() => t.filterOptions.filter((V) => V.input === "switch")), r = v(() => t.filterOptions.some((V) => Pe(V, n.value[V.name])));
    function m(V, y) {
      const b = { ...n.value };
      y == null || y === "" || y === !1 ? delete b[V] : b[V] = y, n.value = b;
    }
    const g = v(() => t.sortOptions.find((V) => V.key === a.value[0]?.key)), d = v(() => t.sortOptions.map((V) => ({ title: hl(t.model, V, l.value), value: V.key })));
    function c(V) {
      const y = t.sortOptions.find((b) => b.key === V);
      a.value = y !== void 0 ? [{ key: y.key, order: y.directions[0] }] : [];
    }
    function $() {
      const [V, ...y] = a.value;
      a.value = [{ key: V.key, order: V.order === "asc" ? "desc" : "asc" }, ...y];
    }
    return (V, y) => (h(), O("div", en, [
      (h(!0), O(P, null, z(s.value, (b) => (h(), O(P, {
        key: b.name
      }, [
        o(b) ? (h(), T(Xl, {
          key: 0,
          field: i(de)(e.model, b, i(l)),
          "time-label": i(l).time,
          "model-value": n.value[b.name] ?? null,
          class: "model-table-filter model-table-filter-wide",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": (p) => m(b.name, p)
        }, null, 8, ["field", "time-label", "model-value", "onUpdate:modelValue"])) : (h(), T(xt, {
          key: 1,
          field: i(de)(e.model, b, i(l)),
          "model-value": n.value[b.name] ?? null,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": (p) => m(b.name, p)
        }, null, 8, ["field", "model-value", "onUpdate:modelValue"]))
      ], 64))), 128)),
      (h(!0), O(P, null, z(u.value, (b) => (h(), T(i(Le), {
        key: b.name,
        label: i(bt)(e.model, b, i(l)),
        "model-value": n.value[b.name] === !0,
        class: "flex-grow-0",
        density: "compact",
        "hide-details": "",
        "onUpdate:modelValue": (p) => m(b.name, p === !0)
      }, null, 8, ["label", "model-value", "onUpdate:modelValue"]))), 128)),
      e.sortOptions.length > 0 ? (h(), O("div", tn, [
        x(i(dt), {
          "model-value": g.value?.key ?? null,
          items: d.value,
          label: i(l).sortBy,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": c
        }, null, 8, ["model-value", "items", "label"]),
        g.value !== void 0 && g.value.directions.length > 1 ? (h(), T(i(D), {
          key: 0,
          icon: a.value[0].order === "asc" ? "$sortAsc" : "$sortDesc",
          "aria-label": a.value[0].order === "asc" ? i(l).ascending : i(l).descending,
          variant: "text",
          size: "small",
          onClick: $
        }, null, 8, ["icon", "aria-label"])) : L("", !0)
      ])) : L("", !0),
      r.value ? (h(), T(i(D), {
        key: 1,
        variant: "text",
        size: "small",
        onClick: y[0] || (y[0] = (b) => n.value = {})
      }, {
        default: k(() => [
          E(N(i(l).clearFilters), 1)
        ]),
        _: 1
      })) : L("", !0)
    ]));
  }
}), nn = /* @__PURE__ */ ge(ln, [["__scopeId", "data-v-e5750ae5"]]), an = { class: "model-table" }, Sn = /* @__PURE__ */ j({
  inheritAttrs: !1,
  __name: "ModelTable",
  props: /* @__PURE__ */ C({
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
  emits: /* @__PURE__ */ C(["update:query"], ["update:filters", "update:sort", "update:page", "update:itemsPerPage"]),
  setup(e, { emit: t }) {
    const l = e, n = A(e, "filters"), a = A(e, "sort"), s = A(e, "page"), o = A(e, "itemsPerPage"), u = t, r = Ne(), m = /* @__PURE__ */ new Set(["integer", "number"]), g = /* @__PURE__ */ new Set(["json", "object", "objectList", "tags", "multiEnum", "unsupported"]), d = v(() => vt(l.model, l.fields, l.exclude)), c = v(() => bl(l.model)), $ = v(() => l.itemsLength !== void 0), V = v(() => c.value ? gt(l.model) : []), y = v(() => c.value ? Re(l.model) : []), b = v(() => new Set(V.value.map((S) => S.field).filter(Boolean))), p = v(() => new Set(d.value.map((S) => S.name))), f = (S) => V.value.find((M) => M.key === S) ?? V.value.find((M) => M.field === S), w = v(() => V.value.filter((S) => S.field === void 0 || !p.value.has(S.field) ? !0 : S.key !== f(S.field)?.key)), Tt = v(() => d.value.map((S) => {
      const M = K(S);
      return {
        title: I(S),
        key: S.name,
        align: m.has(M) ? "end" : "start",
        sortable: c.value ? b.value.has(S.name) : !g.has(M)
      };
    }));
    function Ke(S, M) {
      return M === void 0 ? S.directions[0] : M === S.directions[0] ? S.directions[1] : void 0;
    }
    const be = v({
      get: () => a.value.map((S) => {
        const M = fe(l.model, S.key)?.field;
        return M !== void 0 && p.value.has(M) ? { key: M, order: S.order } : S;
      }),
      set: (S) => {
        const M = be.value, F = (U) => a.value.find((R) => fe(l.model, R.key)?.field === U), J = S.flatMap((U) => {
          const R = f(U.key);
          if (R === void 0) return [U];
          const G = F(U.key);
          if (G !== void 0 && M.some((Ge) => Ge.key === U.key && Ge.order === U.order)) return [G];
          const Je = Ke(R, G?.order);
          return Je === void 0 ? [] : [{ key: U.key, order: Je }];
        });
        if (!S.some((U) => !M.some((R) => R.key === U.key)))
          for (const U of M.filter((R) => !S.some((G) => G.key === R.key))) {
            const R = f(U.key), G = R !== void 0 ? Ke(R, F(U.key)?.order) : void 0;
            G !== void 0 && J.push({ key: U.key, order: G });
          }
        a.value = J;
      }
    }), qe = v(() => ({ functions: l.functions, predicates: l.predicates })), ze = v(() => Sl(l.model, l.items, n.value, qe.value)), Ye = v(() => xl(l.model, ze.value, a.value, qe.value)), Mt = v(() => o.value <= 0 ? Ye.value : Ye.value.slice((s.value - 1) * o.value, s.value * o.value)), wt = v(() => !c.value || $.value ? l.items : Mt.value), Ot = v(() => c.value && !$.value ? ze.value.length : l.itemsLength);
    B(n, () => {
      s.value = 1;
    }, { deep: !0 }), B([c, $, a, n, s, o], () => {
      c.value && $.value && u("update:query", Ml(l.model, { sort: a.value, filters: n.value, page: s.value, itemsPerPage: o.value }));
    }, { immediate: !0, deep: !0 });
    const Ft = v(() => l.itemKey ?? ol(l.model) ?? "id"), Nt = v(() => new Set(d.value.map((S) => `item.${S.name}`))), At = v(() => Object.keys(r).filter((S) => !Nt.value.has(S)));
    return (S, M) => (h(), O("div", an, [
      c.value && e.filterBar && (y.value.length > 0 || w.value.length > 0) ? (h(), T(nn, {
        key: 0,
        filters: n.value,
        "onUpdate:filters": M[0] || (M[0] = (F) => n.value = F),
        sort: a.value,
        "onUpdate:sort": M[1] || (M[1] = (F) => a.value = F),
        model: e.model,
        "filter-options": y.value,
        "sort-options": w.value,
        texts: e.texts,
        class: "mb-2"
      }, null, 8, ["filters", "sort", "model", "filter-options", "sort-options", "texts"])) : L("", !0),
      (h(), T(ee(c.value || e.itemsLength !== void 0 ? i(zt) : i(Yt)), Z(S.$attrs, {
        page: s.value,
        "onUpdate:page": M[2] || (M[2] = (F) => s.value = F),
        "items-per-page": o.value,
        "onUpdate:itemsPerPage": M[3] || (M[3] = (F) => o.value = F),
        headers: Tt.value,
        items: wt.value,
        "item-value": Ft.value,
        "items-length": Ot.value
      }, Ct(c.value ? { "update:sortBy": (F) => {
        be.value = F;
      } } : {}), {
        "sort-by": c.value ? be.value : void 0
      }), Ae({ _: 2 }, [
        z(d.value, (F) => ({
          name: `item.${F.name}`,
          fn: k((J) => [
            _(S.$slots, `item.${F.name}`, Z(J, {
              field: F,
              formatted: i(we)(F, J.value, e.locale)
            }), () => [
              E(N(i(we)(F, J.value, e.locale)), 1)
            ])
          ])
        })),
        z(At.value, (F) => ({
          name: F,
          fn: k((J) => [
            _(S.$slots, F, te($e(J ?? {})))
          ])
        }))
      ]), 1040, ["page", "items-per-page", "headers", "items", "item-value", "items-length", "sort-by"]))
    ]));
  }
}), sn = { class: "pa-2 pb-0" }, on = { class: "overflow-y-auto flex-grow-1" }, rn = {
  key: 2,
  class: "tree-select-items py-1",
  role: "tree"
}, un = ["aria-expanded"], dn = ["aria-label", "onClick"], cn = {
  key: 1,
  class: "tree-select-toggle"
}, mn = { class: "tree-select-label" }, fn = ["checked", "onChange"], vn = { class: "tree-select-title" }, yn = {
  key: 2,
  class: "tree-select-count text-medium-emphasis text-caption"
}, pn = {
  key: 3,
  class: "pa-4 text-medium-emphasis"
}, gn = { class: "d-flex justify-end pa-1" }, bn = /* @__PURE__ */ j({
  inheritAttrs: !1,
  __name: "TreeSelect",
  props: /* @__PURE__ */ C({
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
    const t = e, l = A(e, "modelValue"), n = A(e, "open"), a = q(""), s = jt(/* @__PURE__ */ new Set()), o = v(() => ({ ...Al, ...t.texts })), u = v(() => Ol(t.items)), r = v(() => Nl(u.value, s.value, a.value ?? "")), m = v(() => new Set(l.value)), g = v(() => new Map(t.items.map((b) => [b.value, b.title]))), d = v(() => l.value.filter((b) => !g.value.has(b))), c = (b) => g.value.get(b) ?? t.titles?.get(b), $ = v(() => {
      const b = l.value;
      return b.length === 0 ? t.label : (b.length === 1 ? c(b[0]) : void 0) ?? `${t.label}: ${b.length}`;
    });
    B(u, (b, p) => {
      b.length > 0 && !p?.length && (s.value = new Set(Fl(b, m.value)));
    }, { immediate: !0 });
    function V(b) {
      const p = new Set(s.value);
      p.delete(b) || p.add(b), s.value = p;
    }
    function y(b, p) {
      const f = l.value.filter((w) => w !== b);
      p && f.push(b), l.value = f;
    }
    return (b, p) => (h(), T(i(Jt), {
      modelValue: n.value,
      "onUpdate:modelValue": p[2] || (p[2] = (f) => n.value = f),
      "close-on-content-click": !1
    }, {
      activator: k(({ props: f }) => [
        x(i(D), Z({
          "append-icon": "mdi-menu-down",
          variant: "outlined",
          density: "compact",
          height: "40"
        }, Z(f, b.$attrs), { class: "tree-select" }), {
          default: k(() => [
            E(N($.value), 1)
          ]),
          _: 1
        }, 16)
      ]),
      default: k(() => [
        x(i(ce), {
          width: "400",
          "max-height": "520",
          class: "d-flex flex-column"
        }, {
          default: k(() => [
            X("div", sn, [
              x(i(ae), {
                modelValue: a.value,
                "onUpdate:modelValue": p[0] || (p[0] = (f) => a.value = f),
                placeholder: o.value.search,
                "prepend-inner-icon": "mdi-magnify",
                density: "compact",
                variant: "outlined",
                "hide-details": "",
                clearable: ""
              }, null, 8, ["modelValue", "placeholder"])
            ]),
            x(i(Gt), {
              active: e.loading,
              indeterminate: "",
              height: "2"
            }, null, 8, ["active"]),
            X("div", on, [
              e.error ? (h(), T(i(it), {
                key: 0,
                type: "error",
                variant: "tonal",
                density: "compact",
                class: "ma-2"
              }, {
                default: k(() => [
                  E(N(e.error), 1)
                ]),
                _: 1
              })) : L("", !0),
              d.value.length > 0 ? (h(), T(i(Zt), {
                key: 1,
                density: "compact",
                class: "py-0"
              }, {
                default: k(() => [
                  x(i(Ht), null, {
                    default: k(() => [
                      E(N(o.value.selectedNotListed), 1)
                    ]),
                    _: 1
                  }),
                  (h(!0), O(P, null, z(d.value, (f) => (h(), T(i(Wt), {
                    key: f,
                    density: "compact"
                  }, {
                    default: k(() => [
                      x(i(Le), {
                        "model-value": !0,
                        label: c(f) ?? `#${f}`,
                        density: "compact",
                        "hide-details": "",
                        "onUpdate:modelValue": (w) => y(f, !1)
                      }, null, 8, ["label", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024))), 128)),
                  x(i(Ze))
                ]),
                _: 1
              })) : L("", !0),
              u.value.length > 0 ? (h(), O("div", rn, [
                (h(!0), O(P, null, z(r.value, (f) => (h(), O("div", {
                  key: f.node.value,
                  class: "tree-select-row",
                  role: "treeitem",
                  "aria-expanded": f.branch ? f.open : void 0,
                  style: It({ paddingInlineStart: `${f.depth * 20 + 4}px` })
                }, [
                  f.branch ? (h(), O("button", {
                    key: 0,
                    type: "button",
                    class: "tree-select-toggle",
                    "aria-label": f.open ? o.value.collapse : o.value.expand,
                    onClick: (w) => V(f.node.value)
                  }, [
                    x(i(Xt), {
                      icon: f.open ? "mdi-menu-down" : "mdi-menu-right",
                      size: "20"
                    }, null, 8, ["icon"])
                  ], 8, dn)) : (h(), O("span", cn)),
                  X("label", mn, [
                    X("input", {
                      type: "checkbox",
                      checked: m.value.has(f.node.value),
                      onChange: (w) => y(f.node.value, w.target.checked)
                    }, null, 40, fn),
                    X("span", vn, N(f.node.title), 1)
                  ]),
                  f.node.count !== void 0 ? (h(), O("span", yn, N(f.node.count), 1)) : L("", !0)
                ], 12, un))), 128))
              ])) : !e.loading && !e.error ? (h(), O("div", pn, N(o.value.noItems), 1)) : L("", !0)
            ]),
            l.value.length > 0 ? (h(), O(P, { key: 0 }, [
              x(i(Ze)),
              X("div", gn, [
                x(i(D), {
                  variant: "text",
                  size: "small",
                  onClick: p[1] || (p[1] = (f) => l.value = [])
                }, {
                  default: k(() => [
                    E(N(o.value.clear), 1)
                  ]),
                  _: 1
                })
              ])
            ], 64)) : L("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}), xn = /* @__PURE__ */ ge(bn, [["__scopeId", "data-v-c15c6ec4"]]);
export {
  Yl as EnumTitlesKey,
  Oe as FormComponentsKey,
  ct as INTEGER_RANGES,
  Ql as ListTextsKey,
  Cl as ModelBooleanField,
  xt as ModelField,
  Be as ModelFields,
  $n as ModelForm,
  Pl as ModelFormField,
  jl as ModelInputControl,
  Bl as ModelObjectField,
  ql as ModelObjectListField,
  zl as ModelReferenceField,
  Ve as ModelSelectField,
  Sn as ModelTable,
  nn as ModelTableFilters,
  Q as ModelTextField,
  ke as ModelTextareaField,
  at as ModelsKey,
  El as ReferencesKey,
  xn as TreeSelect,
  Ol as buildTree,
  pl as defaultListTexts,
  Qe as defaultMessages,
  Al as defaultTreeTexts,
  Ie as emptyRecord,
  Ce as enumValues,
  Y as fieldConstraints,
  K as fieldKind,
  I as fieldLabel,
  pe as fieldRules,
  de as filterField,
  bt as filterLabel,
  Sl as filterRows,
  je as foreignKeyOf,
  wl as formField,
  ht as formOf,
  ve as formOptions,
  we as formatValue,
  oe as fromInput,
  bl as hasListOptions,
  mt as humanize,
  Fl as initiallyOpened,
  ml as inputRules,
  yt as isDateAlone,
  sl as isEditable,
  se as isEmpty,
  Pe as isFilterOn,
  ye as isRequired,
  ft as isVisible,
  Re as listFilterOptions,
  Ml as listQuery,
  gt as listSortOptions,
  ol as primaryKeyField,
  vl as recordErrors,
  al as referencedModel,
  gl as resolveListTexts,
  Ue as resolveMessages,
  vt as selectFields,
  hl as sortLabel,
  fe as sortOptionOf,
  Tl as sortParameter,
  xl as sortRows,
  Me as toInput,
  lt as toResolver,
  Jl as useEnumTitle,
  ie as useFieldInput,
  Ul as useFormComponents,
  Rl as useFormFields,
  _l as useListTexts,
  Vt as useModels,
  kt as useReferences,
  Nl as visibleRows
};

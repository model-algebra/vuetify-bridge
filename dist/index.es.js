import { inject as H, computed as v, isRef as G, provide as Be, ref as D, watch as B, defineComponent as U, mergeModels as j, useModel as E, createBlock as T, openBlock as b, unref as r, resolveDynamicComponent as re, h as xe, useSlots as Ke, createElementBlock as O, Fragment as q, renderSlot as se, createVNode as $, withCtx as k, renderList as J, createTextVNode as L, toDisplayString as A, createCommentVNode as I, createSlots as qe, onMounted as Pt, normalizeClass as ze, normalizeStyle as Bt, createElementVNode as _, shallowRef as ht, mergeProps as Z, nextTick as Kt, withModifiers as qt, normalizeProps as me, guardReactiveProps as Le, toHandlers as zt } from "vue";
import { VCheckbox as Ye, VRow as Yt, VCol as Jt, VAlert as Je, VInput as Ge, VCard as ye, VCardItem as Ie, VCardTitle as je, VCardSubtitle as kt, VBtn as K, VCardText as Ue, VAutocomplete as Gt, VCombobox as Zt, VSelect as Vt, VTextField as ae, VTextarea as Ht, VIcon as Wt, VMenu as $t, VProgressLinear as xt, VForm as Xt, VSpacer as Qt, VDataTableServer as _t, VDataTable as el, VList as tl, VListSubheader as ll, VListItem as nl, VDivider as ot } from "vuetify/components";
import { sortOptions as al, filterOptions as ol } from "model-algebra-common";
const St = /* @__PURE__ */ new Map([
  ["integer", void 0],
  ["INT16", [-32768, 32767]],
  ["INT32", [-2147483648, 2147483647]],
  ["INT64", void 0]
]), sl = /* @__PURE__ */ new Set(["number", "FLOAT32", "FLOAT64", "DECIMAL"]), rl = /* @__PURE__ */ new Set(["string", "STRING", "UUID", "DURATION"]), il = /* @__PURE__ */ new Set(["DATETIME", "TIMESTAMP", "TIMESTAMP_TZ"]), ul = /* @__PURE__ */ new Set(["JSON", "UNION", "object", "array"]);
function W(e) {
  const t = e.constraints;
  return t == null ? {} : Array.isArray(t) ? Object.fromEntries(t.map((l) => [l.name, l.value])) : t;
}
function Ze(e) {
  const t = W(e).enum;
  if (Array.isArray(t)) return t;
  const l = e.type === "ARRAY" ? e.parameters?.items : e, n = l?.type === "ENUM" ? l.parameters?.values : void 0;
  return Array.isArray(n) ? n : void 0;
}
function Ae(e) {
  const t = e.type;
  return St.has(t) ? "integer" : sl.has(t) ? "number" : rl.has(t) ? "text" : t === "TEXT" ? "longText" : t === "boolean" || t === "BOOLEAN" ? "boolean" : t === "ENUM" ? "enum" : t === "date" || t === "DATE" ? "date" : t === "TIME" ? "time" : il.has(t) ? "datetime" : t === "OBJECT" ? "object" : ul.has(t) ? "json" : "unsupported";
}
function Y(e) {
  if (e.type === "ARRAY") {
    if (Ze(e) !== void 0) return "multiEnum";
    const t = e.parameters?.items, l = t !== void 0 ? Ae(t) : "json";
    return l === "text" ? "tags" : l === "object" ? "objectList" : "json";
  }
  return W(e).enum !== void 0 && Ae(e) === "text" ? "enum" : Ae(e);
}
function Oe(e) {
  const t = W(e), l = t.foreignKey ?? t.foreign_key;
  if (typeof l?.ref == "string")
    return { ref: l.ref, field: typeof l.field == "string" ? l.field : "id" };
}
function dl(e) {
  const t = e.type === "ARRAY" ? e.parameters?.items : e, l = t?.type === "OBJECT" ? t.parameters?.ref : void 0;
  return typeof l == "string" ? l : void 0;
}
function R(e) {
  return e.label ?? Tt(e.name);
}
function Tt(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((l) => l.length > 0).map((l, n) => {
    const o = l.length > 1 && l === l.toUpperCase() ? l : l.toLowerCase();
    return n === 0 ? o[0].toUpperCase() + o.slice(1) : o;
  }).join(" ");
}
function he(e) {
  const t = W(e);
  return t.nullable === !1 || t.required === !0;
}
function Mt(e, t) {
  return !(t === "create" && W(e).identity !== void 0);
}
function cl(e, t) {
  if (t === "view" || Y(e) === "unsupported") return !1;
  const l = W(e);
  return l.identity === "always" ? !1 : !(t === "edit" && (l.primaryKey === !0 || l.identity !== void 0));
}
function wt(e, t, l = []) {
  const n = new Map(e.fields.map((a) => [a.name, a]));
  return (t === void 0 ? e.fields : t.map((a) => {
    const s = n.get(a);
    if (s === void 0)
      throw new Error(`Model ${e.metadata.name} has no field ${a}`);
    return s;
  })).filter((a) => !l.includes(a.name));
}
function ml(e) {
  const t = e.fields.find((n) => W(n).primaryKey === !0);
  if (t !== void 0) return t.name;
  const l = e.constraints?.find((n) => n.type === "primaryKey");
  return l?.fields?.length === 1 ? l.fields[0] : void 0;
}
function He(e) {
  return Object.fromEntries(e.fields.map((t) => {
    const l = W(t).default, n = l !== null && typeof l == "object" && "value" in l ? l.value : null;
    return [t.name, n];
  }));
}
const fe = (e, t = 2) => String(e).padStart(t, "0"), st = (e) => `${e.getFullYear()}-${fe(e.getMonth() + 1)}-${fe(e.getDate())}`, rt = (e) => `${fe(e.getHours())}:${fe(e.getMinutes())}:${fe(e.getSeconds())}`;
function it(e) {
  if (e instanceof Date) return e;
  if (typeof e == "string" && /(Z|[+-]\d\d:?\d\d)$/.test(e)) return new Date(e);
}
function Ot(e) {
  return typeof e == "string" && /^\d{4}-\d\d-\d\d$/.test(e);
}
function pe(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function De(e, t) {
  const l = Y(e);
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
      const n = it(t);
      return n !== void 0 ? st(n) : String(t).slice(0, 10);
    }
    case "time":
      return t instanceof Date ? rt(t) : String(t);
    case "datetime": {
      const n = it(t);
      return n !== void 0 ? `${st(n)}T${rt(n)}` : String(t).replace(" ", "T").slice(0, 19);
    }
    case "json":
    case "object":
    case "objectList":
      return JSON.stringify(t, null, 2);
    default:
      return String(t);
  }
}
function ge(e, t) {
  const l = Y(e);
  if (l === "multiEnum" || l === "tags")
    return { ok: !0, value: Array.isArray(t) ? t : [] };
  if (pe(t)) return { ok: !0, value: null };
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
const fl = {
  "=": "equal to",
  "!=": "different from",
  "<": "less than",
  "<=": "at most",
  ">": "greater than",
  ">=": "at least"
}, ut = {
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
  check: (e, t, l) => `${e} must be ${fl[t]} ${l}`
};
function We(e) {
  return e === void 0 ? ut : { ...ut, ...e };
}
const vl = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, yl = /^-?P(?!$)(\d+(\.\d+)?Y)?(\d+(\.\d+)?M)?(\d+(\.\d+)?W)?(\d+(\.\d+)?D)?(T(?=\d)(\d+(\.\d+)?H)?(\d+(\.\d+)?M)?(\d+(\.\d+)?S)?)?$/;
function pl(e) {
  const [t, l] = String(e).split("e"), n = t.split(".")[1]?.length ?? 0;
  return Math.max(0, n - Number(l ?? 0));
}
const gl = (e) => e instanceof Date ? !Number.isNaN(e.getTime()) : !Number.isNaN(new Date(String(e)).getTime());
function ke(e, t) {
  const l = We(t), n = R(e), o = Y(e), a = W(e), s = e.parameters ?? {}, u = [], i = (d, c) => u.push((g) => d(g) || c);
  if ((o === "integer" || o === "number") && i((d) => typeof d == "number" && Number.isFinite(d), l.number(n)), o === "integer") {
    i((c) => Number.isInteger(c), l.integer(n));
    const d = St.get(e.type);
    d !== void 0 && (i((c) => c >= d[0], l.min(n, d[0])), i((c) => c <= d[1], l.max(n, d[1])));
  }
  if (e.type === "DECIMAL" && typeof s.scale == "number" && i((d) => pl(d) <= s.scale, l.decimals(n, s.scale)), typeof a.min == "number" && i((d) => d >= a.min, l.min(n, a.min)), typeof a.max == "number" && i((d) => d <= a.max, l.max(n, a.max)), e.type === "STRING" && typeof s.length == "number" && i((d) => String(d).length <= s.length, l.maxLength(n, s.length)), e.type === "UUID" && i((d) => vl.test(String(d)), l.uuid(n)), e.type === "DURATION" && i((d) => yl.test(String(d)), l.duration(n)), typeof a.regex == "string" && e.type !== "ARRAY") {
    const d = new RegExp(a.regex);
    i((c) => d.test(String(c)), l.pattern(n, a.regex));
  }
  const f = Ze(e);
  f !== void 0 && i(
    (d) => Array.isArray(d) ? d.every((c) => f.includes(c)) : f.includes(d),
    l.oneOf(n, f)
  ), (o === "date" || o === "datetime") && i(gl, l.date(n));
  const y = he(e);
  return [(d) => {
    if (pe(d)) return y ? l.required(n) : !0;
    for (const c of u) {
      const g = c(d);
      if (g !== !0) return g;
    }
    return !0;
  }];
}
function bl(e, t) {
  const l = We(t), n = R(e), o = ke(e, t);
  return [(a) => {
    const s = ge(e, a);
    if (!s.ok) return l[s.error](n);
    for (const u of o) {
      const i = u(s.value);
      if (i !== !0) return i;
    }
    return !0;
  }];
}
const dt = (e) => e instanceof Date ? e.getTime() : e;
function hl(e, t, l) {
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
function kl(e, t, l) {
  const n = We(l), o = new Map(e.fields.map((u) => [u.name, u])), a = (u) => {
    const i = o.get(u);
    return i !== void 0 ? R(i) : u;
  }, s = [];
  for (const u of e.constraints ?? []) {
    if (u.type !== "check" || u.rule === void 0) continue;
    const i = u.rule, f = t[i.field], y = i.otherField !== void 0 ? t[i.otherField] : i.value;
    if (!(pe(f) || pe(y)) && !hl(i.op, dt(f), dt(y))) {
      const d = i.otherField !== void 0 ? a(i.otherField) : String(i.value);
      s.push(n.check(a(i.field), i.op, d));
    }
  }
  return s;
}
const ct = 60;
function mt(e) {
  if (e instanceof Date) return e;
  const t = String(e), l = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return l !== null ? new Date(Number(l[1]), Number(l[2]) - 1, Number(l[3])) : new Date(t);
}
function Re(e, t, l) {
  if (t == null) return "";
  switch (Y(e)) {
    case "integer":
    case "number": {
      if (typeof t != "number") return String(t);
      const n = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return new Intl.NumberFormat(l, typeof n == "number" ? { minimumFractionDigits: n, maximumFractionDigits: n } : { maximumFractionDigits: 20 }).format(t);
    }
    case "boolean":
      return t ? "Yes" : "No";
    case "date": {
      const n = mt(t);
      return Number.isNaN(n.getTime()) ? String(t) : n.toLocaleDateString(l);
    }
    case "datetime": {
      const n = mt(t);
      return Number.isNaN(n.getTime()) ? String(t) : n.toLocaleString(l);
    }
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t.join(", ") : String(t);
    case "json":
    case "object":
    case "objectList": {
      const n = JSON.stringify(t);
      return n.length > ct ? `${n.slice(0, ct - 1)}…` : n;
    }
    case "unsupported":
      return t instanceof Uint8Array ? `${t.length} bytes` : String(t);
    default:
      return String(t);
  }
}
function ft(e) {
  if (typeof e == "function") return e;
  const t = new Map(Array.isArray(e) ? e.map((l) => [l.metadata.name, l]) : Object.entries(e));
  return (l) => t.get(l);
}
const Vl = { "=": "=", "!=": "≠", "<": "<", "<=": "≤", ">": ">", ">=": "≥" }, Xe = (e) => {
  const t = Tt(e);
  return t.charAt(0).toLowerCase() + t.slice(1);
}, $l = {
  sortBy: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  clearFilters: "Clear filters",
  time: "Time",
  name: Xe
};
function xl(...e) {
  return Object.assign({}, $l, ...e.filter((t) => t !== void 0));
}
const Ft = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function Sl(e) {
  return e.fields.some((t) => t.sortable !== void 0 || t.filterable !== void 0) || e.sortings !== void 0 || e.filters !== void 0;
}
const Nt = (e) => al(e), Qe = (e) => ol(e);
function be(e, t) {
  return e.fields.find((l) => l.name === t);
}
function Tl(e, t, l) {
  const n = l?.name ?? Xe;
  if (t.field === void 0) return Ft(n(t.key));
  const o = R(be(e, t.field));
  return t.definitionName === "" ? o : `${o}: ${n(t.definitionName)}`;
}
function At(e, t, l) {
  const n = l?.name ?? Xe;
  if (t.scope === "model") return Ft(n(t.name));
  const o = R(be(e, t.field)), a = t.definitionName !== "" ? `${o}: ${n(t.definitionName)}` : o;
  if (t.predicate !== void 0) return t.definitionName !== "" ? a : `${o}: ${n(t.predicate)}`;
  const s = t.op === "=" && t.input === "value" ? "" : ` ${Vl[t.op]}`;
  if (t.input === "value") return `${a}${s}`;
  if (t.definitionName !== "") return a;
  const u = t.otherField !== void 0 ? R(be(e, t.otherField)) : String(t.value);
  return `${o}${s} ${u}`;
}
function Se(e, t, l) {
  const n = t.valueType === "field" || t.valueType === void 0, o = t.valueType === "field" || t.valueType === void 0 ? be(e, t.field) : t.valueType, a = n && (t.op === "=" || t.op === "!=" || t.predicate !== void 0) ? Oe(be(e, t.field)) : void 0;
  return {
    name: t.name,
    label: At(e, t, l),
    type: o.type,
    ...o.parameters !== void 0 ? { parameters: o.parameters } : {},
    ...a !== void 0 ? { constraints: { foreignKey: a } } : {}
  };
}
function _e(e, t) {
  return e.input === "switch" ? t === !0 : !pe(t);
}
function ve(e, t, l, n) {
  const o = e?.[t];
  if (o === void 0) throw new Error(`No ${l} ${t}: give it to the table in ${l === "function" ? "functions" : "predicates"}`);
  return o(...n);
}
const Te = (e) => e instanceof Date ? e.getTime() : e;
function Ml(e, t, l) {
  if (e == null || l === null || l === void 0) return !1;
  const n = Te(e), o = Te(l);
  switch (t) {
    case "=":
      return n === o;
    case "!=":
      return n !== o;
    case "<":
      return n < o;
    case "<=":
      return n <= o;
    case ">":
      return n > o;
    case ">=":
      return n >= o;
  }
}
function wl(e, t, l, n) {
  if (e.search !== void 0) {
    const i = String(l).toLocaleLowerCase();
    return e.search.some((f) => t[f] !== null && t[f] !== void 0 && String(t[f]).toLocaleLowerCase().includes(i));
  }
  const o = e.input === "value" ? [l] : [];
  if (e.predicate !== void 0) {
    const i = e.scope === "field" ? [t[e.field], t, ...o] : [t, ...o];
    return ve(n.predicates, e.predicate, "predicate", i) === !0;
  }
  const a = t[e.field], s = e.function !== void 0 ? ve(n.functions, e.function, "function", [a, t]) : a, u = e.input === "value" ? l : e.otherField !== void 0 ? t[e.otherField] : e.value;
  return Ml(s, e.op, u);
}
function Ol(e, t, l) {
  if (t.input !== "value" || t.search !== void 0 || !Ot(l)) return l;
  const n = Se(e, t);
  if (Y(n) !== "datetime") return l;
  const o = ge(n, `${l}T00:00:00`);
  return o.ok ? o.value : l;
}
function Fl(e, t, l, n = {}) {
  const o = Qe(e).filter((s) => _e(s, l[s.name]));
  if (o.length === 0) return t;
  const a = o.map((s) => Ol(e, s, l[s.name]));
  return t.filter((s) => o.every((u, i) => wl(u, s, a[i], n)));
}
function vt(e, t, l, n = "last") {
  const o = e == null, a = t == null;
  if (o || a) return o === a ? 0 : o === (n === "first") ? -1 : 1;
  const s = Te(e), u = Te(t);
  return (typeof s == "string" && typeof u == "string" ? s.localeCompare(u) : s < u ? -1 : s > u ? 1 : 0) * l;
}
function Me(e, t) {
  const l = Nt(e);
  return l.find((n) => n.key === t) ?? l.find((n) => n.field === t);
}
function Nl(e, t, l, n = {}) {
  const o = l.map((a) => {
    const s = Me(e, a.key);
    if (s === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${a.key}`);
    const u = a.order === "desc" ? -1 : 1;
    if (s.sortKeys !== void 0) {
      const d = s.sortKeys.map((c) => ({
        value: (g) => c.field === void 0 ? ve(n.functions, c.function, "function", [g]) : c.function !== void 0 ? ve(n.functions, c.function, "function", [g[c.field], g]) : g[c.field],
        sign: c.direction === "desc" ? -1 : 1,
        nulls: c.nulls
      }));
      return (c, g) => {
        for (const p of d) {
          const m = vt(p.value(c), p.value(g), p.sign * u, p.nulls);
          if (m !== 0) return m;
        }
        return 0;
      };
    }
    const { field: i, definition: f } = s, y = (d) => f.function !== void 0 ? ve(n.functions, f.function, "function", [d[i], d]) : d[i];
    return (d, c) => vt(y(d), y(c), u, f.nulls);
  });
  return o.length === 0 ? t : [...t].sort((a, s) => {
    for (const u of o) {
      const i = u(a, s);
      if (i !== 0) return i;
    }
    return 0;
  });
}
function Al(e, t) {
  return t.map((l) => {
    const n = Me(e, l.key);
    if (n === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${l.key}`);
    return l.order === "desc" ? `-${n.key}` : n.key;
  });
}
function Cl(e, t) {
  const l = {};
  t.itemsPerPage > 0 && (l.limit = t.itemsPerPage, l.offset = (t.page - 1) * t.itemsPerPage);
  const n = Al(e, t.sort);
  n.length > 0 && (l.sort = n.join(","));
  for (const o of Qe(e))
    _e(o, t.filters[o.name]) && (l[o.name] = t.filters[o.name]);
  return l;
}
const we = (e) => e.form ?? {}, Ct = (e) => e.form ?? {};
function El(e) {
  const { label: t, hint: l } = we(e);
  return t === void 0 && l === void 0 ? e : Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    ...t !== void 0 ? { label: t } : {},
    ...l !== void 0 ? { description: l } : {}
  });
}
function Et(e) {
  const t = new Map(e.map((a) => [a.value, { ...a }])), l = (a) => a.parent === void 0 || a.parent === null ? void 0 : t.get(a.parent), n = (a, s) => {
    const u = /* @__PURE__ */ new Set();
    for (let i = a; i !== void 0 && !u.has(i.value); i = l(i)) {
      if (i.value === s) return !0;
      u.add(i.value);
    }
    return !1;
  }, o = [];
  for (const a of t.values()) {
    const s = l(a);
    s === void 0 || n(s, a.value) ? o.push(a) : (s.children ??= []).push(a);
  }
  return o;
}
function yt(e, t, l = 40) {
  const n = [], o = [];
  let a = 0;
  const s = (u) => {
    a++;
    let i = !1;
    for (const f of u.children ?? []) i = s(f) || i;
    return u.children && (n.push(u.value), i && o.push(u.value)), i || t.has(u.value);
  };
  return e.forEach(s), a <= l ? n : o;
}
function Ll(e, t, l = "") {
  const n = l.trim().toLocaleLowerCase(), o = [], a = /* @__PURE__ */ new Map(), s = (i) => {
    let f = i.title.toLocaleLowerCase().includes(n);
    for (const y of i.children ?? []) f = s(y) || f;
    return a.set(i.value, f), f;
  };
  n && e.forEach(s);
  const u = (i, f, y) => {
    const d = n !== "" && i.title.toLocaleLowerCase().includes(n);
    if (n && !y && !a.get(i.value)) return;
    const c = i.children !== void 0, g = n !== "" && !y && (i.children ?? []).some((m) => a.get(m.value)), p = c && (g || t.has(i.value));
    if (o.push({ node: i, depth: f, branch: c, open: p }), p) for (const m of i.children) u(m, f + 1, y || d && t.has(i.value));
  };
  for (const i of e) u(i, 0, !1);
  return o;
}
function Il(e, t) {
  const l = /* @__PURE__ */ new Set(), n = (o, a) => {
    for (const s of o) {
      const u = a || s.value === t;
      u && l.add(s.value), n(s.children ?? [], u);
    }
  };
  return n(e, !1), l;
}
const jl = {
  search: "Search",
  noItems: "No items",
  selectedNotListed: "Selected, not listed",
  clear: "Clear",
  expand: "Expand",
  collapse: "Collapse"
}, pt = /* @__PURE__ */ Symbol("vuetify-bridge models"), Ul = () => {
};
function Lt(e) {
  const t = H(pt, void 0), l = v(() => {
    const n = e();
    return n !== void 0 ? ft(n) : t === void 0 ? Ul : G(t) ? t.value : ft(t);
  });
  return Be(pt, l), l;
}
const Dl = /* @__PURE__ */ Symbol("vuetify-bridge references");
function et() {
  return H(Dl, void 0);
}
const gt = (e, t) => e === t || JSON.stringify(e) === JSON.stringify(t);
function Ve(e, t, l) {
  const n = D(De(e(), t.value));
  return B(n, (o) => {
    const a = ge(e(), o);
    a.ok && !gt(a.value, t.value) && (t.value = a.value);
  }), B([t, e], ([o]) => {
    const a = ge(e(), n.value);
    (!a.ok || !gt(a.value, o)) && (n.value = De(e(), o));
  }, { deep: !0 }), {
    input: n,
    kind: v(() => Y(e())),
    label: v(() => R(e())),
    hint: v(() => e().description),
    required: v(() => he(e())),
    rules: v(() => bl(e(), l()))
  };
}
const Rl = /* @__PURE__ */ U({
  __name: "ModelBooleanField",
  props: /* @__PURE__ */ j({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = E(e, "modelValue"), { input: n, label: o, hint: a, rules: s } = Ve(() => t.field, l, () => t.messages);
    return (u, i) => (b(), T(r(Ye), {
      modelValue: r(n),
      "onUpdate:modelValue": i[0] || (i[0] = (f) => G(n) ? n.value = f : null),
      label: r(o),
      hint: r(a),
      "persistent-hint": r(a) !== void 0,
      rules: r(s),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "persistent-hint", "rules", "readonly"]));
  }
}), Pl = /* @__PURE__ */ U({
  __name: "ModelInputControl",
  props: /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), { input: n, label: o, hint: a, rules: s } = Ve(() => t.field, l, () => t.messages);
    return (u, i) => (b(), T(re(e.control), {
      modelValue: r(n),
      "onUpdate:modelValue": i[0] || (i[0] = (f) => G(n) ? n.value = f : null),
      label: r(o),
      hint: r(a),
      rules: r(s),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"]));
  }
}), Pe = /* @__PURE__ */ Symbol("FormComponents"), It = (e) => (t) => typeof t != "string" ? t : e()[t] ?? re(t);
function Bl(e) {
  const t = H(Pe, {}), l = v(() => ({ ...r(t), ...e() }));
  return Be(Pe, l), It(() => l.value);
}
function Kl() {
  const e = H(Pe, {});
  return It(() => r(e));
}
const tt = /* @__PURE__ */ Symbol("FormFields");
function ql(e) {
  Be(tt, e);
}
function zl() {
  return H(tt, void 0);
}
function Yl() {
  const e = H(tt, void 0);
  if (e === void 0) throw new Error("ModelFormField must be inside a ModelForm or ModelFields");
  return e;
}
function bt(e, t) {
  if (typeof e == "string") return !1;
  const l = e.props;
  return Array.isArray(l) ? l.includes(t) : typeof l == "object" && l !== null && t in l;
}
const Jl = U({
  name: "ModelFormField",
  inheritAttrs: !1,
  props: {
    /** Name of the field. */
    name: { type: String, required: !0 },
    /** The field itself, instead of looking it up by name. */
    field: { type: Object, default: void 0 }
  },
  setup(e, { attrs: t }) {
    const l = Yl(), n = Kl(), o = v(() => {
      if (e.field !== void 0) return e.field;
      const a = l.model(), s = a.fields.find((u) => u.name === e.name);
      if (s === void 0) throw new Error(`Model ${a.metadata.name} has no field ${e.name}`);
      return s;
    });
    return () => {
      const a = we(o.value), s = El(o.value), u = l.mode();
      if (a.hidden === !0 || !Mt(s, u)) return null;
      const i = l.record.value[s.name], f = (p) => l.update(s.name, p), y = !cl(s, u), d = l.messages(), c = l.slots[`field.${s.name}`], g = () => {
        if (c !== void 0) return c({ field: s, value: i, update: f, readonly: y });
        const p = { ...a.props, ...t, modelValue: i, "onUpdate:modelValue": f, field: s, readonly: y, messages: d };
        if (a.control === void 0) return xe(Rt, { ...p, mode: u });
        const m = n(a.control);
        return bt(m, "field") ? xe(m, bt(m, "mode") ? { ...p, mode: u } : p) : xe(Pl, { ...p, control: m });
      };
      return a.row === void 0 ? g() : xe(
        n(a.row),
        { field: s, value: i, update: f, readonly: y, mode: u, record: l.record.value },
        { default: g }
      );
    };
  }
}), lt = /* @__PURE__ */ U({
  __name: "ModelFields",
  props: /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = Ke(), o = v(() => wt(t.model, t.fields ?? Ct(t.model).order, t.exclude).filter((y) => Mt(y, t.mode) && we(y).hidden !== !0)), a = v(() => kl(t.model, l.value, t.messages)), s = [() => a.value.length === 0 || a.value[0]], u = /* @__PURE__ */ new Set(["longText", "json", "tags", "multiEnum", "object", "objectList"]), i = (y) => we(y).cols ?? (u.has(Y(y)) ? 12 : 6);
    function f(y, d) {
      l.value = { ...l.value, [y]: d };
    }
    return ql({
      model: () => t.model,
      record: l,
      update: f,
      mode: () => t.mode,
      messages: () => t.messages,
      slots: n
    }), (y, d) => (b(), O(q, null, [
      se(y.$slots, "default", {
        fields: o.value,
        record: l.value,
        update: f,
        mode: e.mode
      }, () => [
        $(r(Yt), null, {
          default: k(() => [
            (b(!0), O(q, null, J(o.value, (c) => (b(), T(r(Jt), {
              key: c.name,
              cols: "12",
              md: i(c)
            }, {
              default: k(() => [
                $(r(Jl), {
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
      (b(!0), O(q, null, J(a.value, (c) => (b(), T(r(Je), {
        key: c,
        type: "error",
        variant: "tonal",
        density: "compact",
        class: "mb-2"
      }, {
        default: k(() => [
          L(A(c), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      $(r(Ge), {
        "model-value": l.value,
        rules: s,
        class: "d-none",
        "hide-details": ""
      }, null, 8, ["model-value"])
    ], 64));
  }
}), Gl = /* @__PURE__ */ U({
  __name: "ModelObjectField",
  props: /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = v(() => R(t.field)), o = v(() => he(t.field)), a = v(() => ke(t.field, t.messages)), s = D(!1), u = v(() => t.readonly ? "view" : s.value ? "create" : t.mode ?? "edit");
    function i() {
      s.value = !0, l.value = He(t.model);
    }
    function f() {
      s.value = !1, l.value = null;
    }
    return (y, d) => (b(), T(r(Ge), {
      "model-value": l.value,
      rules: a.value,
      class: "model-object-field"
    }, {
      default: k(() => [
        $(r(ye), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: k(() => [
            $(r(Ie), null, {
              append: k(() => [
                l.value == null && !e.readonly ? (b(), T(r(K), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: i
                }, {
                  default: k(() => [...d[1] || (d[1] = [
                    L("Add", -1)
                  ])]),
                  _: 1
                })) : l.value != null && !e.readonly && !o.value ? (b(), T(r(K), {
                  key: 1,
                  variant: "text",
                  size: "small",
                  "prepend-icon": "$delete",
                  onClick: f
                }, {
                  default: k(() => [...d[2] || (d[2] = [
                    L("Remove", -1)
                  ])]),
                  _: 1
                })) : I("", !0)
              ]),
              default: k(() => [
                $(r(je), { class: "text-body-1" }, {
                  default: k(() => [
                    L(A(n.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (b(), T(r(kt), { key: 0 }, {
                  default: k(() => [
                    L(A(e.field.description), 1)
                  ]),
                  _: 1
                })) : I("", !0)
              ]),
              _: 1
            }),
            l.value != null ? (b(), T(r(Ue), { key: 0 }, {
              default: k(() => [
                $(lt, {
                  modelValue: l.value,
                  "onUpdate:modelValue": d[0] || (d[0] = (c) => l.value = c),
                  model: e.model,
                  mode: u.value,
                  messages: e.messages
                }, null, 8, ["modelValue", "model", "mode", "messages"])
              ]),
              _: 1
            })) : I("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "rules"]));
  }
}), Zl = {
  key: 0,
  class: "text-medium-emphasis"
}, Hl = /* @__PURE__ */ U({
  __name: "ModelObjectListField",
  props: /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = v(() => l.value ?? []), o = v(() => R(t.field)), a = v(() => R({ name: t.model.metadata.name })), s = v(() => ke(t.field, t.messages));
    let u = 0;
    const i = D([]), f = D(/* @__PURE__ */ new Set());
    B(() => n.value.length, (m) => {
      i.value.length !== m && (i.value = Array.from({ length: m }, () => u++));
    }, { immediate: !0 });
    const y = (m) => t.readonly ? "view" : f.value.has(i.value[m]) ? "create" : t.mode ?? "edit";
    function d(m, V) {
      l.value = n.value.map((h, x) => x === m ? V : h);
    }
    function c() {
      const m = u++;
      i.value = [...i.value, m], f.value = new Set(f.value).add(m), l.value = [...n.value, He(t.model)];
    }
    function g(m) {
      i.value = i.value.filter((V, h) => h !== m), l.value = n.value.filter((V, h) => h !== m);
    }
    function p(m, V) {
      const h = (x) => {
        const N = [...x];
        return [N[m], N[m + V]] = [N[m + V], N[m]], N;
      };
      i.value = h(i.value), l.value = h(n.value);
    }
    return (m, V) => (b(), T(r(Ge), {
      "model-value": n.value,
      rules: s.value,
      class: "model-object-list-field"
    }, {
      default: k(() => [
        $(r(ye), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: k(() => [
            $(r(Ie), null, {
              append: k(() => [
                e.readonly ? I("", !0) : (b(), T(r(K), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: c
                }, {
                  default: k(() => [
                    L(" Add " + A(a.value.toLowerCase()), 1)
                  ]),
                  _: 1
                }))
              ]),
              default: k(() => [
                $(r(je), { class: "text-body-1" }, {
                  default: k(() => [
                    L(A(o.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (b(), T(r(kt), { key: 0 }, {
                  default: k(() => [
                    L(A(e.field.description), 1)
                  ]),
                  _: 1
                })) : I("", !0)
              ]),
              _: 1
            }),
            $(r(Ue), null, {
              default: k(() => [
                n.value.length === 0 ? (b(), O("p", Zl, "No " + A(a.value.toLowerCase()) + " items.", 1)) : I("", !0),
                (b(!0), O(q, null, J(n.value, (h, x) => (b(), T(r(ye), {
                  key: i.value[x],
                  variant: "tonal",
                  class: "mb-3",
                  "aria-label": `${a.value} ${x + 1}`
                }, {
                  default: k(() => [
                    $(r(Ie), null, qe({
                      default: k(() => [
                        $(r(je), { class: "text-body-2" }, {
                          default: k(() => [
                            L(A(a.value) + " " + A(x + 1), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, [
                      e.readonly ? void 0 : {
                        name: "append",
                        fn: k(() => [
                          $(r(K), {
                            icon: "$expand",
                            variant: "text",
                            size: "small",
                            disabled: x === n.value.length - 1,
                            "aria-label": `Move ${a.value} ${x + 1} down`,
                            onClick: (N) => p(x, 1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          $(r(K), {
                            icon: "$collapse",
                            variant: "text",
                            size: "small",
                            disabled: x === 0,
                            "aria-label": `Move ${a.value} ${x + 1} up`,
                            onClick: (N) => p(x, -1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          $(r(K), {
                            icon: "$delete",
                            variant: "text",
                            size: "small",
                            "aria-label": `Remove ${a.value} ${x + 1}`,
                            onClick: (N) => g(x)
                          }, null, 8, ["aria-label", "onClick"])
                        ]),
                        key: "0"
                      }
                    ]), 1024),
                    $(r(Ue), null, {
                      default: k(() => [
                        $(lt, {
                          "model-value": h,
                          model: e.model,
                          mode: y(x),
                          messages: e.messages,
                          "onUpdate:modelValue": (N) => d(x, N)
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
}), Wl = /* @__PURE__ */ U({
  __name: "ModelReferenceField",
  props: /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = et(), o = v(() => Oe(t.field)), a = D([]), s = D(!1), u = v(() => ke(t.field, t.messages)), i = v(() => he(t.field)), f = (h) => h != null && h !== "", y = () => a.value.find((h) => h.value === l.value);
    function d(h) {
      const x = y();
      return x !== void 0 && !h.some((N) => N.value === x.value) ? [x, ...h] : h;
    }
    let c = 0;
    async function g(h) {
      if (n === void 0 || o.value === void 0) return;
      const x = ++c;
      s.value = !0;
      try {
        const N = await n.search(o.value, h);
        x === c && (a.value = d(N));
      } catch {
      } finally {
        x === c && (s.value = !1);
      }
    }
    async function p() {
      if (!f(l.value) || y() !== void 0 || n === void 0 || o.value === void 0) return;
      const h = l.value;
      let x;
      try {
        x = await n.get(o.value, h);
      } catch {
        x = void 0;
      }
      l.value === h && y() === void 0 && (a.value = [x ?? { value: h, title: `#${String(h)}` }, ...a.value]);
    }
    let m;
    function V(h) {
      h !== null && h === y()?.title || (clearTimeout(m), m = setTimeout(() => g(h ?? ""), t.debounce));
    }
    return Pt(async () => {
      await p(), await g("");
    }), B(l, p), B(o, () => g("")), (h, x) => (b(), T(r(Gt), {
      modelValue: l.value,
      "onUpdate:modelValue": x[0] || (x[0] = (N) => l.value = N),
      items: a.value,
      label: r(R)(e.field),
      hint: e.field.description,
      rules: u.value,
      readonly: e.readonly,
      loading: s.value,
      clearable: !i.value && !e.readonly,
      "no-filter": "",
      "onUpdate:search": V
    }, null, 8, ["modelValue", "items", "label", "hint", "rules", "readonly", "loading", "clearable"]));
  }
}), Xl = /* @__PURE__ */ Symbol("vuetify-bridge enum titles");
function Ql() {
  const e = H(Xl, void 0);
  return (t, l) => {
    const n = r(e);
    return n !== void 0 ? n(t, l) : t;
  };
}
const Ce = /* @__PURE__ */ U({
  __name: "ModelSelectField",
  props: /* @__PURE__ */ j({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = E(e, "modelValue"), { input: n, kind: o, label: a, hint: s, required: u, rules: i } = Ve(() => t.field, l, () => t.messages), f = Ql(), y = v(() => (Ze(t.field) ?? []).map((d) => ({ value: d, title: f(d, t.field) })));
    return (d, c) => r(o) === "tags" ? (b(), T(r(Zt), {
      key: 0,
      modelValue: r(n),
      "onUpdate:modelValue": c[0] || (c[0] = (g) => G(n) ? n.value = g : null),
      label: r(a),
      hint: r(s),
      rules: r(i),
      readonly: e.readonly,
      multiple: "",
      chips: "",
      "closable-chips": "",
      "hide-no-data": ""
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"])) : (b(), T(r(Vt), {
      key: 1,
      modelValue: r(n),
      "onUpdate:modelValue": c[1] || (c[1] = (g) => G(n) ? n.value = g : null),
      items: y.value,
      multiple: r(o) === "multiEnum",
      chips: r(o) === "multiEnum",
      clearable: !r(u) && !e.readonly,
      label: r(a),
      hint: r(s),
      rules: r(i),
      readonly: e.readonly
    }, null, 8, ["modelValue", "items", "multiple", "chips", "clearable", "label", "hint", "rules", "readonly"]));
  }
}), oe = /* @__PURE__ */ U({
  __name: "ModelTextField",
  props: /* @__PURE__ */ j({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = E(e, "modelValue"), { input: n, kind: o, label: a, hint: s, rules: u } = Ve(() => t.field, l, () => t.messages), i = {
      integer: "number",
      number: "number",
      date: "date",
      time: "time",
      datetime: "datetime-local"
    }, f = v(() => i[o.value] ?? "text"), y = v(() => {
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
    }), d = v(() => t.field.type === "STRING" && typeof t.field.parameters?.length == "number" ? t.field.parameters.length : void 0);
    return (c, g) => (b(), T(r(ae), {
      modelValue: r(n),
      "onUpdate:modelValue": g[0] || (g[0] = (p) => G(n) ? n.value = p : null),
      type: f.value,
      step: y.value,
      counter: d.value,
      label: r(a),
      hint: r(s),
      rules: r(u),
      readonly: e.readonly
    }, null, 8, ["modelValue", "type", "step", "counter", "label", "hint", "rules", "readonly"]));
  }
}), _l = /* @__PURE__ */ U({
  __name: "ModelTextareaField",
  props: /* @__PURE__ */ j({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = E(e, "modelValue"), { input: n, kind: o, label: a, hint: s, rules: u } = Ve(() => t.field, l, () => t.messages);
    return (i, f) => (b(), T(r(Ht), {
      modelValue: r(n),
      "onUpdate:modelValue": f[0] || (f[0] = (y) => G(n) ? n.value = y : null),
      class: ze({ "model-json-field": r(o) !== "longText" }),
      label: r(a),
      hint: r(s),
      rules: r(u),
      readonly: e.readonly,
      "auto-grow": "",
      rows: "3"
    }, null, 8, ["modelValue", "class", "label", "hint", "rules", "readonly"]));
  }
}), ie = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, o] of t)
    l[n] = o;
  return l;
}, Ee = /* @__PURE__ */ ie(_l, [["__scopeId", "data-v-9ba3dee9"]]), en = ["aria-multiselectable"], tn = ["aria-level", "aria-expanded", "aria-selected"], ln = ["aria-label", "onClick"], nn = {
  key: 1,
  class: "tree-select-toggle"
}, an = ["disabled", "onClick"], on = { class: "tree-select-title" }, sn = {
  key: 3,
  class: "tree-select-label"
}, rn = ["checked", "disabled", "onChange"], un = { class: "tree-select-title" }, dn = {
  key: 4,
  class: "tree-select-count text-medium-emphasis text-caption"
}, cn = {
  key: 1,
  class: "pa-4 text-medium-emphasis"
}, mn = /* @__PURE__ */ U({
  __name: "TreeRows",
  props: {
    state: {},
    selected: {},
    texts: {},
    single: { type: Boolean },
    empty: { type: Boolean }
  },
  emits: ["toggle"],
  setup(e, { emit: t }) {
    const l = t;
    return (n, o) => e.state.tree.value.length > 0 ? (b(), O("div", {
      key: 0,
      class: "tree-select-items py-1",
      role: "tree",
      "aria-multiselectable": !e.single
    }, [
      (b(!0), O(q, null, J(e.state.rows.value, (a) => (b(), O("div", {
        key: a.node.value,
        class: ze(["tree-select-row", { "tree-select-chosen": e.single && e.selected.has(a.node.value), "tree-select-disabled": a.node.disabled }]),
        role: "treeitem",
        "aria-level": a.depth + 1,
        "aria-expanded": a.branch ? a.open : void 0,
        "aria-selected": e.selected.has(a.node.value),
        style: Bt({ paddingInlineStart: `${a.depth * 20 + 4}px` })
      }, [
        a.branch ? (b(), O("button", {
          key: 0,
          type: "button",
          class: "tree-select-toggle",
          "aria-label": a.open ? e.texts.collapse : e.texts.expand,
          onClick: (s) => e.state.toggleOpen(a.node.value)
        }, [
          $(r(Wt), {
            icon: a.open ? "mdi-menu-down" : "mdi-menu-right",
            size: "20"
          }, null, 8, ["icon"])
        ], 8, ln)) : (b(), O("span", nn)),
        e.single ? (b(), O("button", {
          key: 2,
          type: "button",
          class: "tree-select-label",
          disabled: a.node.disabled,
          onClick: (s) => l("toggle", a.node.value, !0)
        }, [
          _("span", on, A(a.node.title), 1)
        ], 8, an)) : (b(), O("label", sn, [
          _("input", {
            type: "checkbox",
            checked: e.selected.has(a.node.value),
            disabled: a.node.disabled,
            onChange: (s) => l("toggle", a.node.value, s.target.checked)
          }, null, 40, rn),
          _("span", un, A(a.node.title), 1)
        ])),
        a.node.count !== void 0 ? (b(), O("span", dn, A(a.node.count), 1)) : I("", !0)
      ], 14, tn))), 128))
    ], 8, en)) : e.empty ? (b(), O("div", cn, A(e.texts.noItems), 1)) : I("", !0);
  }
}), jt = /* @__PURE__ */ ie(mn, [["__scopeId", "data-v-093b731e"]]);
function Ut(e, t) {
  const l = D(""), n = ht(/* @__PURE__ */ new Set()), o = v(() => Et(e()));
  return B(o, (a, s) => {
    a.length > 0 && !s?.length && (n.value = new Set(yt(a, t())));
  }, { immediate: !0 }), {
    tree: o,
    rows: v(() => Ll(o.value, n.value, l.value ?? "")),
    search: l,
    toggleOpen(a) {
      const s = new Set(n.value);
      s.delete(a) || s.add(a), n.value = s;
    },
    reveal() {
      n.value = /* @__PURE__ */ new Set([...n.value, ...yt(o.value, t(), 0)]);
    }
  };
}
const fn = /* @__PURE__ */ Symbol("vuetify-bridge tree texts");
function Dt(e = () => {
}) {
  const t = H(fn, void 0);
  return v(() => ({ ...jl, ...r(t), ...e() }));
}
const vn = { class: "pa-2 pb-0" }, yn = { class: "overflow-y-auto flex-grow-1" }, pn = /* @__PURE__ */ U({
  inheritAttrs: !1,
  __name: "ModelTreeField",
  props: /* @__PURE__ */ j({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = E(e, "modelValue"), n = et(), o = zl(), a = Dt(), s = v(() => Oe(t.field)), u = v(() => s.value !== void 0 ? n?.tree?.(s.value) : void 0), i = v(() => ke(t.field, t.messages)), f = v(() => he(t.field)), y = ht([]), d = D(!1), c = D(null), g = D(!1), p = D(), m = D(), V = (M) => M != null && M !== "", h = v(() => {
      if (o === void 0 || s.value === void 0 || o.model().metadata.name !== s.value.ref || u.value?.parentField !== t.field.name) return;
      const M = o.record.value[s.value.field];
      return V(M) ? M : void 0;
    }), x = v(() => {
      if (h.value === void 0) return y.value;
      const M = Il(Et(y.value), h.value);
      return y.value.map((F) => M.has(F.value) ? { ...F, disabled: !0 } : F);
    }), N = v(() => new Set(V(l.value) ? [l.value] : [])), ue = Ut(() => x.value, () => N.value), ee = ue.search, te = D(), de = v(() => V(l.value) ? (y.value.find((F) => F.value === l.value) ?? (te.value?.value === l.value ? te.value : void 0))?.title ?? "" : "");
    B([l, s], async () => {
      const M = l.value;
      if (!V(M) || de.value !== "" || n === void 0 || s.value === void 0) return;
      const F = await n.get(s.value, M).catch(() => {
      });
      l.value === M && (te.value = { value: M, title: F?.title ?? `#${M}` });
    }, { immediate: !0 });
    let le = 0;
    async function $e() {
      if (u.value === void 0) return;
      const M = ++le;
      d.value = !0, c.value = null;
      try {
        const F = await u.value.load();
        if (M !== le) return;
        y.value = F, await Kt(), ue.reveal();
      } catch (F) {
        M === le && (c.value = F instanceof Error ? F.message : String(F));
      } finally {
        M === le && (d.value = !1);
      }
    }
    B(() => s.value?.ref, () => {
      y.value = [];
    });
    function ce() {
      t.readonly || g.value || (ee.value = "", g.value = !0, $e());
    }
    function Fe(M) {
      l.value = M, g.value = !1, p.value?.focus();
    }
    function Ne(M) {
      ["Enter", " ", "ArrowDown"].includes(M.key) && (M.preventDefault(), ce());
    }
    return (M, F) => (b(), O(q, null, [
      $(r(ae), Z(M.$attrs, {
        ref_key: "input",
        ref: p,
        "model-value": de.value,
        "validation-value": l.value ?? null,
        label: r(R)(e.field),
        hint: e.field.description,
        rules: i.value,
        readonly: "",
        clearable: !f.value && !e.readonly,
        "append-inner-icon": e.readonly ? void 0 : "$dropdown",
        role: "combobox",
        "aria-haspopup": "tree",
        "aria-expanded": g.value,
        class: ["model-tree-field", { "model-tree-field-editable": !e.readonly }],
        "onClick:control": ce,
        "onClick:appendInner": ce,
        "onClick:clear": F[0] || (F[0] = (ne) => l.value = null),
        onKeydown: Ne
      }), null, 16, ["model-value", "validation-value", "label", "hint", "rules", "clearable", "append-inner-icon", "aria-expanded", "class"]),
      $(r($t), {
        modelValue: g.value,
        "onUpdate:modelValue": F[2] || (F[2] = (ne) => g.value = ne),
        target: p.value,
        "open-on-click": !1,
        "close-on-content-click": !1,
        location: "bottom start",
        onAfterEnter: F[3] || (F[3] = (ne) => m.value?.focus())
      }, {
        default: k(() => [
          $(r(ye), {
            "min-width": "300",
            "max-width": "560",
            "max-height": "420",
            class: "d-flex flex-column"
          }, {
            default: k(() => [
              _("div", vn, [
                $(r(ae), {
                  ref_key: "searchInput",
                  ref: m,
                  modelValue: r(ee),
                  "onUpdate:modelValue": F[1] || (F[1] = (ne) => G(ee) ? ee.value = ne : null),
                  placeholder: r(a).search,
                  "aria-label": r(a).search,
                  "prepend-inner-icon": "mdi-magnify",
                  density: "compact",
                  variant: "outlined",
                  "hide-details": "",
                  clearable: ""
                }, null, 8, ["modelValue", "placeholder", "aria-label"])
              ]),
              $(r(xt), {
                active: d.value,
                indeterminate: "",
                height: "2"
              }, null, 8, ["active"]),
              _("div", yn, [
                c.value ? (b(), T(r(Je), {
                  key: 0,
                  type: "error",
                  variant: "tonal",
                  density: "compact",
                  class: "ma-2"
                }, {
                  default: k(() => [
                    L(A(c.value), 1)
                  ]),
                  _: 1
                })) : I("", !0),
                $(jt, {
                  single: "",
                  state: r(ue),
                  selected: N.value,
                  texts: r(a),
                  empty: !d.value && !c.value,
                  onToggle: Fe
                }, null, 8, ["state", "selected", "texts", "empty"])
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue", "target"])
    ], 64));
  }
}), gn = /* @__PURE__ */ ie(pn, [["__scopeId", "data-v-eb7f7c7c"]]), Rt = /* @__PURE__ */ U({
  __name: "ModelField",
  props: /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = {
      integer: oe,
      number: oe,
      text: oe,
      date: oe,
      time: oe,
      datetime: oe,
      longText: Ee,
      json: Ee,
      boolean: Rl,
      enum: Ce,
      multiEnum: Ce,
      tags: Ce,
      object: Gl,
      objectList: Hl
    }, o = Lt(() => t.models), a = et(), s = v(() => Y(t.field)), u = v(() => {
      const f = dl(t.field);
      return f !== void 0 ? o.value(f) : void 0;
    }), i = v(() => {
      const f = Oe(t.field);
      if (a !== void 0 && f !== void 0)
        return a.tree?.(f) !== void 0 ? gn : Wl;
      if (s.value !== "unsupported")
        return (s.value === "object" || s.value === "objectList") && u.value === void 0 ? Ee : n[s.value];
    });
    return (f, y) => i.value === void 0 ? (b(), T(r(ae), {
      key: 0,
      "model-value": r(Re)(e.field, l.value),
      label: r(R)(e.field),
      hint: e.field.description,
      readonly: ""
    }, null, 8, ["model-value", "label", "hint"])) : u.value !== void 0 ? (b(), T(re(i.value), {
      key: 1,
      modelValue: l.value,
      "onUpdate:modelValue": y[0] || (y[0] = (d) => l.value = d),
      field: e.field,
      model: u.value,
      mode: e.mode,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "model", "mode", "readonly", "messages"])) : (b(), T(re(i.value), {
      key: 2,
      modelValue: l.value,
      "onUpdate:modelValue": y[1] || (y[1] = (d) => l.value = d),
      field: e.field,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "readonly", "messages"]));
  }
}), bn = {
  key: 1,
  class: "d-flex ga-2"
}, jn = /* @__PURE__ */ U({
  __name: "ModelForm",
  props: /* @__PURE__ */ j({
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
  emits: /* @__PURE__ */ j(["submit", "cancel"], ["update:modelValue"]),
  setup(e, { expose: t, emit: l }) {
    const n = e, o = E(e, "modelValue"), a = l;
    Lt(() => n.models);
    const s = Bl(() => n.components), u = Ke(), i = v(() => Object.keys(u).filter((m) => m.startsWith("field."))), f = v(() => Ct(n.model)), y = v(() => ({
      submit: g,
      cancel: p,
      validate: c,
      mode: n.mode,
      record: o.value,
      submitText: n.submitText ?? f.value.submitText ?? "Save",
      cancelText: n.cancelText ?? f.value.cancelText ?? "Cancel"
    })), d = D();
    async function c() {
      return (await d.value?.validate())?.valid ?? !1;
    }
    async function g() {
      await c() && a("submit", o.value);
    }
    function p() {
      a("cancel");
    }
    return B(() => n.mode, (m) => {
      m === "create" && (o.value = { ...He(n.model), ...o.value });
    }, { immediate: !0 }), t({
      validate: c,
      resetValidation: () => d.value?.resetValidation()
    }), (m, V) => (b(), T(r(Xt), {
      ref_key: "form",
      ref: d,
      onSubmit: qt(g, ["prevent"])
    }, {
      default: k(() => [
        $(lt, {
          modelValue: o.value,
          "onUpdate:modelValue": V[0] || (V[0] = (h) => o.value = h),
          model: e.model,
          mode: e.mode,
          fields: e.fields,
          exclude: e.exclude,
          messages: e.messages
        }, qe({ _: 2 }, [
          r(u).default ? {
            name: "default",
            fn: k((h) => [
              se(m.$slots, "default", me(Le(h)))
            ]),
            key: "0"
          } : void 0,
          J(i.value, (h) => ({
            name: h,
            fn: k((x) => [
              se(m.$slots, h, me(Le(x)))
            ])
          }))
        ]), 1032, ["modelValue", "model", "mode", "fields", "exclude", "messages"]),
        e.mode !== "view" ? se(m.$slots, "actions", me(Z({ key: 0 }, y.value)), () => [
          e.hideActions ? I("", !0) : (b(), O(q, { key: 0 }, [
            f.value.actions !== void 0 ? (b(), T(re(r(s)(f.value.actions)), me(Z({ key: 0 }, y.value)), null, 16)) : (b(), O("div", bn, [
              $(r(Qt)),
              $(r(K), {
                variant: "text",
                onClick: p
              }, {
                default: k(() => [
                  L(A(y.value.cancelText), 1)
                ]),
                _: 1
              }),
              $(r(K), {
                type: "submit",
                color: "primary"
              }, {
                default: k(() => [
                  L(A(y.value.submitText), 1)
                ]),
                _: 1
              })
            ]))
          ], 64))
        ]) : I("", !0)
      ]),
      _: 3
    }, 512));
  }
}), hn = ["aria-label"], kn = /* @__PURE__ */ U({
  inheritAttrs: !1,
  __name: "ModelDateTimeFilter",
  props: /* @__PURE__ */ j({
    field: {},
    timeLabel: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = E(e, "modelValue"), n = D(""), o = D(""), a = v(() => {
      if (!n.value || n.value < "1000") return null;
      if (!o.value) return n.value;
      const s = ge(t.field, `${n.value}T${o.value}`);
      return s.ok ? s.value : null;
    });
    return B(l, (s) => {
      if ((s ?? null) === a.value) return;
      const u = Ot(s) ? s : String(De(t.field, s));
      n.value = u.slice(0, 10), o.value = u.slice(11).replace(/^(\d\d:\d\d):00$/, "$1");
    }, { immediate: !0 }), B(a, (s) => {
      s !== (l.value ?? null) && (l.value = s);
    }), (s, u) => (b(), O("div", {
      class: ze(["model-date-time-filter", s.$attrs.class]),
      role: "group",
      "aria-label": r(R)(e.field)
    }, [
      $(r(ae), Z({ ...s.$attrs, class: void 0 }, {
        modelValue: n.value,
        "onUpdate:modelValue": u[0] || (u[0] = (i) => n.value = i),
        type: "date",
        max: "9999-12-31",
        label: r(R)(e.field)
      }), null, 16, ["modelValue", "label"]),
      $(r(ae), Z({ ...s.$attrs, class: void 0 }, {
        modelValue: o.value,
        "onUpdate:modelValue": u[1] || (u[1] = (i) => o.value = i),
        type: "time",
        label: e.timeLabel,
        disabled: !n.value,
        class: "model-date-time-filter-time"
      }), null, 16, ["modelValue", "label", "disabled"])
    ], 10, hn));
  }
}), Vn = /* @__PURE__ */ ie(kn, [["__scopeId", "data-v-828a115b"]]), $n = /* @__PURE__ */ Symbol("vuetify-bridge list texts");
function xn(e) {
  const t = H($n, void 0);
  return v(() => xl(r(t), e()));
}
const Sn = { class: "model-table-filters d-flex flex-wrap align-center ga-3" }, Tn = {
  key: 0,
  class: "d-flex align-center"
}, Mn = /* @__PURE__ */ U({
  __name: "ModelTableFilters",
  props: /* @__PURE__ */ j({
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
    const t = e, l = xn(() => t.texts), n = E(e, "filters"), o = E(e, "sort"), a = v(() => t.filterOptions.filter((p) => p.input === "value")), s = (p) => Y(Se(t.model, p)) === "datetime", u = v(() => t.filterOptions.filter((p) => p.input === "switch")), i = v(() => t.filterOptions.some((p) => _e(p, n.value[p.name])));
    function f(p, m) {
      const V = { ...n.value };
      m == null || m === "" || m === !1 ? delete V[p] : V[p] = m, n.value = V;
    }
    const y = v(() => t.sortOptions.find((p) => p.key === o.value[0]?.key)), d = v(() => t.sortOptions.map((p) => ({ title: Tl(t.model, p, l.value), value: p.key })));
    function c(p) {
      const m = t.sortOptions.find((V) => V.key === p);
      o.value = m !== void 0 ? [{ key: m.key, order: m.directions[0] }] : [];
    }
    function g() {
      const [p, ...m] = o.value;
      o.value = [{ key: p.key, order: p.order === "asc" ? "desc" : "asc" }, ...m];
    }
    return (p, m) => (b(), O("div", Sn, [
      (b(!0), O(q, null, J(a.value, (V) => (b(), O(q, {
        key: V.name
      }, [
        s(V) ? (b(), T(Vn, {
          key: 0,
          field: r(Se)(e.model, V, r(l)),
          "time-label": r(l).time,
          "model-value": n.value[V.name] ?? null,
          class: "model-table-filter model-table-filter-wide",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": (h) => f(V.name, h)
        }, null, 8, ["field", "time-label", "model-value", "onUpdate:modelValue"])) : (b(), T(Rt, {
          key: 1,
          field: r(Se)(e.model, V, r(l)),
          "model-value": n.value[V.name] ?? null,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": (h) => f(V.name, h)
        }, null, 8, ["field", "model-value", "onUpdate:modelValue"]))
      ], 64))), 128)),
      (b(!0), O(q, null, J(u.value, (V) => (b(), T(r(Ye), {
        key: V.name,
        label: r(At)(e.model, V, r(l)),
        "model-value": n.value[V.name] === !0,
        class: "flex-grow-0",
        density: "compact",
        "hide-details": "",
        "onUpdate:modelValue": (h) => f(V.name, h === !0)
      }, null, 8, ["label", "model-value", "onUpdate:modelValue"]))), 128)),
      e.sortOptions.length > 0 ? (b(), O("div", Tn, [
        $(r(Vt), {
          "model-value": y.value?.key ?? null,
          items: d.value,
          label: r(l).sortBy,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": c
        }, null, 8, ["model-value", "items", "label"]),
        y.value !== void 0 && y.value.directions.length > 1 ? (b(), T(r(K), {
          key: 0,
          icon: o.value[0].order === "asc" ? "$sortAsc" : "$sortDesc",
          "aria-label": o.value[0].order === "asc" ? r(l).ascending : r(l).descending,
          variant: "text",
          size: "small",
          onClick: g
        }, null, 8, ["icon", "aria-label"])) : I("", !0)
      ])) : I("", !0),
      i.value ? (b(), T(r(K), {
        key: 1,
        variant: "text",
        size: "small",
        onClick: m[0] || (m[0] = (V) => n.value = {})
      }, {
        default: k(() => [
          L(A(r(l).clearFilters), 1)
        ]),
        _: 1
      })) : I("", !0)
    ]));
  }
}), wn = /* @__PURE__ */ ie(Mn, [["__scopeId", "data-v-e5750ae5"]]), On = { class: "model-table" }, Un = /* @__PURE__ */ U({
  inheritAttrs: !1,
  __name: "ModelTable",
  props: /* @__PURE__ */ j({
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
  emits: /* @__PURE__ */ j(["update:query"], ["update:filters", "update:sort", "update:page", "update:itemsPerPage"]),
  setup(e, { emit: t }) {
    const l = e, n = E(e, "filters"), o = E(e, "sort"), a = E(e, "page"), s = E(e, "itemsPerPage"), u = t, i = Ke(), f = /* @__PURE__ */ new Set(["integer", "number"]), y = /* @__PURE__ */ new Set(["json", "object", "objectList", "tags", "multiEnum", "unsupported"]), d = v(() => wt(l.model, l.fields, l.exclude)), c = v(() => Sl(l.model)), g = v(() => l.itemsLength !== void 0), p = v(() => c.value ? Nt(l.model) : []), m = v(() => c.value ? Qe(l.model) : []), V = v(() => new Set(p.value.map((S) => S.field).filter(Boolean))), h = v(() => new Set(d.value.map((S) => S.name))), x = (S) => p.value.find((w) => w.key === S) ?? p.value.find((w) => w.field === S), N = v(() => p.value.filter((S) => S.field === void 0 || !h.value.has(S.field) ? !0 : S.key !== x(S.field)?.key)), ue = v(() => d.value.map((S) => {
      const w = Y(S);
      return {
        title: R(S),
        key: S.name,
        align: f.has(w) ? "end" : "start",
        sortable: c.value ? V.value.has(S.name) : !y.has(w)
      };
    }));
    function ee(S, w) {
      return w === void 0 ? S.directions[0] : w === S.directions[0] ? S.directions[1] : void 0;
    }
    const te = v({
      get: () => o.value.map((S) => {
        const w = Me(l.model, S.key)?.field;
        return w !== void 0 && h.value.has(w) ? { key: w, order: S.order } : S;
      }),
      set: (S) => {
        const w = te.value, C = (P) => o.value.find((z) => Me(l.model, z.key)?.field === P), X = S.flatMap((P) => {
          const z = x(P.key);
          if (z === void 0) return [P];
          const Q = C(P.key);
          if (Q !== void 0 && w.some((at) => at.key === P.key && at.order === P.order)) return [Q];
          const nt = ee(z, Q?.order);
          return nt === void 0 ? [] : [{ key: P.key, order: nt }];
        });
        if (!S.some((P) => !w.some((z) => z.key === P.key)))
          for (const P of w.filter((z) => !S.some((Q) => Q.key === z.key))) {
            const z = x(P.key), Q = z !== void 0 ? ee(z, C(P.key)?.order) : void 0;
            Q !== void 0 && X.push({ key: P.key, order: Q });
          }
        o.value = X;
      }
    }), de = v(() => ({ functions: l.functions, predicates: l.predicates })), le = v(() => Fl(l.model, l.items, n.value, de.value)), $e = v(() => Nl(l.model, le.value, o.value, de.value)), ce = v(() => s.value <= 0 ? $e.value : $e.value.slice((a.value - 1) * s.value, a.value * s.value)), Fe = v(() => !c.value || g.value ? l.items : ce.value), Ne = v(() => c.value && !g.value ? le.value.length : l.itemsLength);
    B(n, () => {
      a.value = 1;
    }, { deep: !0 }), B([c, g, o, n, a, s], () => {
      c.value && g.value && u("update:query", Cl(l.model, { sort: o.value, filters: n.value, page: a.value, itemsPerPage: s.value }));
    }, { immediate: !0, deep: !0 });
    const M = v(() => l.itemKey ?? ml(l.model) ?? "id"), F = v(() => new Set(d.value.map((S) => `item.${S.name}`))), ne = v(() => Object.keys(i).filter((S) => !F.value.has(S)));
    return (S, w) => (b(), O("div", On, [
      c.value && e.filterBar && (m.value.length > 0 || N.value.length > 0) ? (b(), T(wn, {
        key: 0,
        filters: n.value,
        "onUpdate:filters": w[0] || (w[0] = (C) => n.value = C),
        sort: o.value,
        "onUpdate:sort": w[1] || (w[1] = (C) => o.value = C),
        model: e.model,
        "filter-options": m.value,
        "sort-options": N.value,
        texts: e.texts,
        class: "mb-2"
      }, null, 8, ["filters", "sort", "model", "filter-options", "sort-options", "texts"])) : I("", !0),
      (b(), T(re(c.value || e.itemsLength !== void 0 ? r(_t) : r(el)), Z(S.$attrs, {
        page: a.value,
        "onUpdate:page": w[2] || (w[2] = (C) => a.value = C),
        "items-per-page": s.value,
        "onUpdate:itemsPerPage": w[3] || (w[3] = (C) => s.value = C),
        headers: ue.value,
        items: Fe.value,
        "item-value": M.value,
        "items-length": Ne.value
      }, zt(c.value ? { "update:sortBy": (C) => {
        te.value = C;
      } } : {}), {
        "sort-by": c.value ? te.value : void 0
      }), qe({ _: 2 }, [
        J(d.value, (C) => ({
          name: `item.${C.name}`,
          fn: k((X) => [
            se(S.$slots, `item.${C.name}`, Z(X, {
              field: C,
              formatted: r(Re)(C, X.value, e.locale)
            }), () => [
              L(A(r(Re)(C, X.value, e.locale)), 1)
            ])
          ])
        })),
        J(ne.value, (C) => ({
          name: C,
          fn: k((X) => [
            se(S.$slots, C, me(Le(X ?? {})))
          ])
        }))
      ]), 1040, ["page", "items-per-page", "headers", "items", "item-value", "items-length", "sort-by"]))
    ]));
  }
}), Fn = { class: "pa-2 pb-0" }, Nn = { class: "overflow-y-auto flex-grow-1" }, An = { class: "d-flex justify-end pa-1" }, Cn = /* @__PURE__ */ U({
  inheritAttrs: !1,
  __name: "TreeSelect",
  props: /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = E(e, "open"), o = Dt(() => t.texts), a = v(() => new Set(l.value)), s = Ut(() => t.items, () => a.value), u = s.search, i = v(() => new Map(t.items.map((g) => [g.value, g.title]))), f = v(() => l.value.filter((g) => !i.value.has(g))), y = (g) => i.value.get(g) ?? t.titles?.get(g), d = v(() => {
      const g = l.value;
      return g.length === 0 ? t.label : (g.length === 1 ? y(g[0]) : void 0) ?? `${t.label}: ${g.length}`;
    });
    function c(g, p) {
      const m = l.value.filter((V) => V !== g);
      p && m.push(g), l.value = m;
    }
    return (g, p) => (b(), T(r($t), {
      modelValue: n.value,
      "onUpdate:modelValue": p[2] || (p[2] = (m) => n.value = m),
      "close-on-content-click": !1
    }, {
      activator: k(({ props: m }) => [
        $(r(K), Z({
          "append-icon": "mdi-menu-down",
          variant: "outlined",
          density: "compact",
          height: "40"
        }, Z(m, g.$attrs), { class: "tree-select" }), {
          default: k(() => [
            L(A(d.value), 1)
          ]),
          _: 1
        }, 16)
      ]),
      default: k(() => [
        $(r(ye), {
          width: "400",
          "max-height": "520",
          class: "d-flex flex-column"
        }, {
          default: k(() => [
            _("div", Fn, [
              $(r(ae), {
                modelValue: r(u),
                "onUpdate:modelValue": p[0] || (p[0] = (m) => G(u) ? u.value = m : null),
                placeholder: r(o).search,
                "prepend-inner-icon": "mdi-magnify",
                density: "compact",
                variant: "outlined",
                "hide-details": "",
                clearable: ""
              }, null, 8, ["modelValue", "placeholder"])
            ]),
            $(r(xt), {
              active: e.loading,
              indeterminate: "",
              height: "2"
            }, null, 8, ["active"]),
            _("div", Nn, [
              e.error ? (b(), T(r(Je), {
                key: 0,
                type: "error",
                variant: "tonal",
                density: "compact",
                class: "ma-2"
              }, {
                default: k(() => [
                  L(A(e.error), 1)
                ]),
                _: 1
              })) : I("", !0),
              f.value.length > 0 ? (b(), T(r(tl), {
                key: 1,
                density: "compact",
                class: "py-0"
              }, {
                default: k(() => [
                  $(r(ll), null, {
                    default: k(() => [
                      L(A(r(o).selectedNotListed), 1)
                    ]),
                    _: 1
                  }),
                  (b(!0), O(q, null, J(f.value, (m) => (b(), T(r(nl), {
                    key: m,
                    density: "compact"
                  }, {
                    default: k(() => [
                      $(r(Ye), {
                        "model-value": !0,
                        label: y(m) ?? `#${m}`,
                        density: "compact",
                        "hide-details": "",
                        "onUpdate:modelValue": (V) => c(m, !1)
                      }, null, 8, ["label", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024))), 128)),
                  $(r(ot))
                ]),
                _: 1
              })) : I("", !0),
              $(jt, {
                state: r(s),
                selected: a.value,
                texts: r(o),
                empty: !e.loading && !e.error,
                onToggle: c
              }, null, 8, ["state", "selected", "texts", "empty"])
            ]),
            l.value.length > 0 ? (b(), O(q, { key: 0 }, [
              $(r(ot)),
              _("div", An, [
                $(r(K), {
                  variant: "text",
                  size: "small",
                  onClick: p[1] || (p[1] = (m) => l.value = [])
                }, {
                  default: k(() => [
                    L(A(r(o).clear), 1)
                  ]),
                  _: 1
                })
              ])
            ], 64)) : I("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}), Dn = /* @__PURE__ */ ie(Cn, [["__scopeId", "data-v-129f9f79"]]);
export {
  Xl as EnumTitlesKey,
  Pe as FormComponentsKey,
  St as INTEGER_RANGES,
  $n as ListTextsKey,
  Rl as ModelBooleanField,
  Rt as ModelField,
  lt as ModelFields,
  jn as ModelForm,
  Jl as ModelFormField,
  Pl as ModelInputControl,
  Gl as ModelObjectField,
  Hl as ModelObjectListField,
  Wl as ModelReferenceField,
  Ce as ModelSelectField,
  Un as ModelTable,
  wn as ModelTableFilters,
  oe as ModelTextField,
  Ee as ModelTextareaField,
  gn as ModelTreeField,
  pt as ModelsKey,
  Dl as ReferencesKey,
  Dn as TreeSelect,
  fn as TreeTextsKey,
  Il as branchValues,
  Et as buildTree,
  $l as defaultListTexts,
  ut as defaultMessages,
  jl as defaultTreeTexts,
  He as emptyRecord,
  Ze as enumValues,
  W as fieldConstraints,
  Y as fieldKind,
  R as fieldLabel,
  ke as fieldRules,
  Se as filterField,
  At as filterLabel,
  Fl as filterRows,
  Oe as foreignKeyOf,
  El as formField,
  Ct as formOf,
  we as formOptions,
  Re as formatValue,
  ge as fromInput,
  Sl as hasListOptions,
  Tt as humanize,
  yt as initiallyOpened,
  bl as inputRules,
  Ot as isDateAlone,
  cl as isEditable,
  pe as isEmpty,
  _e as isFilterOn,
  he as isRequired,
  Mt as isVisible,
  Qe as listFilterOptions,
  Cl as listQuery,
  Nt as listSortOptions,
  ml as primaryKeyField,
  kl as recordErrors,
  dl as referencedModel,
  xl as resolveListTexts,
  We as resolveMessages,
  wt as selectFields,
  Tl as sortLabel,
  Me as sortOptionOf,
  Al as sortParameter,
  Nl as sortRows,
  De as toInput,
  ft as toResolver,
  Ql as useEnumTitle,
  Ve as useFieldInput,
  Kl as useFormComponents,
  Yl as useFormFields,
  xn as useListTexts,
  Lt as useModels,
  et as useReferences,
  Dt as useTreeTexts,
  Ll as visibleRows
};

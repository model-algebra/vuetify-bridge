import { inject as W, computed as y, isRef as Z, provide as qe, ref as R, watch as K, defineComponent as I, mergeModels as L, useModel as E, createBlock as S, openBlock as b, unref as r, resolveDynamicComponent as ue, h as Se, useSlots as ze, createElementBlock as w, Fragment as B, renderSlot as ie, createVNode as V, withCtx as $, renderList as Y, createTextVNode as U, toDisplayString as A, createCommentVNode as j, createSlots as Ye, onMounted as zt, normalizeClass as Je, normalizeStyle as Yt, createElementVNode as ee, shallowRef as kt, mergeProps as H, nextTick as Jt, withModifiers as Gt, normalizeProps as ve, guardReactiveProps as je, toHandlers as Zt } from "vue";
import { VCheckbox as Ge, VRow as Vt, VCol as xt, VAlert as Ze, VInput as Ae, VCard as ge, VCardItem as De, VCardTitle as Re, VCardSubtitle as St, VBtn as q, VCardText as Pe, VTextField as oe, VAutocomplete as Ht, VCombobox as Wt, VSelect as Tt, VTextarea as Xt, VIcon as Qt, VMenu as Mt, VProgressLinear as wt, VForm as _t, VSpacer as el, VDataTableServer as tl, VDataTable as ll, VList as nl, VListSubheader as al, VListItem as sl, VDivider as ot } from "vuetify/components";
import { sortOptions as ol, filterOptions as rl } from "model-algebra-common";
const Ot = /* @__PURE__ */ new Map([
  ["integer", void 0],
  ["INT16", [-32768, 32767]],
  ["INT32", [-2147483648, 2147483647]],
  ["INT64", void 0]
]), il = /* @__PURE__ */ new Set(["number", "FLOAT32", "FLOAT64", "DECIMAL"]), ul = /* @__PURE__ */ new Set(["string", "STRING", "UUID", "DURATION"]), dl = /* @__PURE__ */ new Set(["DATETIME", "TIMESTAMP", "TIMESTAMP_TZ"]), cl = /* @__PURE__ */ new Set(["JSON", "UNION", "object", "array"]), ml = /* @__PURE__ */ new Set(["integer", "number", "date", "time", "datetime"]);
function X(e) {
  const t = e.constraints;
  return t == null ? {} : Array.isArray(t) ? Object.fromEntries(t.map((l) => [l.name, l.value])) : t;
}
function He(e) {
  const t = X(e).enum;
  if (Array.isArray(t)) return t;
  const l = e.type === "ARRAY" ? e.parameters?.items : e, n = l?.type === "ENUM" ? l.parameters?.values : void 0;
  return Array.isArray(n) ? n : void 0;
}
function Te(e) {
  const t = e.type;
  if (Ot.has(t)) return "integer";
  if (il.has(t)) return "number";
  if (ul.has(t)) return "text";
  if (t === "TEXT") return "longText";
  if (t === "boolean" || t === "BOOLEAN") return "boolean";
  if (t === "ENUM") return "enum";
  if (t === "date" || t === "DATE") return "date";
  if (t === "TIME") return "time";
  if (dl.has(t)) return "datetime";
  if (t === "OBJECT") return "object";
  if (cl.has(t)) return "json";
  if (t === "RANGE") {
    const l = e.parameters?.items;
    return l !== void 0 && ml.has(Te(l)) ? "range" : "unsupported";
  }
  return "unsupported";
}
function J(e) {
  if (e.type === "ARRAY") {
    if (He(e) !== void 0) return "multiEnum";
    const t = e.parameters?.items, l = t !== void 0 ? Te(t) : "json";
    return l === "text" ? "tags" : l === "object" ? "objectList" : "json";
  }
  return X(e).enum !== void 0 && Te(e) === "text" ? "enum" : Te(e);
}
function Ee(e) {
  const t = X(e), l = t.foreignKey ?? t.foreign_key;
  if (typeof l?.ref == "string")
    return { ref: l.ref, field: typeof l.field == "string" ? l.field : "id" };
}
function we(e, t) {
  const l = e.parameters.items;
  return {
    name: `${e.name}.${t}`,
    label: `${D(e)} ${t === "min" ? "from" : "to"}`,
    type: l.type,
    parameters: l.parameters
  };
}
function fl(e) {
  const t = e.type === "ARRAY" ? e.parameters?.items : e, l = t?.type === "OBJECT" ? t.parameters?.ref : void 0;
  return typeof l == "string" ? l : void 0;
}
function D(e) {
  return e.label ?? Ft(e.name);
}
function Ft(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((l) => l.length > 0).map((l, n) => {
    const s = l.length > 1 && l === l.toUpperCase() ? l : l.toLowerCase();
    return n === 0 ? s[0].toUpperCase() + s.slice(1) : s;
  }).join(" ");
}
function ke(e) {
  const t = X(e);
  return t.nullable === !1 || t.required === !0;
}
function Nt(e, t) {
  return !(t === "create" && X(e).identity !== void 0);
}
function vl(e, t) {
  if (t === "view" || J(e) === "unsupported") return !1;
  const l = X(e);
  return l.identity === "always" ? !1 : !(t === "edit" && (l.primaryKey === !0 || l.identity !== void 0));
}
function At(e, t, l = []) {
  const n = new Map(e.fields.map((a) => [a.name, a]));
  return (t === void 0 ? e.fields : t.map((a) => {
    const o = n.get(a);
    if (o === void 0)
      throw new Error(`Model ${e.metadata.name} has no field ${a}`);
    return o;
  })).filter((a) => !l.includes(a.name));
}
function yl(e) {
  const t = e.fields.find((n) => X(n).primaryKey === !0);
  if (t !== void 0) return t.name;
  const l = e.constraints?.find((n) => n.type === "primaryKey");
  return l?.fields?.length === 1 ? l.fields[0] : void 0;
}
function We(e) {
  return Object.fromEntries(e.fields.map((t) => {
    const l = X(t).default, n = l !== null && typeof l == "object" && "value" in l ? l.value : null;
    return [t.name, n];
  }));
}
const ye = (e, t = 2) => String(e).padStart(t, "0"), rt = (e) => `${e.getFullYear()}-${ye(e.getMonth() + 1)}-${ye(e.getDate())}`, it = (e) => `${ye(e.getHours())}:${ye(e.getMinutes())}:${ye(e.getSeconds())}`;
function ut(e) {
  if (e instanceof Date) return e;
  if (typeof e == "string" && /(Z|[+-]\d\d:?\d\d)$/.test(e)) return new Date(e);
}
function Et(e) {
  return typeof e == "string" && /^\d{4}-\d\d-\d\d$/.test(e);
}
function G(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function Be(e, t) {
  const l = J(e);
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
      const n = ut(t);
      return n !== void 0 ? rt(n) : String(t).slice(0, 10);
    }
    case "time":
      return t instanceof Date ? it(t) : String(t);
    case "datetime": {
      const n = ut(t);
      return n !== void 0 ? `${rt(n)}T${it(n)}` : String(t).replace(" ", "T").slice(0, 19);
    }
    case "json":
    case "object":
    case "objectList":
    case "range":
      return JSON.stringify(t, null, 2);
    default:
      return String(t);
  }
}
function be(e, t) {
  const l = J(e);
  if (l === "multiEnum" || l === "tags")
    return { ok: !0, value: Array.isArray(t) ? t : [] };
  if (G(t)) return { ok: !0, value: null };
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
    case "range":
      try {
        return { ok: !0, value: JSON.parse(String(t)) };
      } catch {
        return { ok: !1, error: "json" };
      }
    default:
      return { ok: !0, value: t };
  }
}
const pl = {
  "=": "equal to",
  "!=": "different from",
  "<": "less than",
  "<=": "at most",
  ">": "greater than",
  ">=": "at least"
}, dt = {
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
  rangeBounds: (e) => `${e} must have both a start and an end`,
  rangeOrder: (e) => `${e} must not end before it starts`,
  check: (e, t, l) => `${e} must be ${pl[t]} ${l}`
};
function Xe(e) {
  return e === void 0 ? dt : { ...dt, ...e };
}
const gl = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, bl = /^-?P(?!$)(\d+(\.\d+)?Y)?(\d+(\.\d+)?M)?(\d+(\.\d+)?W)?(\d+(\.\d+)?D)?(T(?=\d)(\d+(\.\d+)?H)?(\d+(\.\d+)?M)?(\d+(\.\d+)?S)?)?$/;
function hl(e) {
  const [t, l] = String(e).split("e"), n = t.split(".")[1]?.length ?? 0;
  return Math.max(0, n - Number(l ?? 0));
}
const $l = (e) => e instanceof Date ? !Number.isNaN(e.getTime()) : !Number.isNaN(new Date(String(e)).getTime());
function ct(e, t) {
  return t instanceof Date ? t.getTime() : e === "TIME" ? String(t).padEnd(8, ":00") : typeof t == "number" ? t : new Date(String(t)).getTime();
}
function re(e, t) {
  const l = Xe(t), n = D(e), s = J(e), a = X(e), o = e.parameters ?? {}, u = [], i = (d, c) => u.push((v) => d(v) || c);
  if ((s === "integer" || s === "number") && i((d) => typeof d == "number" && Number.isFinite(d), l.number(n)), s === "integer") {
    i((c) => Number.isInteger(c), l.integer(n));
    const d = Ot.get(e.type);
    d !== void 0 && (i((c) => c >= d[0], l.min(n, d[0])), i((c) => c <= d[1], l.max(n, d[1])));
  }
  if (e.type === "DECIMAL" && typeof o.scale == "number" && i((d) => hl(d) <= o.scale, l.decimals(n, o.scale)), typeof a.min == "number" && i((d) => d >= a.min, l.min(n, a.min)), typeof a.max == "number" && i((d) => d <= a.max, l.max(n, a.max)), e.type === "STRING" && typeof o.length == "number" && i((d) => String(d).length <= o.length, l.maxLength(n, o.length)), e.type === "UUID" && i((d) => gl.test(String(d)), l.uuid(n)), e.type === "DURATION" && i((d) => bl.test(String(d)), l.duration(n)), typeof a.regex == "string" && e.type !== "ARRAY") {
    const d = new RegExp(a.regex);
    i((c) => d.test(String(c)), l.pattern(n, a.regex));
  }
  const m = He(e);
  if (m !== void 0 && i(
    (d) => Array.isArray(d) ? d.every((c) => m.includes(c)) : m.includes(d),
    l.oneOf(n, m)
  ), (s === "date" || s === "datetime") && i($l, l.date(n)), s === "range") {
    const d = ["min", "max"].map((v) => ({ bound: v, rules: re(we(e, v), t) }));
    i((v) => !G(v.min) && !G(v.max), l.rangeBounds(n));
    for (const { bound: v, rules: g } of d)
      u.push((f) => g.map((k) => k(f[v])).find((k) => k !== !0) ?? !0);
    const c = o.items.type;
    i((v) => ct(c, v.min) <= ct(c, v.max), l.rangeOrder(n));
  }
  const p = ke(e);
  return [(d) => {
    if (G(d)) return p ? l.required(n) : !0;
    for (const c of u) {
      const v = c(d);
      if (v !== !0) return v;
    }
    return !0;
  }];
}
function kl(e, t) {
  const l = Xe(t), n = D(e), s = re(e, t);
  return [(a) => {
    const o = be(e, a);
    if (!o.ok) return l[o.error](n);
    for (const u of s) {
      const i = u(o.value);
      if (i !== !0) return i;
    }
    return !0;
  }];
}
const mt = (e) => e instanceof Date ? e.getTime() : e;
function Vl(e, t, l) {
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
function xl(e, t, l) {
  const n = Xe(l), s = new Map(e.fields.map((u) => [u.name, u])), a = (u) => {
    const i = s.get(u);
    return i !== void 0 ? D(i) : u;
  }, o = [];
  for (const u of e.constraints ?? []) {
    if (u.type !== "check" || u.rule === void 0) continue;
    const i = u.rule, m = t[i.field], p = i.otherField !== void 0 ? t[i.otherField] : i.value;
    if (!(G(m) || G(p)) && !Vl(i.op, mt(m), mt(p))) {
      const d = i.otherField !== void 0 ? a(i.otherField) : String(i.value);
      o.push(n.check(a(i.field), i.op, d));
    }
  }
  return o;
}
const ft = 60;
function vt(e) {
  if (e instanceof Date) return e;
  const t = String(e), l = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return l !== null ? new Date(Number(l[1]), Number(l[2]) - 1, Number(l[3])) : new Date(t);
}
function he(e, t, l) {
  if (t == null) return "";
  switch (J(e)) {
    case "integer":
    case "number": {
      if (typeof t != "number") return String(t);
      const n = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return new Intl.NumberFormat(l, typeof n == "number" ? { minimumFractionDigits: n, maximumFractionDigits: n } : { maximumFractionDigits: 20 }).format(t);
    }
    case "boolean":
      return t ? "Yes" : "No";
    case "date": {
      const n = vt(t);
      return Number.isNaN(n.getTime()) ? String(t) : n.toLocaleDateString(l);
    }
    case "datetime": {
      const n = vt(t);
      return Number.isNaN(n.getTime()) ? String(t) : n.toLocaleString(l);
    }
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t.join(", ") : String(t);
    case "json":
    case "object":
    case "objectList": {
      const n = JSON.stringify(t);
      return n.length > ft ? `${n.slice(0, ft - 1)}…` : n;
    }
    case "range": {
      const { min: n, max: s } = t;
      return `${he(we(e, "min"), n, l)} – ${he(we(e, "max"), s, l)}`;
    }
    case "unsupported":
      return t instanceof Uint8Array ? `${t.length} bytes` : String(t);
    default:
      return String(t);
  }
}
function yt(e) {
  if (typeof e == "function") return e;
  const t = new Map(Array.isArray(e) ? e.map((l) => [l.metadata.name, l]) : Object.entries(e));
  return (l) => t.get(l);
}
const Sl = { "=": "=", "!=": "≠", "<": "<", "<=": "≤", ">": ">", ">=": "≥" }, Qe = (e) => {
  const t = Ft(e);
  return t.charAt(0).toLowerCase() + t.slice(1);
}, Tl = {
  sortBy: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  clearFilters: "Clear filters",
  time: "Time",
  name: Qe
};
function Ml(...e) {
  return Object.assign({}, Tl, ...e.filter((t) => t !== void 0));
}
const Ct = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function wl(e) {
  return e.fields.some((t) => t.sortable !== void 0 || t.filterable !== void 0) || e.sortings !== void 0 || e.filters !== void 0;
}
const Lt = (e) => ol(e), _e = (e) => rl(e);
function $e(e, t) {
  return e.fields.find((l) => l.name === t);
}
function Ol(e, t, l) {
  const n = l?.name ?? Qe;
  if (t.field === void 0) return Ct(n(t.key));
  const s = D($e(e, t.field));
  return t.definitionName === "" ? s : `${s}: ${n(t.definitionName)}`;
}
function It(e, t, l) {
  const n = l?.name ?? Qe;
  if (t.scope === "model") return Ct(n(t.name));
  const s = D($e(e, t.field)), a = t.definitionName !== "" ? `${s}: ${n(t.definitionName)}` : s;
  if (t.predicate !== void 0) return t.definitionName !== "" ? a : `${s}: ${n(t.predicate)}`;
  const o = t.op === "=" && t.input === "value" ? "" : ` ${Sl[t.op]}`;
  if (t.input === "value") return `${a}${o}`;
  if (t.definitionName !== "") return a;
  const u = t.otherField !== void 0 ? D($e(e, t.otherField)) : String(t.value);
  return `${s}${o} ${u}`;
}
function Me(e, t, l) {
  const n = t.valueType === "field" || t.valueType === void 0, s = t.valueType === "field" || t.valueType === void 0 ? $e(e, t.field) : t.valueType, a = n && (t.op === "=" || t.op === "!=" || t.predicate !== void 0) ? Ee($e(e, t.field)) : void 0;
  return {
    name: t.name,
    label: It(e, t, l),
    type: s.type,
    ...s.parameters !== void 0 ? { parameters: s.parameters } : {},
    ...a !== void 0 ? { constraints: { foreignKey: a } } : {}
  };
}
function et(e, t) {
  return e.input === "switch" ? t === !0 : !G(t);
}
function pe(e, t, l, n) {
  const s = e?.[t];
  if (s === void 0) throw new Error(`No ${l} ${t}: give it to the table in ${l === "function" ? "functions" : "predicates"}`);
  return s(...n);
}
const Oe = (e) => e instanceof Date ? e.getTime() : e;
function Fl(e, t, l) {
  if (e == null || l === null || l === void 0) return !1;
  const n = Oe(e), s = Oe(l);
  switch (t) {
    case "=":
      return n === s;
    case "!=":
      return n !== s;
    case "<":
      return n < s;
    case "<=":
      return n <= s;
    case ">":
      return n > s;
    case ">=":
      return n >= s;
  }
}
function Nl(e, t, l, n) {
  if (e.search !== void 0) {
    const i = String(l).toLocaleLowerCase();
    return e.search.some((m) => t[m] !== null && t[m] !== void 0 && String(t[m]).toLocaleLowerCase().includes(i));
  }
  const s = e.input === "value" ? [l] : [];
  if (e.predicate !== void 0) {
    const i = e.scope === "field" ? [t[e.field], t, ...s] : [t, ...s];
    return pe(n.predicates, e.predicate, "predicate", i) === !0;
  }
  const a = t[e.field], o = e.function !== void 0 ? pe(n.functions, e.function, "function", [a, t]) : a, u = e.input === "value" ? l : e.otherField !== void 0 ? t[e.otherField] : e.value;
  return Fl(o, e.op, u);
}
function Al(e, t, l) {
  if (t.input !== "value" || t.search !== void 0 || !Et(l)) return l;
  const n = Me(e, t);
  if (J(n) !== "datetime") return l;
  const s = be(n, `${l}T00:00:00`);
  return s.ok ? s.value : l;
}
function El(e, t, l, n = {}) {
  const s = _e(e).filter((o) => et(o, l[o.name]));
  if (s.length === 0) return t;
  const a = s.map((o) => Al(e, o, l[o.name]));
  return t.filter((o) => s.every((u, i) => Nl(u, o, a[i], n)));
}
function pt(e, t, l, n = "last") {
  const s = e == null, a = t == null;
  if (s || a) return s === a ? 0 : s === (n === "first") ? -1 : 1;
  const o = Oe(e), u = Oe(t);
  return (typeof o == "string" && typeof u == "string" ? o.localeCompare(u) : o < u ? -1 : o > u ? 1 : 0) * l;
}
function Fe(e, t) {
  const l = Lt(e);
  return l.find((n) => n.key === t) ?? l.find((n) => n.field === t);
}
function Cl(e, t, l, n = {}) {
  const s = l.map((a) => {
    const o = Fe(e, a.key);
    if (o === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${a.key}`);
    const u = a.order === "desc" ? -1 : 1;
    if (o.sortKeys !== void 0) {
      const d = o.sortKeys.map((c) => ({
        value: (v) => c.field === void 0 ? pe(n.functions, c.function, "function", [v]) : c.function !== void 0 ? pe(n.functions, c.function, "function", [v[c.field], v]) : v[c.field],
        sign: c.direction === "desc" ? -1 : 1,
        nulls: c.nulls
      }));
      return (c, v) => {
        for (const g of d) {
          const f = pt(g.value(c), g.value(v), g.sign * u, g.nulls);
          if (f !== 0) return f;
        }
        return 0;
      };
    }
    const { field: i, definition: m } = o, p = (d) => m.function !== void 0 ? pe(n.functions, m.function, "function", [d[i], d]) : d[i];
    return (d, c) => pt(p(d), p(c), u, m.nulls);
  });
  return s.length === 0 ? t : [...t].sort((a, o) => {
    for (const u of s) {
      const i = u(a, o);
      if (i !== 0) return i;
    }
    return 0;
  });
}
function Ll(e, t) {
  return t.map((l) => {
    const n = Fe(e, l.key);
    if (n === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${l.key}`);
    return l.order === "desc" ? `-${n.key}` : n.key;
  });
}
function Il(e, t) {
  const l = {};
  t.itemsPerPage > 0 && (l.limit = t.itemsPerPage, l.offset = (t.page - 1) * t.itemsPerPage);
  const n = Ll(e, t.sort);
  n.length > 0 && (l.sort = n.join(","));
  for (const s of _e(e))
    et(s, t.filters[s.name]) && (l[s.name] = t.filters[s.name]);
  return l;
}
const Ne = (e) => e.form ?? {}, Ut = (e) => e.form ?? {};
function Ul(e) {
  const { label: t, hint: l } = Ne(e);
  return t === void 0 && l === void 0 ? e : Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    ...t !== void 0 ? { label: t } : {},
    ...l !== void 0 ? { description: l } : {}
  });
}
function jt(e) {
  const t = new Map(e.map((a) => [a.value, { ...a }])), l = (a) => a.parent === void 0 || a.parent === null ? void 0 : t.get(a.parent), n = (a, o) => {
    const u = /* @__PURE__ */ new Set();
    for (let i = a; i !== void 0 && !u.has(i.value); i = l(i)) {
      if (i.value === o) return !0;
      u.add(i.value);
    }
    return !1;
  }, s = [];
  for (const a of t.values()) {
    const o = l(a);
    o === void 0 || n(o, a.value) ? s.push(a) : (o.children ??= []).push(a);
  }
  return s;
}
function gt(e, t, l = 40) {
  const n = [], s = [];
  let a = 0;
  const o = (u) => {
    a++;
    let i = !1;
    for (const m of u.children ?? []) i = o(m) || i;
    return u.children && (n.push(u.value), i && s.push(u.value)), i || t.has(u.value);
  };
  return e.forEach(o), a <= l ? n : s;
}
function jl(e, t, l = "") {
  const n = l.trim().toLocaleLowerCase(), s = [], a = /* @__PURE__ */ new Map(), o = (i) => {
    let m = i.title.toLocaleLowerCase().includes(n);
    for (const p of i.children ?? []) m = o(p) || m;
    return a.set(i.value, m), m;
  };
  n && e.forEach(o);
  const u = (i, m, p) => {
    const d = n !== "" && i.title.toLocaleLowerCase().includes(n);
    if (n && !p && !a.get(i.value)) return;
    const c = i.children !== void 0, v = n !== "" && !p && (i.children ?? []).some((f) => a.get(f.value)), g = c && (v || t.has(i.value));
    if (s.push({ node: i, depth: m, branch: c, open: g }), g) for (const f of i.children) u(f, m + 1, p || d && t.has(i.value));
  };
  for (const i of e) u(i, 0, !1);
  return s;
}
function Dl(e, t) {
  const l = /* @__PURE__ */ new Set(), n = (s, a) => {
    for (const o of s) {
      const u = a || o.value === t;
      u && l.add(o.value), n(o.children ?? [], u);
    }
  };
  return n(e, !1), l;
}
const Rl = {
  search: "Search",
  noItems: "No items",
  selectedNotListed: "Selected, not listed",
  clear: "Clear",
  expand: "Expand",
  collapse: "Collapse"
}, bt = /* @__PURE__ */ Symbol("vuetify-bridge models"), Pl = () => {
};
function Dt(e) {
  const t = W(bt, void 0), l = y(() => {
    const n = e();
    return n !== void 0 ? yt(n) : t === void 0 ? Pl : Z(t) ? t.value : yt(t);
  });
  return qe(bt, l), l;
}
const Bl = /* @__PURE__ */ Symbol("vuetify-bridge references");
function tt() {
  return W(Bl, void 0);
}
const ht = (e, t) => e === t || JSON.stringify(e) === JSON.stringify(t);
function Ve(e, t, l) {
  const n = R(Be(e(), t.value));
  return K(n, (s) => {
    const a = be(e(), s);
    a.ok && !ht(a.value, t.value) && (t.value = a.value);
  }), K([t, e], ([s]) => {
    const a = be(e(), n.value);
    (!a.ok || !ht(a.value, s)) && (n.value = Be(e(), s));
  }, { deep: !0 }), {
    input: n,
    kind: y(() => J(e())),
    label: y(() => D(e())),
    hint: y(() => e().description),
    required: y(() => ke(e())),
    rules: y(() => kl(e(), l()))
  };
}
const Kl = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), { input: n, label: s, hint: a, rules: o } = Ve(() => t.field, l, () => t.messages);
    return (u, i) => (b(), S(r(Ge), {
      modelValue: r(n),
      "onUpdate:modelValue": i[0] || (i[0] = (m) => Z(n) ? n.value = m : null),
      label: r(s),
      hint: r(a),
      "persistent-hint": r(a) !== void 0,
      rules: r(o),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "persistent-hint", "rules", "readonly"]));
  }
}), ql = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), { input: n, label: s, hint: a, rules: o } = Ve(() => t.field, l, () => t.messages);
    return (u, i) => (b(), S(ue(e.control), {
      modelValue: r(n),
      "onUpdate:modelValue": i[0] || (i[0] = (m) => Z(n) ? n.value = m : null),
      label: r(s),
      hint: r(a),
      rules: r(o),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"]));
  }
}), Ke = /* @__PURE__ */ Symbol("FormComponents"), Rt = (e) => (t) => typeof t != "string" ? t : e()[t] ?? ue(t);
function zl(e) {
  const t = W(Ke, {}), l = y(() => ({ ...r(t), ...e() }));
  return qe(Ke, l), Rt(() => l.value);
}
function Yl() {
  const e = W(Ke, {});
  return Rt(() => r(e));
}
const lt = /* @__PURE__ */ Symbol("FormFields");
function Jl(e) {
  qe(lt, e);
}
function Gl() {
  return W(lt, void 0);
}
function Zl() {
  const e = W(lt, void 0);
  if (e === void 0) throw new Error("ModelFormField must be inside a ModelForm or ModelFields");
  return e;
}
function $t(e, t) {
  if (typeof e == "string") return !1;
  const l = e.props;
  return Array.isArray(l) ? l.includes(t) : typeof l == "object" && l !== null && t in l;
}
const Hl = I({
  name: "ModelFormField",
  inheritAttrs: !1,
  props: {
    /** Name of the field. */
    name: { type: String, required: !0 },
    /** The field itself, instead of looking it up by name. */
    field: { type: Object, default: void 0 }
  },
  setup(e, { attrs: t }) {
    const l = Zl(), n = Yl(), s = y(() => {
      if (e.field !== void 0) return e.field;
      const a = l.model(), o = a.fields.find((u) => u.name === e.name);
      if (o === void 0) throw new Error(`Model ${a.metadata.name} has no field ${e.name}`);
      return o;
    });
    return () => {
      const a = Ne(s.value), o = Ul(s.value), u = l.mode();
      if (a.hidden === !0 || !Nt(o, u)) return null;
      const i = l.record.value[o.name], m = (g) => l.update(o.name, g), p = !vl(o, u), d = l.messages(), c = l.slots[`field.${o.name}`], v = () => {
        if (c !== void 0) return c({ field: o, value: i, update: m, readonly: p });
        const g = { ...a.props, ...t, modelValue: i, "onUpdate:modelValue": m, field: o, readonly: p, messages: d };
        if (a.control === void 0) return Se(qt, { ...g, mode: u });
        const f = n(a.control);
        return $t(f, "field") ? Se(f, $t(f, "mode") ? { ...g, mode: u } : g) : Se(ql, { ...g, control: f });
      };
      return a.row === void 0 ? v() : Se(
        n(a.row),
        { field: o, value: i, update: m, readonly: p, mode: u, record: l.record.value },
        { default: v }
      );
    };
  }
}), nt = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), n = ze(), s = y(() => At(t.model, t.fields ?? Ut(t.model).order, t.exclude).filter((p) => Nt(p, t.mode) && Ne(p).hidden !== !0)), a = y(() => xl(t.model, l.value, t.messages)), o = [() => a.value.length === 0 || a.value[0]], u = /* @__PURE__ */ new Set(["longText", "json", "tags", "multiEnum", "object", "objectList", "range"]), i = (p) => Ne(p).cols ?? (u.has(J(p)) ? 12 : 6);
    function m(p, d) {
      l.value = { ...l.value, [p]: d };
    }
    return Jl({
      model: () => t.model,
      record: l,
      update: m,
      mode: () => t.mode,
      messages: () => t.messages,
      slots: n
    }), (p, d) => (b(), w(B, null, [
      ie(p.$slots, "default", {
        fields: s.value,
        record: l.value,
        update: m,
        mode: e.mode
      }, () => [
        V(r(Vt), null, {
          default: $(() => [
            (b(!0), w(B, null, Y(s.value, (c) => (b(), S(r(xt), {
              key: c.name,
              cols: "12",
              md: i(c)
            }, {
              default: $(() => [
                V(r(Hl), {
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
      (b(!0), w(B, null, Y(a.value, (c) => (b(), S(r(Ze), {
        key: c,
        type: "error",
        variant: "tonal",
        density: "compact",
        class: "mb-2"
      }, {
        default: $(() => [
          U(A(c), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      V(r(Ae), {
        "model-value": l.value,
        rules: o,
        class: "d-none",
        "hide-details": ""
      }, null, 8, ["model-value"])
    ], 64));
  }
}), Wl = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), n = y(() => D(t.field)), s = y(() => ke(t.field)), a = y(() => re(t.field, t.messages)), o = R(!1), u = y(() => t.readonly ? "view" : o.value ? "create" : t.mode ?? "edit");
    function i() {
      o.value = !0, l.value = We(t.model);
    }
    function m() {
      o.value = !1, l.value = null;
    }
    return (p, d) => (b(), S(r(Ae), {
      "model-value": l.value,
      rules: a.value,
      class: "model-object-field"
    }, {
      default: $(() => [
        V(r(ge), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: $(() => [
            V(r(De), null, {
              append: $(() => [
                l.value == null && !e.readonly ? (b(), S(r(q), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: i
                }, {
                  default: $(() => [...d[1] || (d[1] = [
                    U("Add", -1)
                  ])]),
                  _: 1
                })) : l.value != null && !e.readonly && !s.value ? (b(), S(r(q), {
                  key: 1,
                  variant: "text",
                  size: "small",
                  "prepend-icon": "$delete",
                  onClick: m
                }, {
                  default: $(() => [...d[2] || (d[2] = [
                    U("Remove", -1)
                  ])]),
                  _: 1
                })) : j("", !0)
              ]),
              default: $(() => [
                V(r(Re), { class: "text-body-1" }, {
                  default: $(() => [
                    U(A(n.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (b(), S(r(St), { key: 0 }, {
                  default: $(() => [
                    U(A(e.field.description), 1)
                  ]),
                  _: 1
                })) : j("", !0)
              ]),
              _: 1
            }),
            l.value != null ? (b(), S(r(Pe), { key: 0 }, {
              default: $(() => [
                V(nt, {
                  modelValue: l.value,
                  "onUpdate:modelValue": d[0] || (d[0] = (c) => l.value = c),
                  model: e.model,
                  mode: u.value,
                  messages: e.messages
                }, null, 8, ["modelValue", "model", "mode", "messages"])
              ]),
              _: 1
            })) : j("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "rules"]));
  }
}), Xl = {
  key: 0,
  class: "text-medium-emphasis"
}, Ql = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), n = y(() => l.value ?? []), s = y(() => D(t.field)), a = y(() => D({ name: t.model.metadata.name })), o = y(() => re(t.field, t.messages));
    let u = 0;
    const i = R([]), m = R(/* @__PURE__ */ new Set());
    K(() => n.value.length, (f) => {
      i.value.length !== f && (i.value = Array.from({ length: f }, () => u++));
    }, { immediate: !0 });
    const p = (f) => t.readonly ? "view" : m.value.has(i.value[f]) ? "create" : t.mode ?? "edit";
    function d(f, k) {
      l.value = n.value.map((h, x) => x === f ? k : h);
    }
    function c() {
      const f = u++;
      i.value = [...i.value, f], m.value = new Set(m.value).add(f), l.value = [...n.value, We(t.model)];
    }
    function v(f) {
      i.value = i.value.filter((k, h) => h !== f), l.value = n.value.filter((k, h) => h !== f);
    }
    function g(f, k) {
      const h = (x) => {
        const N = [...x];
        return [N[f], N[f + k]] = [N[f + k], N[f]], N;
      };
      i.value = h(i.value), l.value = h(n.value);
    }
    return (f, k) => (b(), S(r(Ae), {
      "model-value": n.value,
      rules: o.value,
      class: "model-object-list-field"
    }, {
      default: $(() => [
        V(r(ge), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: $(() => [
            V(r(De), null, {
              append: $(() => [
                e.readonly ? j("", !0) : (b(), S(r(q), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: c
                }, {
                  default: $(() => [
                    U(" Add " + A(a.value.toLowerCase()), 1)
                  ]),
                  _: 1
                }))
              ]),
              default: $(() => [
                V(r(Re), { class: "text-body-1" }, {
                  default: $(() => [
                    U(A(s.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (b(), S(r(St), { key: 0 }, {
                  default: $(() => [
                    U(A(e.field.description), 1)
                  ]),
                  _: 1
                })) : j("", !0)
              ]),
              _: 1
            }),
            V(r(Pe), null, {
              default: $(() => [
                n.value.length === 0 ? (b(), w("p", Xl, "No " + A(a.value.toLowerCase()) + " items.", 1)) : j("", !0),
                (b(!0), w(B, null, Y(n.value, (h, x) => (b(), S(r(ge), {
                  key: i.value[x],
                  variant: "tonal",
                  class: "mb-3",
                  "aria-label": `${a.value} ${x + 1}`
                }, {
                  default: $(() => [
                    V(r(De), null, Ye({
                      default: $(() => [
                        V(r(Re), { class: "text-body-2" }, {
                          default: $(() => [
                            U(A(a.value) + " " + A(x + 1), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, [
                      e.readonly ? void 0 : {
                        name: "append",
                        fn: $(() => [
                          V(r(q), {
                            icon: "$expand",
                            variant: "text",
                            size: "small",
                            disabled: x === n.value.length - 1,
                            "aria-label": `Move ${a.value} ${x + 1} down`,
                            onClick: (N) => g(x, 1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          V(r(q), {
                            icon: "$collapse",
                            variant: "text",
                            size: "small",
                            disabled: x === 0,
                            "aria-label": `Move ${a.value} ${x + 1} up`,
                            onClick: (N) => g(x, -1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          V(r(q), {
                            icon: "$delete",
                            variant: "text",
                            size: "small",
                            "aria-label": `Remove ${a.value} ${x + 1}`,
                            onClick: (N) => v(x)
                          }, null, 8, ["aria-label", "onClick"])
                        ]),
                        key: "0"
                      }
                    ]), 1024),
                    V(r(Pe), null, {
                      default: $(() => [
                        V(nt, {
                          "model-value": h,
                          model: e.model,
                          mode: p(x),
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
}), se = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), { input: n, kind: s, label: a, hint: o, rules: u } = Ve(() => t.field, l, () => t.messages), i = {
      integer: "number",
      number: "number",
      date: "date",
      time: "time",
      datetime: "datetime-local"
    }, m = y(() => i[s.value] ?? "text"), p = y(() => {
      switch (s.value) {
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
    }), d = y(() => t.field.type === "STRING" && typeof t.field.parameters?.length == "number" ? t.field.parameters.length : void 0);
    return (c, v) => (b(), S(r(oe), {
      modelValue: r(n),
      "onUpdate:modelValue": v[0] || (v[0] = (g) => Z(n) ? n.value = g : null),
      type: m.value,
      step: p.value,
      counter: d.value,
      label: r(a),
      hint: r(o),
      rules: r(u),
      readonly: e.readonly
    }, null, 8, ["modelValue", "type", "step", "counter", "label", "hint", "rules", "readonly"]));
  }
}), _l = /* @__PURE__ */ I({
  __name: "ModelRangeField",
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
    const t = e, l = E(e, "modelValue"), n = ["min", "max"], s = y(() => n.map((u) => ({ bound: u, field: we(t.field, u) }))), a = y(() => re(t.field, t.messages));
    function o(u, i) {
      const m = { min: l.value?.min ?? null, max: l.value?.max ?? null, [u]: i };
      l.value = G(m.min) && G(m.max) ? null : m;
    }
    return (u, i) => (b(), S(r(Ae), {
      "model-value": l.value,
      rules: a.value,
      hint: e.field.description,
      class: "model-range-field"
    }, {
      default: $(() => [
        V(r(Vt), { dense: "" }, {
          default: $(() => [
            (b(!0), w(B, null, Y(s.value, ({ bound: m, field: p }) => (b(), S(r(xt), {
              key: m,
              cols: "6"
            }, {
              default: $(() => [
                V(se, {
                  "model-value": l.value?.[m] ?? null,
                  field: p,
                  readonly: e.readonly,
                  messages: e.messages,
                  "hide-details": "auto",
                  "onUpdate:modelValue": (d) => o(m, d)
                }, null, 8, ["model-value", "field", "readonly", "messages", "onUpdate:modelValue"])
              ]),
              _: 2
            }, 1024))), 128))
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "rules", "hint"]));
  }
}), en = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), n = tt(), s = y(() => Ee(t.field)), a = R([]), o = R(!1), u = y(() => re(t.field, t.messages)), i = y(() => ke(t.field)), m = (h) => h != null && h !== "", p = () => a.value.find((h) => h.value === l.value);
    function d(h) {
      const x = p();
      return x !== void 0 && !h.some((N) => N.value === x.value) ? [x, ...h] : h;
    }
    let c = 0;
    async function v(h) {
      if (n === void 0 || s.value === void 0) return;
      const x = ++c;
      o.value = !0;
      try {
        const N = await n.search(s.value, h);
        x === c && (a.value = d(N));
      } catch {
      } finally {
        x === c && (o.value = !1);
      }
    }
    async function g() {
      if (!m(l.value) || p() !== void 0 || n === void 0 || s.value === void 0) return;
      const h = l.value;
      let x;
      try {
        x = await n.get(s.value, h);
      } catch {
        x = void 0;
      }
      l.value === h && p() === void 0 && (a.value = [x ?? { value: h, title: `#${String(h)}` }, ...a.value]);
    }
    let f;
    function k(h) {
      h !== null && h === p()?.title || (clearTimeout(f), f = setTimeout(() => v(h ?? ""), t.debounce));
    }
    return zt(async () => {
      await g(), await v("");
    }), K(l, g), K(s, () => v("")), (h, x) => (b(), S(r(Ht), {
      modelValue: l.value,
      "onUpdate:modelValue": x[0] || (x[0] = (N) => l.value = N),
      items: a.value,
      label: r(D)(e.field),
      hint: e.field.description,
      rules: u.value,
      readonly: e.readonly,
      loading: o.value,
      clearable: !i.value && !e.readonly,
      "no-filter": "",
      "onUpdate:search": k
    }, null, 8, ["modelValue", "items", "label", "hint", "rules", "readonly", "loading", "clearable"]));
  }
}), tn = /* @__PURE__ */ Symbol("vuetify-bridge enum titles");
function ln() {
  const e = W(tn, void 0);
  return (t, l) => {
    const n = r(e);
    return n !== void 0 ? n(t, l) : t;
  };
}
const Ie = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), { input: n, kind: s, label: a, hint: o, required: u, rules: i } = Ve(() => t.field, l, () => t.messages), m = ln(), p = y(() => (He(t.field) ?? []).map((d) => ({ value: d, title: m(d, t.field) })));
    return (d, c) => r(s) === "tags" ? (b(), S(r(Wt), {
      key: 0,
      modelValue: r(n),
      "onUpdate:modelValue": c[0] || (c[0] = (v) => Z(n) ? n.value = v : null),
      label: r(a),
      hint: r(o),
      rules: r(i),
      readonly: e.readonly,
      multiple: "",
      chips: "",
      "closable-chips": "",
      "hide-no-data": ""
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"])) : (b(), S(r(Tt), {
      key: 1,
      modelValue: r(n),
      "onUpdate:modelValue": c[1] || (c[1] = (v) => Z(n) ? n.value = v : null),
      items: p.value,
      multiple: r(s) === "multiEnum",
      chips: r(s) === "multiEnum",
      clearable: !r(u) && !e.readonly,
      label: r(a),
      hint: r(o),
      rules: r(i),
      readonly: e.readonly
    }, null, 8, ["modelValue", "items", "multiple", "chips", "clearable", "label", "hint", "rules", "readonly"]));
  }
}), nn = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), { input: n, kind: s, label: a, hint: o, rules: u } = Ve(() => t.field, l, () => t.messages);
    return (i, m) => (b(), S(r(Xt), {
      modelValue: r(n),
      "onUpdate:modelValue": m[0] || (m[0] = (p) => Z(n) ? n.value = p : null),
      class: Je({ "model-json-field": r(s) !== "longText" }),
      label: r(a),
      hint: r(o),
      rules: r(u),
      readonly: e.readonly,
      "auto-grow": "",
      rows: "3"
    }, null, 8, ["modelValue", "class", "label", "hint", "rules", "readonly"]));
  }
}), de = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, s] of t)
    l[n] = s;
  return l;
}, Ue = /* @__PURE__ */ de(nn, [["__scopeId", "data-v-9ba3dee9"]]), an = ["aria-multiselectable"], sn = ["aria-level", "aria-expanded", "aria-selected"], on = ["aria-label", "onClick"], rn = {
  key: 1,
  class: "tree-select-toggle"
}, un = ["disabled", "onClick"], dn = { class: "tree-select-title" }, cn = {
  key: 3,
  class: "tree-select-label"
}, mn = ["checked", "disabled", "onChange"], fn = { class: "tree-select-title" }, vn = {
  key: 4,
  class: "tree-select-count text-medium-emphasis text-caption"
}, yn = {
  key: 1,
  class: "pa-4 text-medium-emphasis"
}, pn = /* @__PURE__ */ I({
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
    return (n, s) => e.state.tree.value.length > 0 ? (b(), w("div", {
      key: 0,
      class: "tree-select-items py-1",
      role: "tree",
      "aria-multiselectable": !e.single
    }, [
      (b(!0), w(B, null, Y(e.state.rows.value, (a) => (b(), w("div", {
        key: a.node.value,
        class: Je(["tree-select-row", { "tree-select-chosen": e.single && e.selected.has(a.node.value), "tree-select-disabled": a.node.disabled }]),
        role: "treeitem",
        "aria-level": a.depth + 1,
        "aria-expanded": a.branch ? a.open : void 0,
        "aria-selected": e.selected.has(a.node.value),
        style: Yt({ paddingInlineStart: `${a.depth * 20 + 4}px` })
      }, [
        a.branch ? (b(), w("button", {
          key: 0,
          type: "button",
          class: "tree-select-toggle",
          "aria-label": a.open ? e.texts.collapse : e.texts.expand,
          onClick: (o) => e.state.toggleOpen(a.node.value)
        }, [
          V(r(Qt), {
            icon: a.open ? "mdi-menu-down" : "mdi-menu-right",
            size: "20"
          }, null, 8, ["icon"])
        ], 8, on)) : (b(), w("span", rn)),
        e.single ? (b(), w("button", {
          key: 2,
          type: "button",
          class: "tree-select-label",
          disabled: a.node.disabled,
          onClick: (o) => l("toggle", a.node.value, !0)
        }, [
          ee("span", dn, A(a.node.title), 1)
        ], 8, un)) : (b(), w("label", cn, [
          ee("input", {
            type: "checkbox",
            checked: e.selected.has(a.node.value),
            disabled: a.node.disabled,
            onChange: (o) => l("toggle", a.node.value, o.target.checked)
          }, null, 40, mn),
          ee("span", fn, A(a.node.title), 1)
        ])),
        a.node.count !== void 0 ? (b(), w("span", vn, A(a.node.count), 1)) : j("", !0)
      ], 14, sn))), 128))
    ], 8, an)) : e.empty ? (b(), w("div", yn, A(e.texts.noItems), 1)) : j("", !0);
  }
}), Pt = /* @__PURE__ */ de(pn, [["__scopeId", "data-v-093b731e"]]);
function Bt(e, t) {
  const l = R(""), n = kt(/* @__PURE__ */ new Set()), s = y(() => jt(e()));
  return K(s, (a, o) => {
    a.length > 0 && !o?.length && (n.value = new Set(gt(a, t())));
  }, { immediate: !0 }), {
    tree: s,
    rows: y(() => jl(s.value, n.value, l.value ?? "")),
    search: l,
    toggleOpen(a) {
      const o = new Set(n.value);
      o.delete(a) || o.add(a), n.value = o;
    },
    reveal() {
      n.value = /* @__PURE__ */ new Set([...n.value, ...gt(s.value, t(), 0)]);
    }
  };
}
const gn = /* @__PURE__ */ Symbol("vuetify-bridge tree texts");
function Kt(e = () => {
}) {
  const t = W(gn, void 0);
  return y(() => ({ ...Rl, ...r(t), ...e() }));
}
const bn = { class: "pa-2 pb-0" }, hn = { class: "overflow-y-auto flex-grow-1" }, $n = /* @__PURE__ */ I({
  inheritAttrs: !1,
  __name: "ModelTreeField",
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
    const t = e, l = E(e, "modelValue"), n = tt(), s = Gl(), a = Kt(), o = y(() => Ee(t.field)), u = y(() => o.value !== void 0 ? n?.tree?.(o.value) : void 0), i = y(() => re(t.field, t.messages)), m = y(() => ke(t.field)), p = kt([]), d = R(!1), c = R(null), v = R(!1), g = R(), f = R(), k = (M) => M != null && M !== "", h = y(() => {
      if (s === void 0 || o.value === void 0 || s.model().metadata.name !== o.value.ref || u.value?.parentField !== t.field.name) return;
      const M = s.record.value[o.value.field];
      return k(M) ? M : void 0;
    }), x = y(() => {
      if (h.value === void 0) return p.value;
      const M = Dl(jt(p.value), h.value);
      return p.value.map((F) => M.has(F.value) ? { ...F, disabled: !0 } : F);
    }), N = y(() => new Set(k(l.value) ? [l.value] : [])), ce = Bt(() => x.value, () => N.value), te = ce.search, le = R(), me = y(() => k(l.value) ? (p.value.find((F) => F.value === l.value) ?? (le.value?.value === l.value ? le.value : void 0))?.title ?? "" : "");
    K([l, o], async () => {
      const M = l.value;
      if (!k(M) || me.value !== "" || n === void 0 || o.value === void 0) return;
      const F = await n.get(o.value, M).catch(() => {
      });
      l.value === M && (le.value = { value: M, title: F?.title ?? `#${M}` });
    }, { immediate: !0 });
    let ne = 0;
    async function xe() {
      if (u.value === void 0) return;
      const M = ++ne;
      d.value = !0, c.value = null;
      try {
        const F = await u.value.load();
        if (M !== ne) return;
        p.value = F, await Jt(), ce.reveal();
      } catch (F) {
        M === ne && (c.value = F instanceof Error ? F.message : String(F));
      } finally {
        M === ne && (d.value = !1);
      }
    }
    K(() => o.value?.ref, () => {
      p.value = [];
    });
    function fe() {
      t.readonly || v.value || (te.value = "", v.value = !0, xe());
    }
    function Ce(M) {
      l.value = M, v.value = !1, g.value?.focus();
    }
    function Le(M) {
      ["Enter", " ", "ArrowDown"].includes(M.key) && (M.preventDefault(), fe());
    }
    return (M, F) => (b(), w(B, null, [
      V(r(oe), H(M.$attrs, {
        ref_key: "input",
        ref: g,
        "model-value": me.value,
        "validation-value": l.value ?? null,
        label: r(D)(e.field),
        hint: e.field.description,
        rules: i.value,
        readonly: "",
        clearable: !m.value && !e.readonly,
        "append-inner-icon": e.readonly ? void 0 : "$dropdown",
        role: "combobox",
        "aria-haspopup": "tree",
        "aria-expanded": v.value,
        class: ["model-tree-field", { "model-tree-field-editable": !e.readonly }],
        "onClick:control": fe,
        "onClick:appendInner": fe,
        "onClick:clear": F[0] || (F[0] = (ae) => l.value = null),
        onKeydown: Le
      }), null, 16, ["model-value", "validation-value", "label", "hint", "rules", "clearable", "append-inner-icon", "aria-expanded", "class"]),
      V(r(Mt), {
        modelValue: v.value,
        "onUpdate:modelValue": F[2] || (F[2] = (ae) => v.value = ae),
        target: g.value,
        "open-on-click": !1,
        "close-on-content-click": !1,
        location: "bottom start",
        onAfterEnter: F[3] || (F[3] = (ae) => f.value?.focus())
      }, {
        default: $(() => [
          V(r(ge), {
            "min-width": "300",
            "max-width": "560",
            "max-height": "420",
            class: "d-flex flex-column"
          }, {
            default: $(() => [
              ee("div", bn, [
                V(r(oe), {
                  ref_key: "searchInput",
                  ref: f,
                  modelValue: r(te),
                  "onUpdate:modelValue": F[1] || (F[1] = (ae) => Z(te) ? te.value = ae : null),
                  placeholder: r(a).search,
                  "aria-label": r(a).search,
                  "prepend-inner-icon": "mdi-magnify",
                  density: "compact",
                  variant: "outlined",
                  "hide-details": "",
                  clearable: ""
                }, null, 8, ["modelValue", "placeholder", "aria-label"])
              ]),
              V(r(wt), {
                active: d.value,
                indeterminate: "",
                height: "2"
              }, null, 8, ["active"]),
              ee("div", hn, [
                c.value ? (b(), S(r(Ze), {
                  key: 0,
                  type: "error",
                  variant: "tonal",
                  density: "compact",
                  class: "ma-2"
                }, {
                  default: $(() => [
                    U(A(c.value), 1)
                  ]),
                  _: 1
                })) : j("", !0),
                V(Pt, {
                  single: "",
                  state: r(ce),
                  selected: N.value,
                  texts: r(a),
                  empty: !d.value && !c.value,
                  onToggle: Ce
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
}), kn = /* @__PURE__ */ de($n, [["__scopeId", "data-v-eb7f7c7c"]]), qt = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), n = {
      integer: se,
      number: se,
      text: se,
      date: se,
      time: se,
      datetime: se,
      longText: Ue,
      json: Ue,
      boolean: Kl,
      enum: Ie,
      multiEnum: Ie,
      tags: Ie,
      object: Wl,
      objectList: Ql,
      range: _l
    }, s = Dt(() => t.models), a = tt(), o = y(() => J(t.field)), u = y(() => {
      const m = fl(t.field);
      return m !== void 0 ? s.value(m) : void 0;
    }), i = y(() => {
      const m = Ee(t.field);
      if (a !== void 0 && m !== void 0)
        return a.tree?.(m) !== void 0 ? kn : en;
      if (o.value !== "unsupported")
        return (o.value === "object" || o.value === "objectList") && u.value === void 0 ? Ue : n[o.value];
    });
    return (m, p) => i.value === void 0 ? (b(), S(r(oe), {
      key: 0,
      "model-value": r(he)(e.field, l.value),
      label: r(D)(e.field),
      hint: e.field.description,
      readonly: ""
    }, null, 8, ["model-value", "label", "hint"])) : u.value !== void 0 ? (b(), S(ue(i.value), {
      key: 1,
      modelValue: l.value,
      "onUpdate:modelValue": p[0] || (p[0] = (d) => l.value = d),
      field: e.field,
      model: u.value,
      mode: e.mode,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "model", "mode", "readonly", "messages"])) : (b(), S(ue(i.value), {
      key: 2,
      modelValue: l.value,
      "onUpdate:modelValue": p[1] || (p[1] = (d) => l.value = d),
      field: e.field,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "readonly", "messages"]));
  }
}), Vn = {
  key: 1,
  class: "d-flex ga-2"
}, Pn = /* @__PURE__ */ I({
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
  setup(e, { expose: t, emit: l }) {
    const n = e, s = E(e, "modelValue"), a = l;
    Dt(() => n.models);
    const o = zl(() => n.components), u = ze(), i = y(() => Object.keys(u).filter((f) => f.startsWith("field."))), m = y(() => Ut(n.model)), p = y(() => ({
      submit: v,
      cancel: g,
      validate: c,
      mode: n.mode,
      record: s.value,
      submitText: n.submitText ?? m.value.submitText ?? "Save",
      cancelText: n.cancelText ?? m.value.cancelText ?? "Cancel"
    })), d = R();
    async function c() {
      return (await d.value?.validate())?.valid ?? !1;
    }
    async function v() {
      await c() && a("submit", s.value);
    }
    function g() {
      a("cancel");
    }
    return K(() => n.mode, (f) => {
      f === "create" && (s.value = { ...We(n.model), ...s.value });
    }, { immediate: !0 }), t({
      validate: c,
      resetValidation: () => d.value?.resetValidation()
    }), (f, k) => (b(), S(r(_t), {
      ref_key: "form",
      ref: d,
      onSubmit: Gt(v, ["prevent"])
    }, {
      default: $(() => [
        V(nt, {
          modelValue: s.value,
          "onUpdate:modelValue": k[0] || (k[0] = (h) => s.value = h),
          model: e.model,
          mode: e.mode,
          fields: e.fields,
          exclude: e.exclude,
          messages: e.messages
        }, Ye({ _: 2 }, [
          r(u).default ? {
            name: "default",
            fn: $((h) => [
              ie(f.$slots, "default", ve(je(h)))
            ]),
            key: "0"
          } : void 0,
          Y(i.value, (h) => ({
            name: h,
            fn: $((x) => [
              ie(f.$slots, h, ve(je(x)))
            ])
          }))
        ]), 1032, ["modelValue", "model", "mode", "fields", "exclude", "messages"]),
        e.mode !== "view" ? ie(f.$slots, "actions", ve(H({ key: 0 }, p.value)), () => [
          e.hideActions ? j("", !0) : (b(), w(B, { key: 0 }, [
            m.value.actions !== void 0 ? (b(), S(ue(r(o)(m.value.actions)), ve(H({ key: 0 }, p.value)), null, 16)) : (b(), w("div", Vn, [
              V(r(el)),
              V(r(q), {
                variant: "text",
                onClick: g
              }, {
                default: $(() => [
                  U(A(p.value.cancelText), 1)
                ]),
                _: 1
              }),
              V(r(q), {
                type: "submit",
                color: "primary"
              }, {
                default: $(() => [
                  U(A(p.value.submitText), 1)
                ]),
                _: 1
              })
            ]))
          ], 64))
        ]) : j("", !0)
      ]),
      _: 3
    }, 512));
  }
}), xn = ["aria-label"], Sn = /* @__PURE__ */ I({
  inheritAttrs: !1,
  __name: "ModelDateTimeFilter",
  props: /* @__PURE__ */ L({
    field: {},
    timeLabel: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = E(e, "modelValue"), n = R(""), s = R(""), a = y(() => {
      if (!n.value || n.value < "1000") return null;
      if (!s.value) return n.value;
      const o = be(t.field, `${n.value}T${s.value}`);
      return o.ok ? o.value : null;
    });
    return K(l, (o) => {
      if ((o ?? null) === a.value) return;
      const u = Et(o) ? o : String(Be(t.field, o));
      n.value = u.slice(0, 10), s.value = u.slice(11).replace(/^(\d\d:\d\d):00$/, "$1");
    }, { immediate: !0 }), K(a, (o) => {
      o !== (l.value ?? null) && (l.value = o);
    }), (o, u) => (b(), w("div", {
      class: Je(["model-date-time-filter", o.$attrs.class]),
      role: "group",
      "aria-label": r(D)(e.field)
    }, [
      V(r(oe), H({ ...o.$attrs, class: void 0 }, {
        modelValue: n.value,
        "onUpdate:modelValue": u[0] || (u[0] = (i) => n.value = i),
        type: "date",
        max: "9999-12-31",
        label: r(D)(e.field)
      }), null, 16, ["modelValue", "label"]),
      V(r(oe), H({ ...o.$attrs, class: void 0 }, {
        modelValue: s.value,
        "onUpdate:modelValue": u[1] || (u[1] = (i) => s.value = i),
        type: "time",
        label: e.timeLabel,
        disabled: !n.value,
        class: "model-date-time-filter-time"
      }), null, 16, ["modelValue", "label", "disabled"])
    ], 10, xn));
  }
}), Tn = /* @__PURE__ */ de(Sn, [["__scopeId", "data-v-828a115b"]]), Mn = /* @__PURE__ */ Symbol("vuetify-bridge list texts");
function wn(e) {
  const t = W(Mn, void 0);
  return y(() => Ml(r(t), e()));
}
const On = { class: "model-table-filters d-flex flex-wrap align-center ga-3" }, Fn = {
  key: 0,
  class: "d-flex align-center"
}, Nn = /* @__PURE__ */ I({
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
    const t = e, l = wn(() => t.texts), n = E(e, "filters"), s = E(e, "sort"), a = y(() => t.filterOptions.filter((g) => g.input === "value")), o = (g) => J(Me(t.model, g)) === "datetime", u = y(() => t.filterOptions.filter((g) => g.input === "switch")), i = y(() => t.filterOptions.some((g) => et(g, n.value[g.name])));
    function m(g, f) {
      const k = { ...n.value };
      f == null || f === "" || f === !1 ? delete k[g] : k[g] = f, n.value = k;
    }
    const p = y(() => t.sortOptions.find((g) => g.key === s.value[0]?.key)), d = y(() => t.sortOptions.map((g) => ({ title: Ol(t.model, g, l.value), value: g.key })));
    function c(g) {
      const f = t.sortOptions.find((k) => k.key === g);
      s.value = f !== void 0 ? [{ key: f.key, order: f.directions[0] }] : [];
    }
    function v() {
      const [g, ...f] = s.value;
      s.value = [{ key: g.key, order: g.order === "asc" ? "desc" : "asc" }, ...f];
    }
    return (g, f) => (b(), w("div", On, [
      (b(!0), w(B, null, Y(a.value, (k) => (b(), w(B, {
        key: k.name
      }, [
        o(k) ? (b(), S(Tn, {
          key: 0,
          field: r(Me)(e.model, k, r(l)),
          "time-label": r(l).time,
          "model-value": n.value[k.name] ?? null,
          class: "model-table-filter model-table-filter-wide",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": (h) => m(k.name, h)
        }, null, 8, ["field", "time-label", "model-value", "onUpdate:modelValue"])) : (b(), S(qt, {
          key: 1,
          field: r(Me)(e.model, k, r(l)),
          "model-value": n.value[k.name] ?? null,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": (h) => m(k.name, h)
        }, null, 8, ["field", "model-value", "onUpdate:modelValue"]))
      ], 64))), 128)),
      (b(!0), w(B, null, Y(u.value, (k) => (b(), S(r(Ge), {
        key: k.name,
        label: r(It)(e.model, k, r(l)),
        "model-value": n.value[k.name] === !0,
        class: "flex-grow-0",
        density: "compact",
        "hide-details": "",
        "onUpdate:modelValue": (h) => m(k.name, h === !0)
      }, null, 8, ["label", "model-value", "onUpdate:modelValue"]))), 128)),
      e.sortOptions.length > 0 ? (b(), w("div", Fn, [
        V(r(Tt), {
          "model-value": p.value?.key ?? null,
          items: d.value,
          label: r(l).sortBy,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": c
        }, null, 8, ["model-value", "items", "label"]),
        p.value !== void 0 && p.value.directions.length > 1 ? (b(), S(r(q), {
          key: 0,
          icon: s.value[0].order === "asc" ? "$sortAsc" : "$sortDesc",
          "aria-label": s.value[0].order === "asc" ? r(l).ascending : r(l).descending,
          variant: "text",
          size: "small",
          onClick: v
        }, null, 8, ["icon", "aria-label"])) : j("", !0)
      ])) : j("", !0),
      i.value ? (b(), S(r(q), {
        key: 1,
        variant: "text",
        size: "small",
        onClick: f[0] || (f[0] = (k) => n.value = {})
      }, {
        default: $(() => [
          U(A(r(l).clearFilters), 1)
        ]),
        _: 1
      })) : j("", !0)
    ]));
  }
}), An = /* @__PURE__ */ de(Nn, [["__scopeId", "data-v-e5750ae5"]]), En = { class: "model-table" }, Bn = /* @__PURE__ */ I({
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
    const l = e, n = E(e, "filters"), s = E(e, "sort"), a = E(e, "page"), o = E(e, "itemsPerPage"), u = t, i = ze(), m = /* @__PURE__ */ new Set(["integer", "number"]), p = /* @__PURE__ */ new Set(["json", "object", "objectList", "tags", "multiEnum", "range", "unsupported"]), d = y(() => At(l.model, l.fields, l.exclude)), c = y(() => wl(l.model)), v = y(() => l.itemsLength !== void 0), g = y(() => c.value ? Lt(l.model) : []), f = y(() => c.value ? _e(l.model) : []), k = y(() => new Set(g.value.map((T) => T.field).filter(Boolean))), h = y(() => new Set(d.value.map((T) => T.name))), x = (T) => g.value.find((O) => O.key === T) ?? g.value.find((O) => O.field === T), N = y(() => g.value.filter((T) => T.field === void 0 || !h.value.has(T.field) ? !0 : T.key !== x(T.field)?.key)), ce = y(() => d.value.map((T) => {
      const O = J(T);
      return {
        title: D(T),
        key: T.name,
        align: m.has(O) ? "end" : "start",
        sortable: c.value ? k.value.has(T.name) : !p.has(O)
      };
    }));
    function te(T, O) {
      return O === void 0 ? T.directions[0] : O === T.directions[0] ? T.directions[1] : void 0;
    }
    const le = y({
      get: () => s.value.map((T) => {
        const O = Fe(l.model, T.key)?.field;
        return O !== void 0 && h.value.has(O) ? { key: O, order: T.order } : T;
      }),
      set: (T) => {
        const O = le.value, C = (P) => s.value.find((z) => Fe(l.model, z.key)?.field === P), Q = T.flatMap((P) => {
          const z = x(P.key);
          if (z === void 0) return [P];
          const _ = C(P.key);
          if (_ !== void 0 && O.some((st) => st.key === P.key && st.order === P.order)) return [_];
          const at = te(z, _?.order);
          return at === void 0 ? [] : [{ key: P.key, order: at }];
        });
        if (!T.some((P) => !O.some((z) => z.key === P.key)))
          for (const P of O.filter((z) => !T.some((_) => _.key === z.key))) {
            const z = x(P.key), _ = z !== void 0 ? te(z, C(P.key)?.order) : void 0;
            _ !== void 0 && Q.push({ key: P.key, order: _ });
          }
        s.value = Q;
      }
    }), me = y(() => ({ functions: l.functions, predicates: l.predicates })), ne = y(() => El(l.model, l.items, n.value, me.value)), xe = y(() => Cl(l.model, ne.value, s.value, me.value)), fe = y(() => o.value <= 0 ? xe.value : xe.value.slice((a.value - 1) * o.value, a.value * o.value)), Ce = y(() => !c.value || v.value ? l.items : fe.value), Le = y(() => c.value && !v.value ? ne.value.length : l.itemsLength);
    K(n, () => {
      a.value = 1;
    }, { deep: !0 }), K([c, v, s, n, a, o], () => {
      c.value && v.value && u("update:query", Il(l.model, { sort: s.value, filters: n.value, page: a.value, itemsPerPage: o.value }));
    }, { immediate: !0, deep: !0 });
    const M = y(() => l.itemKey ?? yl(l.model) ?? "id"), F = y(() => new Set(d.value.map((T) => `item.${T.name}`))), ae = y(() => Object.keys(i).filter((T) => !F.value.has(T)));
    return (T, O) => (b(), w("div", En, [
      c.value && e.filterBar && (f.value.length > 0 || N.value.length > 0) ? (b(), S(An, {
        key: 0,
        filters: n.value,
        "onUpdate:filters": O[0] || (O[0] = (C) => n.value = C),
        sort: s.value,
        "onUpdate:sort": O[1] || (O[1] = (C) => s.value = C),
        model: e.model,
        "filter-options": f.value,
        "sort-options": N.value,
        texts: e.texts,
        class: "mb-2"
      }, null, 8, ["filters", "sort", "model", "filter-options", "sort-options", "texts"])) : j("", !0),
      (b(), S(ue(c.value || e.itemsLength !== void 0 ? r(tl) : r(ll)), H(T.$attrs, {
        page: a.value,
        "onUpdate:page": O[2] || (O[2] = (C) => a.value = C),
        "items-per-page": o.value,
        "onUpdate:itemsPerPage": O[3] || (O[3] = (C) => o.value = C),
        headers: ce.value,
        items: Ce.value,
        "item-value": M.value,
        "items-length": Le.value
      }, Zt(c.value ? { "update:sortBy": (C) => {
        le.value = C;
      } } : {}), {
        "sort-by": c.value ? le.value : void 0
      }), Ye({ _: 2 }, [
        Y(d.value, (C) => ({
          name: `item.${C.name}`,
          fn: $((Q) => [
            ie(T.$slots, `item.${C.name}`, H(Q, {
              field: C,
              formatted: r(he)(C, Q.value, e.locale)
            }), () => [
              U(A(r(he)(C, Q.value, e.locale)), 1)
            ])
          ])
        })),
        Y(ae.value, (C) => ({
          name: C,
          fn: $((Q) => [
            ie(T.$slots, C, ve(je(Q ?? {})))
          ])
        }))
      ]), 1040, ["page", "items-per-page", "headers", "items", "item-value", "items-length", "sort-by"]))
    ]));
  }
}), Cn = { class: "pa-2 pb-0" }, Ln = { class: "overflow-y-auto flex-grow-1" }, In = { class: "d-flex justify-end pa-1" }, Un = /* @__PURE__ */ I({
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
    const t = e, l = E(e, "modelValue"), n = E(e, "open"), s = Kt(() => t.texts), a = y(() => new Set(l.value)), o = Bt(() => t.items, () => a.value), u = o.search, i = y(() => new Map(t.items.map((v) => [v.value, v.title]))), m = y(() => l.value.filter((v) => !i.value.has(v))), p = (v) => i.value.get(v) ?? t.titles?.get(v), d = y(() => {
      const v = l.value;
      return v.length === 0 ? t.label : (v.length === 1 ? p(v[0]) : void 0) ?? `${t.label}: ${v.length}`;
    });
    function c(v, g) {
      const f = l.value.filter((k) => k !== v);
      g && f.push(v), l.value = f;
    }
    return (v, g) => (b(), S(r(Mt), {
      modelValue: n.value,
      "onUpdate:modelValue": g[2] || (g[2] = (f) => n.value = f),
      "close-on-content-click": !1
    }, {
      activator: $(({ props: f }) => [
        V(r(q), H({
          "append-icon": "mdi-menu-down",
          variant: "outlined",
          density: "compact",
          height: "40"
        }, H(f, v.$attrs), { class: "tree-select" }), {
          default: $(() => [
            U(A(d.value), 1)
          ]),
          _: 1
        }, 16)
      ]),
      default: $(() => [
        V(r(ge), {
          width: "400",
          "max-height": "520",
          class: "d-flex flex-column"
        }, {
          default: $(() => [
            ee("div", Cn, [
              V(r(oe), {
                modelValue: r(u),
                "onUpdate:modelValue": g[0] || (g[0] = (f) => Z(u) ? u.value = f : null),
                placeholder: r(s).search,
                "prepend-inner-icon": "mdi-magnify",
                density: "compact",
                variant: "outlined",
                "hide-details": "",
                clearable: ""
              }, null, 8, ["modelValue", "placeholder"])
            ]),
            V(r(wt), {
              active: e.loading,
              indeterminate: "",
              height: "2"
            }, null, 8, ["active"]),
            ee("div", Ln, [
              e.error ? (b(), S(r(Ze), {
                key: 0,
                type: "error",
                variant: "tonal",
                density: "compact",
                class: "ma-2"
              }, {
                default: $(() => [
                  U(A(e.error), 1)
                ]),
                _: 1
              })) : j("", !0),
              m.value.length > 0 ? (b(), S(r(nl), {
                key: 1,
                density: "compact",
                class: "py-0"
              }, {
                default: $(() => [
                  V(r(al), null, {
                    default: $(() => [
                      U(A(r(s).selectedNotListed), 1)
                    ]),
                    _: 1
                  }),
                  (b(!0), w(B, null, Y(m.value, (f) => (b(), S(r(sl), {
                    key: f,
                    density: "compact"
                  }, {
                    default: $(() => [
                      V(r(Ge), {
                        "model-value": !0,
                        label: p(f) ?? `#${f}`,
                        density: "compact",
                        "hide-details": "",
                        "onUpdate:modelValue": (k) => c(f, !1)
                      }, null, 8, ["label", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024))), 128)),
                  V(r(ot))
                ]),
                _: 1
              })) : j("", !0),
              V(Pt, {
                state: r(o),
                selected: a.value,
                texts: r(s),
                empty: !e.loading && !e.error,
                onToggle: c
              }, null, 8, ["state", "selected", "texts", "empty"])
            ]),
            l.value.length > 0 ? (b(), w(B, { key: 0 }, [
              V(r(ot)),
              ee("div", In, [
                V(r(q), {
                  variant: "text",
                  size: "small",
                  onClick: g[1] || (g[1] = (f) => l.value = [])
                }, {
                  default: $(() => [
                    U(A(r(s).clear), 1)
                  ]),
                  _: 1
                })
              ])
            ], 64)) : j("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}), Kn = /* @__PURE__ */ de(Un, [["__scopeId", "data-v-129f9f79"]]);
export {
  tn as EnumTitlesKey,
  Ke as FormComponentsKey,
  Ot as INTEGER_RANGES,
  Mn as ListTextsKey,
  Kl as ModelBooleanField,
  qt as ModelField,
  nt as ModelFields,
  Pn as ModelForm,
  Hl as ModelFormField,
  ql as ModelInputControl,
  Wl as ModelObjectField,
  Ql as ModelObjectListField,
  _l as ModelRangeField,
  en as ModelReferenceField,
  Ie as ModelSelectField,
  Bn as ModelTable,
  An as ModelTableFilters,
  se as ModelTextField,
  Ue as ModelTextareaField,
  kn as ModelTreeField,
  bt as ModelsKey,
  Bl as ReferencesKey,
  Kn as TreeSelect,
  gn as TreeTextsKey,
  Dl as branchValues,
  jt as buildTree,
  Tl as defaultListTexts,
  dt as defaultMessages,
  Rl as defaultTreeTexts,
  We as emptyRecord,
  He as enumValues,
  X as fieldConstraints,
  J as fieldKind,
  D as fieldLabel,
  re as fieldRules,
  Me as filterField,
  It as filterLabel,
  El as filterRows,
  Ee as foreignKeyOf,
  Ul as formField,
  Ut as formOf,
  Ne as formOptions,
  he as formatValue,
  be as fromInput,
  wl as hasListOptions,
  Ft as humanize,
  gt as initiallyOpened,
  kl as inputRules,
  Et as isDateAlone,
  vl as isEditable,
  G as isEmpty,
  et as isFilterOn,
  ke as isRequired,
  Nt as isVisible,
  _e as listFilterOptions,
  Il as listQuery,
  Lt as listSortOptions,
  yl as primaryKeyField,
  we as rangeBound,
  xl as recordErrors,
  fl as referencedModel,
  Ml as resolveListTexts,
  Xe as resolveMessages,
  At as selectFields,
  Ol as sortLabel,
  Fe as sortOptionOf,
  Ll as sortParameter,
  Cl as sortRows,
  Be as toInput,
  yt as toResolver,
  ln as useEnumTitle,
  Ve as useFieldInput,
  Yl as useFormComponents,
  Zl as useFormFields,
  wn as useListTexts,
  Dt as useModels,
  tt as useReferences,
  Kt as useTreeTexts,
  jl as visibleRows
};

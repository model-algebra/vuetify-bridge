import { inject as te, computed as v, isRef as H, provide as Ye, ref as R, watch as q, defineComponent as j, mergeModels as L, useModel as E, createBlock as T, openBlock as h, unref as r, resolveDynamicComponent as me, h as Me, useSlots as Je, createElementBlock as F, Fragment as J, renderSlot as ce, createVNode as x, withCtx as V, renderList as _, createTextVNode as D, toDisplayString as A, createCommentVNode as U, createSlots as Ge, useAttrs as Gt, camelize as rt, mergeProps as X, createElementVNode as z, normalizeClass as Ce, withDirectives as it, vModelDynamic as ut, onMounted as Wt, normalizeStyle as Zt, shallowRef as Tt, nextTick as Ht, withModifiers as Xt, normalizeProps as ye, guardReactiveProps as Re, toHandlers as Qt } from "vue";
import { VCheckbox as We, VRow as _t, VCol as el, VAlert as Ze, VInput as be, VCard as he, VCardItem as Pe, VCardTitle as Be, VCardSubtitle as Mt, VBtn as Y, VCardText as Ke, VField as we, VAutocomplete as tl, VCombobox as ll, VSelect as wt, VTextField as re, VTextarea as nl, VIcon as al, VMenu as Ot, VProgressLinear as Ft, VForm as sl, VSpacer as ol, VDataTableServer as rl, VDataTable as il, VList as ul, VListSubheader as dl, VListItem as cl, VDivider as dt } from "vuetify/components";
import { useDefaults as ml } from "vuetify";
import { sortOptions as fl, filterOptions as vl } from "model-algebra-common";
const Nt = /* @__PURE__ */ new Map([
  ["integer", void 0],
  ["INT16", [-32768, 32767]],
  ["INT32", [-2147483648, 2147483647]],
  ["INT64", void 0]
]), yl = /* @__PURE__ */ new Set(["number", "FLOAT32", "FLOAT64", "DECIMAL"]), pl = /* @__PURE__ */ new Set(["string", "STRING", "UUID", "DURATION"]), gl = /* @__PURE__ */ new Set(["DATETIME", "TIMESTAMP", "TIMESTAMP_TZ"]), bl = /* @__PURE__ */ new Set(["JSON", "UNION", "object", "array"]), hl = /* @__PURE__ */ new Set(["integer", "number", "date", "time", "datetime"]);
function le(e) {
  const t = e.constraints;
  return t == null ? {} : Array.isArray(t) ? Object.fromEntries(t.map((l) => [l.name, l.value])) : t;
}
function He(e) {
  const t = le(e).enum;
  if (Array.isArray(t)) return t;
  const l = e.type === "ARRAY" ? e.parameters?.items : e, n = l?.type === "ENUM" ? l.parameters?.values : void 0;
  return Array.isArray(n) ? n : void 0;
}
function Oe(e) {
  const t = e.type;
  if (Nt.has(t)) return "integer";
  if (yl.has(t)) return "number";
  if (pl.has(t)) return "text";
  if (t === "TEXT") return "longText";
  if (t === "boolean" || t === "BOOLEAN") return "boolean";
  if (t === "ENUM") return "enum";
  if (t === "date" || t === "DATE") return "date";
  if (t === "TIME") return "time";
  if (gl.has(t)) return "datetime";
  if (t === "OBJECT") return "object";
  if (bl.has(t)) return "json";
  if (t === "RANGE") {
    const l = e.parameters?.items;
    return l !== void 0 && hl.has(Oe(l)) ? "range" : "unsupported";
  }
  return "unsupported";
}
function B(e) {
  if (e.type === "ARRAY") {
    if (He(e) !== void 0) return "multiEnum";
    const t = e.parameters?.items, l = t !== void 0 ? Oe(t) : "json";
    return l === "text" ? "tags" : l === "object" ? "objectList" : "json";
  }
  return le(e).enum !== void 0 && Oe(e) === "text" ? "enum" : Oe(e);
}
function Le(e) {
  const t = le(e), l = t.foreignKey ?? t.foreign_key;
  if (typeof l?.ref == "string")
    return { ref: l.ref, field: typeof l.field == "string" ? l.field : "id" };
}
function $e(e, t) {
  const l = e.parameters.items;
  return {
    name: `${e.name}.${t}`,
    label: `${I(e)} ${t === "min" ? "from" : "to"}`,
    type: l.type,
    parameters: l.parameters
  };
}
function $l(e) {
  const t = e.type === "ARRAY" ? e.parameters?.items : e, l = t?.type === "OBJECT" ? t.parameters?.ref : void 0;
  return typeof l == "string" ? l : void 0;
}
function I(e) {
  return e.label ?? At(e.name);
}
function At(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((l) => l.length > 0).map((l, n) => {
    const s = l.length > 1 && l === l.toUpperCase() ? l : l.toLowerCase();
    return n === 0 ? s[0].toUpperCase() + s.slice(1) : s;
  }).join(" ");
}
function Se(e) {
  const t = le(e);
  return t.nullable === !1 || t.required === !0;
}
function Et(e, t) {
  return !(t === "create" && le(e).identity !== void 0);
}
function kl(e, t) {
  if (t === "view" || B(e) === "unsupported") return !1;
  const l = le(e);
  return l.identity === "always" ? !1 : !(t === "edit" && (l.primaryKey === !0 || l.identity !== void 0));
}
function Ct(e, t, l = []) {
  const n = new Map(e.fields.map((a) => [a.name, a]));
  return (t === void 0 ? e.fields : t.map((a) => {
    const o = n.get(a);
    if (o === void 0)
      throw new Error(`Model ${e.metadata.name} has no field ${a}`);
    return o;
  })).filter((a) => !l.includes(a.name));
}
function Vl(e) {
  const t = e.fields.find((n) => le(n).primaryKey === !0);
  if (t !== void 0) return t.name;
  const l = e.constraints?.find((n) => n.type === "primaryKey");
  return l?.fields?.length === 1 ? l.fields[0] : void 0;
}
function Xe(e) {
  return Object.fromEntries(e.fields.map((t) => {
    const l = le(t).default, n = l !== null && typeof l == "object" && "value" in l ? l.value : null;
    return [t.name, n];
  }));
}
const pe = (e, t = 2) => String(e).padStart(t, "0"), ct = (e) => `${e.getFullYear()}-${pe(e.getMonth() + 1)}-${pe(e.getDate())}`, mt = (e) => `${pe(e.getHours())}:${pe(e.getMinutes())}:${pe(e.getSeconds())}`;
function ft(e) {
  if (e instanceof Date) return e;
  if (typeof e == "string" && /(Z|[+-]\d\d:?\d\d)$/.test(e)) return new Date(e);
}
function Lt(e) {
  return typeof e == "string" && /^\d{4}-\d\d-\d\d$/.test(e);
}
function ee(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function qe(e, t) {
  const l = B(e);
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
      const n = ft(t);
      return n !== void 0 ? ct(n) : String(t).slice(0, 10);
    }
    case "time":
      return t instanceof Date ? mt(t) : String(t);
    case "datetime": {
      const n = ft(t);
      return n !== void 0 ? `${ct(n)}T${mt(n)}` : String(t).replace(" ", "T").slice(0, 19);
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
function ke(e, t) {
  const l = B(e);
  if (l === "multiEnum" || l === "tags")
    return { ok: !0, value: Array.isArray(t) ? t : [] };
  if (ee(t)) return { ok: !0, value: null };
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
const xl = {
  "=": "equal to",
  "!=": "different from",
  "<": "less than",
  "<=": "at most",
  ">": "greater than",
  ">=": "at least"
}, vt = {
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
  check: (e, t, l) => `${e} must be ${xl[t]} ${l}`
};
function Qe(e) {
  return e === void 0 ? vt : { ...vt, ...e };
}
const Sl = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Tl = /^-?P(?!$)(\d+(\.\d+)?Y)?(\d+(\.\d+)?M)?(\d+(\.\d+)?W)?(\d+(\.\d+)?D)?(T(?=\d)(\d+(\.\d+)?H)?(\d+(\.\d+)?M)?(\d+(\.\d+)?S)?)?$/;
function Ml(e) {
  const [t, l] = String(e).split("e"), n = t.split(".")[1]?.length ?? 0;
  return Math.max(0, n - Number(l ?? 0));
}
const wl = (e) => e instanceof Date ? !Number.isNaN(e.getTime()) : !Number.isNaN(new Date(String(e)).getTime());
function yt(e, t) {
  return t instanceof Date ? t.getTime() : e === "TIME" ? String(t).padEnd(8, ":00") : typeof t == "number" ? t : new Date(String(t)).getTime();
}
function ie(e, t) {
  const l = Qe(t), n = I(e), s = B(e), a = le(e), o = e.parameters ?? {}, u = [], i = (d, m) => u.push((c) => d(c) || m);
  if ((s === "integer" || s === "number") && i((d) => typeof d == "number" && Number.isFinite(d), l.number(n)), s === "integer") {
    i((m) => Number.isInteger(m), l.integer(n));
    const d = Nt.get(e.type);
    d !== void 0 && (i((m) => m >= d[0], l.min(n, d[0])), i((m) => m <= d[1], l.max(n, d[1])));
  }
  if (e.type === "DECIMAL" && typeof o.scale == "number" && i((d) => Ml(d) <= o.scale, l.decimals(n, o.scale)), typeof a.min == "number" && i((d) => d >= a.min, l.min(n, a.min)), typeof a.max == "number" && i((d) => d <= a.max, l.max(n, a.max)), e.type === "STRING" && typeof o.length == "number" && i((d) => String(d).length <= o.length, l.maxLength(n, o.length)), e.type === "UUID" && i((d) => Sl.test(String(d)), l.uuid(n)), e.type === "DURATION" && i((d) => Tl.test(String(d)), l.duration(n)), typeof a.regex == "string" && e.type !== "ARRAY") {
    const d = new RegExp(a.regex);
    i((m) => d.test(String(m)), l.pattern(n, a.regex));
  }
  const y = He(e);
  if (y !== void 0 && i(
    (d) => Array.isArray(d) ? d.every((m) => y.includes(m)) : y.includes(d),
    l.oneOf(n, y)
  ), (s === "date" || s === "datetime") && i(wl, l.date(n)), s === "range") {
    const d = ["min", "max"].map((c) => ({ bound: c, rules: ie($e(e, c), t) }));
    i((c) => !ee(c.min) && !ee(c.max), l.rangeBounds(n));
    for (const { bound: c, rules: p } of d)
      u.push((f) => p.map(($) => $(f[c])).find(($) => $ !== !0) ?? !0);
    const m = o.items.type;
    i((c) => yt(m, c.min) <= yt(m, c.max), l.rangeOrder(n));
  }
  const b = Se(e);
  return [(d) => {
    if (ee(d)) return b ? l.required(n) : !0;
    for (const m of u) {
      const c = m(d);
      if (c !== !0) return c;
    }
    return !0;
  }];
}
function Ol(e, t) {
  const l = Qe(t), n = I(e), s = ie(e, t);
  return [(a) => {
    const o = ke(e, a);
    if (!o.ok) return l[o.error](n);
    for (const u of s) {
      const i = u(o.value);
      if (i !== !0) return i;
    }
    return !0;
  }];
}
const pt = (e) => e instanceof Date ? e.getTime() : e;
function Fl(e, t, l) {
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
function Nl(e, t, l) {
  const n = Qe(l), s = new Map(e.fields.map((u) => [u.name, u])), a = (u) => {
    const i = s.get(u);
    return i !== void 0 ? I(i) : u;
  }, o = [];
  for (const u of e.constraints ?? []) {
    if (u.type !== "check" || u.rule === void 0) continue;
    const i = u.rule, y = t[i.field], b = i.otherField !== void 0 ? t[i.otherField] : i.value;
    if (!(ee(y) || ee(b)) && !Fl(i.op, pt(y), pt(b))) {
      const d = i.otherField !== void 0 ? a(i.otherField) : String(i.value);
      o.push(n.check(a(i.field), i.op, d));
    }
  }
  return o;
}
const gt = 60;
function bt(e) {
  if (e instanceof Date) return e;
  const t = String(e), l = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return l !== null ? new Date(Number(l[1]), Number(l[2]) - 1, Number(l[3])) : new Date(t);
}
function Ve(e, t, l) {
  if (t == null) return "";
  switch (B(e)) {
    case "integer":
    case "number": {
      if (typeof t != "number") return String(t);
      const n = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return new Intl.NumberFormat(l, typeof n == "number" ? { minimumFractionDigits: n, maximumFractionDigits: n } : { maximumFractionDigits: 20 }).format(t);
    }
    case "boolean":
      return t ? "Yes" : "No";
    case "date": {
      const n = bt(t);
      return Number.isNaN(n.getTime()) ? String(t) : n.toLocaleDateString(l);
    }
    case "datetime": {
      const n = bt(t);
      return Number.isNaN(n.getTime()) ? String(t) : n.toLocaleString(l);
    }
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t.join(", ") : String(t);
    case "json":
    case "object":
    case "objectList": {
      const n = JSON.stringify(t);
      return n.length > gt ? `${n.slice(0, gt - 1)}…` : n;
    }
    case "range": {
      const { min: n, max: s } = t;
      return `${Ve($e(e, "min"), n, l)} – ${Ve($e(e, "max"), s, l)}`;
    }
    case "unsupported":
      return t instanceof Uint8Array ? `${t.length} bytes` : String(t);
    default:
      return String(t);
  }
}
function ht(e) {
  if (typeof e == "function") return e;
  const t = new Map(Array.isArray(e) ? e.map((l) => [l.metadata.name, l]) : Object.entries(e));
  return (l) => t.get(l);
}
const Al = { "=": "=", "!=": "≠", "<": "<", "<=": "≤", ">": ">", ">=": "≥" }, _e = (e) => {
  const t = At(e);
  return t.charAt(0).toLowerCase() + t.slice(1);
}, El = {
  sortBy: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  clearFilters: "Clear filters",
  time: "Time",
  name: _e
};
function Cl(...e) {
  return Object.assign({}, El, ...e.filter((t) => t !== void 0));
}
const It = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function Ll(e) {
  return e.fields.some((t) => t.sortable !== void 0 || t.filterable !== void 0) || e.sortings !== void 0 || e.filters !== void 0;
}
const jt = (e) => fl(e), et = (e) => vl(e);
function xe(e, t) {
  return e.fields.find((l) => l.name === t);
}
function Il(e, t, l) {
  const n = l?.name ?? _e;
  if (t.field === void 0) return It(n(t.key));
  const s = I(xe(e, t.field));
  return t.definitionName === "" ? s : `${s}: ${n(t.definitionName)}`;
}
function Dt(e, t, l) {
  const n = l?.name ?? _e;
  if (t.scope === "model") return It(n(t.name));
  const s = I(xe(e, t.field)), a = t.definitionName !== "" ? `${s}: ${n(t.definitionName)}` : s;
  if (t.predicate !== void 0) return t.definitionName !== "" ? a : `${s}: ${n(t.predicate)}`;
  const o = t.op === "=" && t.input === "value" ? "" : ` ${Al[t.op]}`;
  if (t.input === "value") return `${a}${o}`;
  if (t.definitionName !== "") return a;
  const u = t.otherField !== void 0 ? I(xe(e, t.otherField)) : String(t.value);
  return `${s}${o} ${u}`;
}
function Fe(e, t, l) {
  const n = t.valueType === "field" || t.valueType === void 0, s = t.valueType === "field" || t.valueType === void 0 ? xe(e, t.field) : t.valueType, a = n && (t.op === "=" || t.op === "!=" || t.predicate !== void 0) ? Le(xe(e, t.field)) : void 0;
  return {
    name: t.name,
    label: Dt(e, t, l),
    type: s.type,
    ...s.parameters !== void 0 ? { parameters: s.parameters } : {},
    ...a !== void 0 ? { constraints: { foreignKey: a } } : {}
  };
}
function tt(e, t) {
  return e.input === "switch" ? t === !0 : !ee(t);
}
function ge(e, t, l, n) {
  const s = e?.[t];
  if (s === void 0) throw new Error(`No ${l} ${t}: give it to the table in ${l === "function" ? "functions" : "predicates"}`);
  return s(...n);
}
const Ne = (e) => e instanceof Date ? e.getTime() : e;
function jl(e, t, l) {
  if (e == null || l === null || l === void 0) return !1;
  const n = Ne(e), s = Ne(l);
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
function Dl(e, t, l, n) {
  if (e.search !== void 0) {
    const i = String(l).toLocaleLowerCase();
    return e.search.some((y) => t[y] !== null && t[y] !== void 0 && String(t[y]).toLocaleLowerCase().includes(i));
  }
  const s = e.input === "value" ? [l] : [];
  if (e.predicate !== void 0) {
    const i = e.scope === "field" ? [t[e.field], t, ...s] : [t, ...s];
    return ge(n.predicates, e.predicate, "predicate", i) === !0;
  }
  const a = t[e.field], o = e.function !== void 0 ? ge(n.functions, e.function, "function", [a, t]) : a, u = e.input === "value" ? l : e.otherField !== void 0 ? t[e.otherField] : e.value;
  return jl(o, e.op, u);
}
function Ul(e, t, l) {
  if (t.input !== "value" || t.search !== void 0 || !Lt(l)) return l;
  const n = Fe(e, t);
  if (B(n) !== "datetime") return l;
  const s = ke(n, `${l}T00:00:00`);
  return s.ok ? s.value : l;
}
function Rl(e, t, l, n = {}) {
  const s = et(e).filter((o) => tt(o, l[o.name]));
  if (s.length === 0) return t;
  const a = s.map((o) => Ul(e, o, l[o.name]));
  return t.filter((o) => s.every((u, i) => Dl(u, o, a[i], n)));
}
function $t(e, t, l, n = "last") {
  const s = e == null, a = t == null;
  if (s || a) return s === a ? 0 : s === (n === "first") ? -1 : 1;
  const o = Ne(e), u = Ne(t);
  return (typeof o == "string" && typeof u == "string" ? o.localeCompare(u) : o < u ? -1 : o > u ? 1 : 0) * l;
}
function Ae(e, t) {
  const l = jt(e);
  return l.find((n) => n.key === t) ?? l.find((n) => n.field === t);
}
function Pl(e, t, l, n = {}) {
  const s = l.map((a) => {
    const o = Ae(e, a.key);
    if (o === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${a.key}`);
    const u = a.order === "desc" ? -1 : 1;
    if (o.sortKeys !== void 0) {
      const d = o.sortKeys.map((m) => ({
        value: (c) => m.field === void 0 ? ge(n.functions, m.function, "function", [c]) : m.function !== void 0 ? ge(n.functions, m.function, "function", [c[m.field], c]) : c[m.field],
        sign: m.direction === "desc" ? -1 : 1,
        nulls: m.nulls
      }));
      return (m, c) => {
        for (const p of d) {
          const f = $t(p.value(m), p.value(c), p.sign * u, p.nulls);
          if (f !== 0) return f;
        }
        return 0;
      };
    }
    const { field: i, definition: y } = o, b = (d) => y.function !== void 0 ? ge(n.functions, y.function, "function", [d[i], d]) : d[i];
    return (d, m) => $t(b(d), b(m), u, y.nulls);
  });
  return s.length === 0 ? t : [...t].sort((a, o) => {
    for (const u of s) {
      const i = u(a, o);
      if (i !== 0) return i;
    }
    return 0;
  });
}
function Bl(e, t) {
  return t.map((l) => {
    const n = Ae(e, l.key);
    if (n === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${l.key}`);
    return l.order === "desc" ? `-${n.key}` : n.key;
  });
}
function Kl(e, t) {
  const l = {};
  t.itemsPerPage > 0 && (l.limit = t.itemsPerPage, l.offset = (t.page - 1) * t.itemsPerPage);
  const n = Bl(e, t.sort);
  n.length > 0 && (l.sort = n.join(","));
  for (const s of et(e))
    tt(s, t.filters[s.name]) && (l[s.name] = t.filters[s.name]);
  return l;
}
const Ee = (e) => e.form ?? {}, Ut = (e) => e.form ?? {};
function ql(e) {
  const { label: t, hint: l } = Ee(e);
  return t === void 0 && l === void 0 ? e : Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    ...t !== void 0 ? { label: t } : {},
    ...l !== void 0 ? { description: l } : {}
  });
}
function Rt(e) {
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
function kt(e, t, l = 40) {
  const n = [], s = [];
  let a = 0;
  const o = (u) => {
    a++;
    let i = !1;
    for (const y of u.children ?? []) i = o(y) || i;
    return u.children && (n.push(u.value), i && s.push(u.value)), i || t.has(u.value);
  };
  return e.forEach(o), a <= l ? n : s;
}
function zl(e, t, l = "") {
  const n = l.trim().toLocaleLowerCase(), s = [], a = /* @__PURE__ */ new Map(), o = (i) => {
    let y = i.title.toLocaleLowerCase().includes(n);
    for (const b of i.children ?? []) y = o(b) || y;
    return a.set(i.value, y), y;
  };
  n && e.forEach(o);
  const u = (i, y, b) => {
    const d = n !== "" && i.title.toLocaleLowerCase().includes(n);
    if (n && !b && !a.get(i.value)) return;
    const m = i.children !== void 0, c = n !== "" && !b && (i.children ?? []).some((f) => a.get(f.value)), p = m && (c || t.has(i.value));
    if (s.push({ node: i, depth: y, branch: m, open: p }), p) for (const f of i.children) u(f, y + 1, b || d && t.has(i.value));
  };
  for (const i of e) u(i, 0, !1);
  return s;
}
function Yl(e, t) {
  const l = /* @__PURE__ */ new Set(), n = (s, a) => {
    for (const o of s) {
      const u = a || o.value === t;
      u && l.add(o.value), n(o.children ?? [], u);
    }
  };
  return n(e, !1), l;
}
const Jl = {
  search: "Search",
  noItems: "No items",
  selectedNotListed: "Selected, not listed",
  clear: "Clear",
  expand: "Expand",
  collapse: "Collapse"
}, Vt = /* @__PURE__ */ Symbol("vuetify-bridge models"), Gl = () => {
};
function Pt(e) {
  const t = te(Vt, void 0), l = v(() => {
    const n = e();
    return n !== void 0 ? ht(n) : t === void 0 ? Gl : H(t) ? t.value : ht(t);
  });
  return Ye(Vt, l), l;
}
const Wl = /* @__PURE__ */ Symbol("vuetify-bridge references");
function lt() {
  return te(Wl, void 0);
}
const xt = (e, t) => e === t || JSON.stringify(e) === JSON.stringify(t);
function fe(e, t, l) {
  const n = R(qe(e(), t.value));
  return q(n, (s) => {
    const a = ke(e(), s);
    a.ok && !xt(a.value, t.value) && (t.value = a.value);
  }), q([t, e], ([s]) => {
    const a = ke(e(), n.value);
    (!a.ok || !xt(a.value, s)) && (n.value = qe(e(), s));
  }, { deep: !0 }), {
    input: n,
    kind: v(() => B(e())),
    label: v(() => I(e())),
    hint: v(() => e().description),
    required: v(() => Se(e())),
    rules: v(() => Ol(e(), l()))
  };
}
const Zl = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), { input: n, label: s, hint: a, rules: o } = fe(() => t.field, l, () => t.messages);
    return (u, i) => (h(), T(r(We), {
      modelValue: r(n),
      "onUpdate:modelValue": i[0] || (i[0] = (y) => H(n) ? n.value = y : null),
      label: r(s),
      hint: r(a),
      "persistent-hint": r(a) !== void 0,
      rules: r(o),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "persistent-hint", "rules", "readonly"]));
  }
}), Hl = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), { input: n, label: s, hint: a, rules: o } = fe(() => t.field, l, () => t.messages);
    return (u, i) => (h(), T(me(e.control), {
      modelValue: r(n),
      "onUpdate:modelValue": i[0] || (i[0] = (y) => H(n) ? n.value = y : null),
      label: r(s),
      hint: r(a),
      rules: r(o),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"]));
  }
}), ze = /* @__PURE__ */ Symbol("FormComponents"), Bt = (e) => (t) => typeof t != "string" ? t : e()[t] ?? me(t);
function Xl(e) {
  const t = te(ze, {}), l = v(() => ({ ...r(t), ...e() }));
  return Ye(ze, l), Bt(() => l.value);
}
function Ql() {
  const e = te(ze, {});
  return Bt(() => r(e));
}
const nt = /* @__PURE__ */ Symbol("FormFields");
function _l(e) {
  Ye(nt, e);
}
function en() {
  return te(nt, void 0);
}
function tn() {
  const e = te(nt, void 0);
  if (e === void 0) throw new Error("ModelFormField must be inside a ModelForm or ModelFields");
  return e;
}
function St(e, t) {
  if (typeof e == "string") return !1;
  const l = e.props;
  return Array.isArray(l) ? l.includes(t) : typeof l == "object" && l !== null && t in l;
}
const ln = j({
  name: "ModelFormField",
  inheritAttrs: !1,
  props: {
    /** Name of the field. */
    name: { type: String, required: !0 },
    /** The field itself, instead of looking it up by name. */
    field: { type: Object, default: void 0 }
  },
  setup(e, { attrs: t }) {
    const l = tn(), n = Ql(), s = v(() => {
      if (e.field !== void 0) return e.field;
      const a = l.model(), o = a.fields.find((u) => u.name === e.name);
      if (o === void 0) throw new Error(`Model ${a.metadata.name} has no field ${e.name}`);
      return o;
    });
    return () => {
      const a = Ee(s.value), o = ql(s.value), u = l.mode();
      if (a.hidden === !0 || !Et(o, u)) return null;
      const i = l.record.value[o.name], y = (p) => l.update(o.name, p), b = !kl(o, u), d = l.messages(), m = l.slots[`field.${o.name}`], c = () => {
        if (m !== void 0) return m({ field: o, value: i, update: y, readonly: b });
        const p = { ...a.props, ...t, modelValue: i, "onUpdate:modelValue": y, field: o, readonly: b, messages: d };
        if (a.control === void 0) return Me(Jt, { ...p, mode: u });
        const f = n(a.control);
        return St(f, "field") ? Me(f, St(f, "mode") ? { ...p, mode: u } : p) : Me(Hl, { ...p, control: f });
      };
      return a.row === void 0 ? c() : Me(
        n(a.row),
        { field: o, value: i, update: y, readonly: b, mode: u, record: l.record.value },
        { default: c }
      );
    };
  }
}), at = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = Je(), s = v(() => Ct(t.model, t.fields ?? Ut(t.model).order, t.exclude).filter((d) => Et(d, t.mode) && Ee(d).hidden !== !0)), a = v(() => Nl(t.model, l.value, t.messages)), o = [() => a.value.length === 0 || a.value[0]], u = /* @__PURE__ */ new Set(["longText", "json", "tags", "multiEnum", "object", "objectList"]), i = (d) => {
      const m = B(d);
      return u.has(m) || m === "range" && B($e(d, "min")) === "datetime";
    }, y = (d) => Ee(d).cols ?? (i(d) ? 12 : 6);
    function b(d, m) {
      l.value = { ...l.value, [d]: m };
    }
    return _l({
      model: () => t.model,
      record: l,
      update: b,
      mode: () => t.mode,
      messages: () => t.messages,
      slots: n
    }), (d, m) => (h(), F(J, null, [
      ce(d.$slots, "default", {
        fields: s.value,
        record: l.value,
        update: b,
        mode: e.mode
      }, () => [
        x(r(_t), null, {
          default: V(() => [
            (h(!0), F(J, null, _(s.value, (c) => (h(), T(r(el), {
              key: c.name,
              cols: "12",
              md: y(c)
            }, {
              default: V(() => [
                x(r(ln), {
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
      (h(!0), F(J, null, _(a.value, (c) => (h(), T(r(Ze), {
        key: c,
        type: "error",
        variant: "tonal",
        density: "compact",
        class: "mb-2"
      }, {
        default: V(() => [
          D(A(c), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      x(r(be), {
        "model-value": l.value,
        rules: o,
        class: "d-none",
        "hide-details": ""
      }, null, 8, ["model-value"])
    ], 64));
  }
}), nn = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = v(() => I(t.field)), s = v(() => Se(t.field)), a = v(() => ie(t.field, t.messages)), o = R(!1), u = v(() => t.readonly ? "view" : o.value ? "create" : t.mode ?? "edit");
    function i() {
      o.value = !0, l.value = Xe(t.model);
    }
    function y() {
      o.value = !1, l.value = null;
    }
    return (b, d) => (h(), T(r(be), {
      "model-value": l.value,
      rules: a.value,
      class: "model-object-field"
    }, {
      default: V(() => [
        x(r(he), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: V(() => [
            x(r(Pe), null, {
              append: V(() => [
                l.value == null && !e.readonly ? (h(), T(r(Y), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: i
                }, {
                  default: V(() => [...d[1] || (d[1] = [
                    D("Add", -1)
                  ])]),
                  _: 1
                })) : l.value != null && !e.readonly && !s.value ? (h(), T(r(Y), {
                  key: 1,
                  variant: "text",
                  size: "small",
                  "prepend-icon": "$delete",
                  onClick: y
                }, {
                  default: V(() => [...d[2] || (d[2] = [
                    D("Remove", -1)
                  ])]),
                  _: 1
                })) : U("", !0)
              ]),
              default: V(() => [
                x(r(Be), { class: "text-body-1" }, {
                  default: V(() => [
                    D(A(n.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), T(r(Mt), { key: 0 }, {
                  default: V(() => [
                    D(A(e.field.description), 1)
                  ]),
                  _: 1
                })) : U("", !0)
              ]),
              _: 1
            }),
            l.value != null ? (h(), T(r(Ke), { key: 0 }, {
              default: V(() => [
                x(at, {
                  modelValue: l.value,
                  "onUpdate:modelValue": d[0] || (d[0] = (m) => l.value = m),
                  model: e.model,
                  mode: u.value,
                  messages: e.messages
                }, null, 8, ["modelValue", "model", "mode", "messages"])
              ]),
              _: 1
            })) : U("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "rules"]));
  }
}), an = {
  key: 0,
  class: "text-medium-emphasis"
}, sn = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = v(() => l.value ?? []), s = v(() => I(t.field)), a = v(() => I({ name: t.model.metadata.name })), o = v(() => ie(t.field, t.messages));
    let u = 0;
    const i = R([]), y = R(/* @__PURE__ */ new Set());
    q(() => n.value.length, (f) => {
      i.value.length !== f && (i.value = Array.from({ length: f }, () => u++));
    }, { immediate: !0 });
    const b = (f) => t.readonly ? "view" : y.value.has(i.value[f]) ? "create" : t.mode ?? "edit";
    function d(f, $) {
      l.value = n.value.map((g, k) => k === f ? $ : g);
    }
    function m() {
      const f = u++;
      i.value = [...i.value, f], y.value = new Set(y.value).add(f), l.value = [...n.value, Xe(t.model)];
    }
    function c(f) {
      i.value = i.value.filter(($, g) => g !== f), l.value = n.value.filter(($, g) => g !== f);
    }
    function p(f, $) {
      const g = (k) => {
        const M = [...k];
        return [M[f], M[f + $]] = [M[f + $], M[f]], M;
      };
      i.value = g(i.value), l.value = g(n.value);
    }
    return (f, $) => (h(), T(r(be), {
      "model-value": n.value,
      rules: o.value,
      class: "model-object-list-field"
    }, {
      default: V(() => [
        x(r(he), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: V(() => [
            x(r(Pe), null, {
              append: V(() => [
                e.readonly ? U("", !0) : (h(), T(r(Y), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: m
                }, {
                  default: V(() => [
                    D(" Add " + A(a.value.toLowerCase()), 1)
                  ]),
                  _: 1
                }))
              ]),
              default: V(() => [
                x(r(Be), { class: "text-body-1" }, {
                  default: V(() => [
                    D(A(s.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), T(r(Mt), { key: 0 }, {
                  default: V(() => [
                    D(A(e.field.description), 1)
                  ]),
                  _: 1
                })) : U("", !0)
              ]),
              _: 1
            }),
            x(r(Ke), null, {
              default: V(() => [
                n.value.length === 0 ? (h(), F("p", an, "No " + A(a.value.toLowerCase()) + " items.", 1)) : U("", !0),
                (h(!0), F(J, null, _(n.value, (g, k) => (h(), T(r(he), {
                  key: i.value[k],
                  variant: "tonal",
                  class: "mb-3",
                  "aria-label": `${a.value} ${k + 1}`
                }, {
                  default: V(() => [
                    x(r(Pe), null, Ge({
                      default: V(() => [
                        x(r(Be), { class: "text-body-2" }, {
                          default: V(() => [
                            D(A(a.value) + " " + A(k + 1), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, [
                      e.readonly ? void 0 : {
                        name: "append",
                        fn: V(() => [
                          x(r(Y), {
                            icon: "$expand",
                            variant: "text",
                            size: "small",
                            disabled: k === n.value.length - 1,
                            "aria-label": `Move ${a.value} ${k + 1} down`,
                            onClick: (M) => p(k, 1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          x(r(Y), {
                            icon: "$collapse",
                            variant: "text",
                            size: "small",
                            disabled: k === 0,
                            "aria-label": `Move ${a.value} ${k + 1} up`,
                            onClick: (M) => p(k, -1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          x(r(Y), {
                            icon: "$delete",
                            variant: "text",
                            size: "small",
                            "aria-label": `Remove ${a.value} ${k + 1}`,
                            onClick: (M) => c(k)
                          }, null, 8, ["aria-label", "onClick"])
                        ]),
                        key: "0"
                      }
                    ]), 1024),
                    x(r(Ke), null, {
                      default: V(() => [
                        x(at, {
                          "model-value": g,
                          model: e.model,
                          mode: b(k),
                          messages: e.messages,
                          "onUpdate:modelValue": (M) => d(k, M)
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
}), on = {
  integer: "number",
  number: "number",
  date: "date",
  time: "time",
  datetime: "datetime-local"
};
function rn(e) {
  switch (B(e)) {
    case "integer":
      return 1;
    case "number": {
      const t = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return typeof t == "number" ? 10 ** -t : "any";
    }
    case "time":
    case "datetime":
      return 1;
    // Seconds
    default:
      return;
  }
}
const Kt = (e) => ({ type: on[B(e)] ?? "text", step: rn(e) }), un = ["aria-label"], dn = ["id", "type", "step", "aria-label", "aria-describedby", "readonly", "disabled"], cn = ["type", "step", "aria-label", "aria-describedby", "readonly", "disabled"], mn = /* @__PURE__ */ j({
  inheritAttrs: !1,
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
    const t = e, l = E(e, "modelValue");
    function n($) {
      const g = v(() => $e(t.field, $)), k = v({
        get: () => l.value?.[$] ?? null,
        set: (G) => {
          const K = { min: l.value?.min ?? null, max: l.value?.max ?? null, [$]: G };
          l.value = ee(K.min) && ee(K.max) ? null : K;
        }
      }), { input: M, label: Q } = fe(() => g.value, k, () => t.messages);
      return { input: M, label: Q, native: v(() => Kt(g.value)) };
    }
    const { input: s, label: a, native: o } = n("min"), { input: u, label: i } = n("max"), y = v(() => ie(t.field, t.messages)), b = R(!1), d = Gt(), m = ml(void 0, "VTextField");
    function c($) {
      const g = Object.fromEntries(Object.entries(d).map(([k, M]) => [rt(k), M]));
      return Object.fromEntries(Object.keys($.props).map((k) => [k, g[k] ?? m[k]]).filter(([, k]) => k !== void 0));
    }
    const p = v(() => Object.fromEntries(Object.entries(d).filter(([$]) => !(rt($) in we.props)))), f = v(() => ["plain", "underlined"].includes(c(we).variant));
    return ($, g) => (h(), T(r(be), X({ ...p.value, ...c(r(be)) }, {
      "model-value": l.value,
      rules: y.value,
      hint: e.field.description,
      readonly: e.readonly,
      focused: b.value,
      "center-affix": !f.value,
      class: ["v-text-field model-range-field", { "v-input--plain-underlined": f.value }]
    }), {
      default: V(({ id: k, isDisabled: M, isReadonly: Q, isValid: G }) => [
        x(r(we), X(c(r(we)), {
          id: k.value,
          label: r(I)(e.field),
          focused: b.value,
          disabled: M.value,
          error: G.value === !1,
          active: "",
          dirty: ""
        }), {
          default: V(({ props: { class: K } }) => [
            z("div", {
              class: Ce([K, "model-range-inputs"]),
              role: "group",
              "aria-label": r(I)(e.field),
              onFocusin: g[2] || (g[2] = (W) => b.value = !0),
              onFocusout: g[3] || (g[3] = (W) => b.value = !1)
            }, [
              it(z("input", {
                id: k.value,
                "onUpdate:modelValue": g[0] || (g[0] = (W) => H(s) ? s.value = W : null),
                type: r(o).type,
                step: r(o).step,
                "aria-label": r(a),
                "aria-describedby": `${k.value}-messages`,
                readonly: Q.value ?? void 0,
                disabled: M.value ?? void 0,
                size: "1"
              }, null, 8, dn), [
                [ut, r(s)]
              ]),
              g[4] || (g[4] = z("span", { "aria-hidden": "true" }, "–", -1)),
              it(z("input", {
                "onUpdate:modelValue": g[1] || (g[1] = (W) => H(u) ? u.value = W : null),
                type: r(o).type,
                step: r(o).step,
                "aria-label": r(i),
                "aria-describedby": `${k.value}-messages`,
                readonly: Q.value ?? void 0,
                disabled: M.value ?? void 0,
                size: "1"
              }, null, 8, cn), [
                [ut, r(u)]
              ])
            ], 42, un)
          ]),
          _: 2
        }, 1040, ["id", "label", "focused", "disabled", "error"])
      ]),
      _: 1
    }, 16, ["model-value", "rules", "hint", "readonly", "focused", "center-affix", "class"]));
  }
}), ue = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, s] of t)
    l[n] = s;
  return l;
}, fn = /* @__PURE__ */ ue(mn, [["__scopeId", "data-v-c51d9c93"]]), vn = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = lt(), s = v(() => Le(t.field)), a = R([]), o = R(!1), u = v(() => ie(t.field, t.messages)), i = v(() => Se(t.field)), y = (g) => g != null && g !== "", b = () => a.value.find((g) => g.value === l.value);
    function d(g) {
      const k = b();
      return k !== void 0 && !g.some((M) => M.value === k.value) ? [k, ...g] : g;
    }
    let m = 0;
    async function c(g) {
      if (n === void 0 || s.value === void 0) return;
      const k = ++m;
      o.value = !0;
      try {
        const M = await n.search(s.value, g);
        k === m && (a.value = d(M));
      } catch {
      } finally {
        k === m && (o.value = !1);
      }
    }
    async function p() {
      if (!y(l.value) || b() !== void 0 || n === void 0 || s.value === void 0) return;
      const g = l.value;
      let k;
      try {
        k = await n.get(s.value, g);
      } catch {
        k = void 0;
      }
      l.value === g && b() === void 0 && (a.value = [k ?? { value: g, title: `#${String(g)}` }, ...a.value]);
    }
    let f;
    function $(g) {
      g !== null && g === b()?.title || (clearTimeout(f), f = setTimeout(() => c(g ?? ""), t.debounce));
    }
    return Wt(async () => {
      await p(), await c("");
    }), q(l, p), q(s, () => c("")), (g, k) => (h(), T(r(tl), {
      modelValue: l.value,
      "onUpdate:modelValue": k[0] || (k[0] = (M) => l.value = M),
      items: a.value,
      label: r(I)(e.field),
      hint: e.field.description,
      rules: u.value,
      readonly: e.readonly,
      loading: o.value,
      clearable: !i.value && !e.readonly,
      "no-filter": "",
      "onUpdate:search": $
    }, null, 8, ["modelValue", "items", "label", "hint", "rules", "readonly", "loading", "clearable"]));
  }
}), yn = /* @__PURE__ */ Symbol("vuetify-bridge enum titles");
function pn() {
  const e = te(yn, void 0);
  return (t, l) => {
    const n = r(e);
    return n !== void 0 ? n(t, l) : t;
  };
}
const De = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), { input: n, kind: s, label: a, hint: o, required: u, rules: i } = fe(() => t.field, l, () => t.messages), y = pn(), b = v(() => (He(t.field) ?? []).map((d) => ({ value: d, title: y(d, t.field) })));
    return (d, m) => r(s) === "tags" ? (h(), T(r(ll), {
      key: 0,
      modelValue: r(n),
      "onUpdate:modelValue": m[0] || (m[0] = (c) => H(n) ? n.value = c : null),
      label: r(a),
      hint: r(o),
      rules: r(i),
      readonly: e.readonly,
      multiple: "",
      chips: "",
      "closable-chips": "",
      "hide-no-data": ""
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"])) : (h(), T(r(wt), {
      key: 1,
      modelValue: r(n),
      "onUpdate:modelValue": m[1] || (m[1] = (c) => H(n) ? n.value = c : null),
      items: b.value,
      multiple: r(s) === "multiEnum",
      chips: r(s) === "multiEnum",
      clearable: !r(u) && !e.readonly,
      label: r(a),
      hint: r(o),
      rules: r(i),
      readonly: e.readonly
    }, null, 8, ["modelValue", "items", "multiple", "chips", "clearable", "label", "hint", "rules", "readonly"]));
  }
}), de = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), { input: n, label: s, hint: a, rules: o } = fe(() => t.field, l, () => t.messages), u = v(() => Kt(t.field)), i = v(() => t.field.type === "STRING" && typeof t.field.parameters?.length == "number" ? t.field.parameters.length : void 0);
    return (y, b) => (h(), T(r(re), {
      modelValue: r(n),
      "onUpdate:modelValue": b[0] || (b[0] = (d) => H(n) ? n.value = d : null),
      type: u.value.type,
      step: u.value.step,
      counter: i.value,
      label: r(s),
      hint: r(a),
      rules: r(o),
      readonly: e.readonly
    }, null, 8, ["modelValue", "type", "step", "counter", "label", "hint", "rules", "readonly"]));
  }
}), gn = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), { input: n, kind: s, label: a, hint: o, rules: u } = fe(() => t.field, l, () => t.messages);
    return (i, y) => (h(), T(r(nl), {
      modelValue: r(n),
      "onUpdate:modelValue": y[0] || (y[0] = (b) => H(n) ? n.value = b : null),
      class: Ce({ "model-json-field": r(s) !== "longText" }),
      label: r(a),
      hint: r(o),
      rules: r(u),
      readonly: e.readonly,
      "auto-grow": "",
      rows: "3"
    }, null, 8, ["modelValue", "class", "label", "hint", "rules", "readonly"]));
  }
}), Ue = /* @__PURE__ */ ue(gn, [["__scopeId", "data-v-9ba3dee9"]]), bn = ["aria-multiselectable"], hn = ["aria-level", "aria-expanded", "aria-selected"], $n = ["aria-label", "onClick"], kn = {
  key: 1,
  class: "tree-select-toggle"
}, Vn = ["disabled", "onClick"], xn = { class: "tree-select-title" }, Sn = {
  key: 3,
  class: "tree-select-label"
}, Tn = ["checked", "disabled", "onChange"], Mn = { class: "tree-select-title" }, wn = {
  key: 4,
  class: "tree-select-count text-medium-emphasis text-caption"
}, On = {
  key: 1,
  class: "pa-4 text-medium-emphasis"
}, Fn = /* @__PURE__ */ j({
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
    return (n, s) => e.state.tree.value.length > 0 ? (h(), F("div", {
      key: 0,
      class: "tree-select-items py-1",
      role: "tree",
      "aria-multiselectable": !e.single
    }, [
      (h(!0), F(J, null, _(e.state.rows.value, (a) => (h(), F("div", {
        key: a.node.value,
        class: Ce(["tree-select-row", { "tree-select-chosen": e.single && e.selected.has(a.node.value), "tree-select-disabled": a.node.disabled }]),
        role: "treeitem",
        "aria-level": a.depth + 1,
        "aria-expanded": a.branch ? a.open : void 0,
        "aria-selected": e.selected.has(a.node.value),
        style: Zt({ paddingInlineStart: `${a.depth * 20 + 4}px` })
      }, [
        a.branch ? (h(), F("button", {
          key: 0,
          type: "button",
          class: "tree-select-toggle",
          "aria-label": a.open ? e.texts.collapse : e.texts.expand,
          onClick: (o) => e.state.toggleOpen(a.node.value)
        }, [
          x(r(al), {
            icon: a.open ? "mdi-menu-down" : "mdi-menu-right",
            size: "20"
          }, null, 8, ["icon"])
        ], 8, $n)) : (h(), F("span", kn)),
        e.single ? (h(), F("button", {
          key: 2,
          type: "button",
          class: "tree-select-label",
          disabled: a.node.disabled,
          onClick: (o) => l("toggle", a.node.value, !0)
        }, [
          z("span", xn, A(a.node.title), 1)
        ], 8, Vn)) : (h(), F("label", Sn, [
          z("input", {
            type: "checkbox",
            checked: e.selected.has(a.node.value),
            disabled: a.node.disabled,
            onChange: (o) => l("toggle", a.node.value, o.target.checked)
          }, null, 40, Tn),
          z("span", Mn, A(a.node.title), 1)
        ])),
        a.node.count !== void 0 ? (h(), F("span", wn, A(a.node.count), 1)) : U("", !0)
      ], 14, hn))), 128))
    ], 8, bn)) : e.empty ? (h(), F("div", On, A(e.texts.noItems), 1)) : U("", !0);
  }
}), qt = /* @__PURE__ */ ue(Fn, [["__scopeId", "data-v-093b731e"]]);
function zt(e, t) {
  const l = R(""), n = Tt(/* @__PURE__ */ new Set()), s = v(() => Rt(e()));
  return q(s, (a, o) => {
    a.length > 0 && !o?.length && (n.value = new Set(kt(a, t())));
  }, { immediate: !0 }), {
    tree: s,
    rows: v(() => zl(s.value, n.value, l.value ?? "")),
    search: l,
    toggleOpen(a) {
      const o = new Set(n.value);
      o.delete(a) || o.add(a), n.value = o;
    },
    reveal() {
      n.value = /* @__PURE__ */ new Set([...n.value, ...kt(s.value, t(), 0)]);
    }
  };
}
const Nn = /* @__PURE__ */ Symbol("vuetify-bridge tree texts");
function Yt(e = () => {
}) {
  const t = te(Nn, void 0);
  return v(() => ({ ...Jl, ...r(t), ...e() }));
}
const An = { class: "pa-2 pb-0" }, En = { class: "overflow-y-auto flex-grow-1" }, Cn = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = lt(), s = en(), a = Yt(), o = v(() => Le(t.field)), u = v(() => o.value !== void 0 ? n?.tree?.(o.value) : void 0), i = v(() => ie(t.field, t.messages)), y = v(() => Se(t.field)), b = Tt([]), d = R(!1), m = R(null), c = R(!1), p = R(), f = R(), $ = (w) => w != null && w !== "", g = v(() => {
      if (s === void 0 || o.value === void 0 || s.model().metadata.name !== o.value.ref || u.value?.parentField !== t.field.name) return;
      const w = s.record.value[o.value.field];
      return $(w) ? w : void 0;
    }), k = v(() => {
      if (g.value === void 0) return b.value;
      const w = Yl(Rt(b.value), g.value);
      return b.value.map((N) => w.has(N.value) ? { ...N, disabled: !0 } : N);
    }), M = v(() => new Set($(l.value) ? [l.value] : [])), Q = zt(() => k.value, () => M.value), G = Q.search, K = R(), W = v(() => $(l.value) ? (b.value.find((N) => N.value === l.value) ?? (K.value?.value === l.value ? K.value : void 0))?.title ?? "" : "");
    q([l, o], async () => {
      const w = l.value;
      if (!$(w) || W.value !== "" || n === void 0 || o.value === void 0) return;
      const N = await n.get(o.value, w).catch(() => {
      });
      l.value === w && (K.value = { value: w, title: N?.title ?? `#${w}` });
    }, { immediate: !0 });
    let se = 0;
    async function Te() {
      if (u.value === void 0) return;
      const w = ++se;
      d.value = !0, m.value = null;
      try {
        const N = await u.value.load();
        if (w !== se) return;
        b.value = N, await Ht(), Q.reveal();
      } catch (N) {
        w === se && (m.value = N instanceof Error ? N.message : String(N));
      } finally {
        w === se && (d.value = !1);
      }
    }
    q(() => o.value?.ref, () => {
      b.value = [];
    });
    function ve() {
      t.readonly || c.value || (G.value = "", c.value = !0, Te());
    }
    function Ie(w) {
      l.value = w, c.value = !1, p.value?.focus();
    }
    function je(w) {
      ["Enter", " ", "ArrowDown"].includes(w.key) && (w.preventDefault(), ve());
    }
    return (w, N) => (h(), F(J, null, [
      x(r(re), X(w.$attrs, {
        ref_key: "input",
        ref: p,
        "model-value": W.value,
        "validation-value": l.value ?? null,
        label: r(I)(e.field),
        hint: e.field.description,
        rules: i.value,
        readonly: "",
        clearable: !y.value && !e.readonly,
        "append-inner-icon": e.readonly ? void 0 : "$dropdown",
        role: "combobox",
        "aria-haspopup": "tree",
        "aria-expanded": c.value,
        class: ["model-tree-field", { "model-tree-field-editable": !e.readonly }],
        "onClick:control": ve,
        "onClick:appendInner": ve,
        "onClick:clear": N[0] || (N[0] = (oe) => l.value = null),
        onKeydown: je
      }), null, 16, ["model-value", "validation-value", "label", "hint", "rules", "clearable", "append-inner-icon", "aria-expanded", "class"]),
      x(r(Ot), {
        modelValue: c.value,
        "onUpdate:modelValue": N[2] || (N[2] = (oe) => c.value = oe),
        target: p.value,
        "open-on-click": !1,
        "close-on-content-click": !1,
        location: "bottom start",
        onAfterEnter: N[3] || (N[3] = (oe) => f.value?.focus())
      }, {
        default: V(() => [
          x(r(he), {
            "min-width": "300",
            "max-width": "560",
            "max-height": "420",
            class: "d-flex flex-column"
          }, {
            default: V(() => [
              z("div", An, [
                x(r(re), {
                  ref_key: "searchInput",
                  ref: f,
                  modelValue: r(G),
                  "onUpdate:modelValue": N[1] || (N[1] = (oe) => H(G) ? G.value = oe : null),
                  placeholder: r(a).search,
                  "aria-label": r(a).search,
                  "prepend-inner-icon": "mdi-magnify",
                  density: "compact",
                  variant: "outlined",
                  "hide-details": "",
                  clearable: ""
                }, null, 8, ["modelValue", "placeholder", "aria-label"])
              ]),
              x(r(Ft), {
                active: d.value,
                indeterminate: "",
                height: "2"
              }, null, 8, ["active"]),
              z("div", En, [
                m.value ? (h(), T(r(Ze), {
                  key: 0,
                  type: "error",
                  variant: "tonal",
                  density: "compact",
                  class: "ma-2"
                }, {
                  default: V(() => [
                    D(A(m.value), 1)
                  ]),
                  _: 1
                })) : U("", !0),
                x(qt, {
                  single: "",
                  state: r(Q),
                  selected: M.value,
                  texts: r(a),
                  empty: !d.value && !m.value,
                  onToggle: Ie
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
}), Ln = /* @__PURE__ */ ue(Cn, [["__scopeId", "data-v-eb7f7c7c"]]), Jt = /* @__PURE__ */ j({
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
      integer: de,
      number: de,
      text: de,
      date: de,
      time: de,
      datetime: de,
      longText: Ue,
      json: Ue,
      boolean: Zl,
      enum: De,
      multiEnum: De,
      tags: De,
      object: nn,
      objectList: sn,
      range: fn
    }, s = Pt(() => t.models), a = lt(), o = v(() => B(t.field)), u = v(() => {
      const y = $l(t.field);
      return y !== void 0 ? s.value(y) : void 0;
    }), i = v(() => {
      const y = Le(t.field);
      if (a !== void 0 && y !== void 0)
        return a.tree?.(y) !== void 0 ? Ln : vn;
      if (o.value !== "unsupported")
        return (o.value === "object" || o.value === "objectList") && u.value === void 0 ? Ue : n[o.value];
    });
    return (y, b) => i.value === void 0 ? (h(), T(r(re), {
      key: 0,
      "model-value": r(Ve)(e.field, l.value),
      label: r(I)(e.field),
      hint: e.field.description,
      readonly: ""
    }, null, 8, ["model-value", "label", "hint"])) : u.value !== void 0 ? (h(), T(me(i.value), {
      key: 1,
      modelValue: l.value,
      "onUpdate:modelValue": b[0] || (b[0] = (d) => l.value = d),
      field: e.field,
      model: u.value,
      mode: e.mode,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "model", "mode", "readonly", "messages"])) : (h(), T(me(i.value), {
      key: 2,
      modelValue: l.value,
      "onUpdate:modelValue": b[1] || (b[1] = (d) => l.value = d),
      field: e.field,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "readonly", "messages"]));
  }
}), In = {
  key: 1,
  class: "d-flex ga-2"
}, ea = /* @__PURE__ */ j({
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
    Pt(() => n.models);
    const o = Xl(() => n.components), u = Je(), i = v(() => Object.keys(u).filter((f) => f.startsWith("field."))), y = v(() => Ut(n.model)), b = v(() => ({
      submit: c,
      cancel: p,
      validate: m,
      mode: n.mode,
      record: s.value,
      submitText: n.submitText ?? y.value.submitText ?? "Save",
      cancelText: n.cancelText ?? y.value.cancelText ?? "Cancel"
    })), d = R();
    async function m() {
      return (await d.value?.validate())?.valid ?? !1;
    }
    async function c() {
      await m() && a("submit", s.value);
    }
    function p() {
      a("cancel");
    }
    return q(() => n.mode, (f) => {
      f === "create" && (s.value = { ...Xe(n.model), ...s.value });
    }, { immediate: !0 }), t({
      validate: m,
      resetValidation: () => d.value?.resetValidation()
    }), (f, $) => (h(), T(r(sl), {
      ref_key: "form",
      ref: d,
      onSubmit: Xt(c, ["prevent"])
    }, {
      default: V(() => [
        x(at, {
          modelValue: s.value,
          "onUpdate:modelValue": $[0] || ($[0] = (g) => s.value = g),
          model: e.model,
          mode: e.mode,
          fields: e.fields,
          exclude: e.exclude,
          messages: e.messages
        }, Ge({ _: 2 }, [
          r(u).default ? {
            name: "default",
            fn: V((g) => [
              ce(f.$slots, "default", ye(Re(g)))
            ]),
            key: "0"
          } : void 0,
          _(i.value, (g) => ({
            name: g,
            fn: V((k) => [
              ce(f.$slots, g, ye(Re(k)))
            ])
          }))
        ]), 1032, ["modelValue", "model", "mode", "fields", "exclude", "messages"]),
        e.mode !== "view" ? ce(f.$slots, "actions", ye(X({ key: 0 }, b.value)), () => [
          e.hideActions ? U("", !0) : (h(), F(J, { key: 0 }, [
            y.value.actions !== void 0 ? (h(), T(me(r(o)(y.value.actions)), ye(X({ key: 0 }, b.value)), null, 16)) : (h(), F("div", In, [
              x(r(ol)),
              x(r(Y), {
                variant: "text",
                onClick: p
              }, {
                default: V(() => [
                  D(A(b.value.cancelText), 1)
                ]),
                _: 1
              }),
              x(r(Y), {
                type: "submit",
                color: "primary"
              }, {
                default: V(() => [
                  D(A(b.value.submitText), 1)
                ]),
                _: 1
              })
            ]))
          ], 64))
        ]) : U("", !0)
      ]),
      _: 3
    }, 512));
  }
}), jn = ["aria-label"], Dn = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = R(""), s = R(""), a = v(() => {
      if (!n.value || n.value < "1000") return null;
      if (!s.value) return n.value;
      const o = ke(t.field, `${n.value}T${s.value}`);
      return o.ok ? o.value : null;
    });
    return q(l, (o) => {
      if ((o ?? null) === a.value) return;
      const u = Lt(o) ? o : String(qe(t.field, o));
      n.value = u.slice(0, 10), s.value = u.slice(11).replace(/^(\d\d:\d\d):00$/, "$1");
    }, { immediate: !0 }), q(a, (o) => {
      o !== (l.value ?? null) && (l.value = o);
    }), (o, u) => (h(), F("div", {
      class: Ce(["model-date-time-filter", o.$attrs.class]),
      role: "group",
      "aria-label": r(I)(e.field)
    }, [
      x(r(re), X({ ...o.$attrs, class: void 0 }, {
        modelValue: n.value,
        "onUpdate:modelValue": u[0] || (u[0] = (i) => n.value = i),
        type: "date",
        max: "9999-12-31",
        label: r(I)(e.field)
      }), null, 16, ["modelValue", "label"]),
      x(r(re), X({ ...o.$attrs, class: void 0 }, {
        modelValue: s.value,
        "onUpdate:modelValue": u[1] || (u[1] = (i) => s.value = i),
        type: "time",
        label: e.timeLabel,
        disabled: !n.value,
        class: "model-date-time-filter-time"
      }), null, 16, ["modelValue", "label", "disabled"])
    ], 10, jn));
  }
}), Un = /* @__PURE__ */ ue(Dn, [["__scopeId", "data-v-828a115b"]]), Rn = /* @__PURE__ */ Symbol("vuetify-bridge list texts");
function Pn(e) {
  const t = te(Rn, void 0);
  return v(() => Cl(r(t), e()));
}
const Bn = { class: "model-table-filters d-flex flex-wrap align-center ga-3" }, Kn = {
  key: 0,
  class: "d-flex align-center"
}, qn = /* @__PURE__ */ j({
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
    const t = e, l = Pn(() => t.texts), n = E(e, "filters"), s = E(e, "sort"), a = v(() => t.filterOptions.filter((p) => p.input === "value")), o = (p) => B(Fe(t.model, p)) === "datetime", u = v(() => t.filterOptions.filter((p) => p.input === "switch")), i = v(() => t.filterOptions.some((p) => tt(p, n.value[p.name])));
    function y(p, f) {
      const $ = { ...n.value };
      f == null || f === "" || f === !1 ? delete $[p] : $[p] = f, n.value = $;
    }
    const b = v(() => t.sortOptions.find((p) => p.key === s.value[0]?.key)), d = v(() => t.sortOptions.map((p) => ({ title: Il(t.model, p, l.value), value: p.key })));
    function m(p) {
      const f = t.sortOptions.find(($) => $.key === p);
      s.value = f !== void 0 ? [{ key: f.key, order: f.directions[0] }] : [];
    }
    function c() {
      const [p, ...f] = s.value;
      s.value = [{ key: p.key, order: p.order === "asc" ? "desc" : "asc" }, ...f];
    }
    return (p, f) => (h(), F("div", Bn, [
      (h(!0), F(J, null, _(a.value, ($) => (h(), F(J, {
        key: $.name
      }, [
        o($) ? (h(), T(Un, {
          key: 0,
          field: r(Fe)(e.model, $, r(l)),
          "time-label": r(l).time,
          "model-value": n.value[$.name] ?? null,
          class: "model-table-filter model-table-filter-wide",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": (g) => y($.name, g)
        }, null, 8, ["field", "time-label", "model-value", "onUpdate:modelValue"])) : (h(), T(Jt, {
          key: 1,
          field: r(Fe)(e.model, $, r(l)),
          "model-value": n.value[$.name] ?? null,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": (g) => y($.name, g)
        }, null, 8, ["field", "model-value", "onUpdate:modelValue"]))
      ], 64))), 128)),
      (h(!0), F(J, null, _(u.value, ($) => (h(), T(r(We), {
        key: $.name,
        label: r(Dt)(e.model, $, r(l)),
        "model-value": n.value[$.name] === !0,
        class: "flex-grow-0",
        density: "compact",
        "hide-details": "",
        "onUpdate:modelValue": (g) => y($.name, g === !0)
      }, null, 8, ["label", "model-value", "onUpdate:modelValue"]))), 128)),
      e.sortOptions.length > 0 ? (h(), F("div", Kn, [
        x(r(wt), {
          "model-value": b.value?.key ?? null,
          items: d.value,
          label: r(l).sortBy,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": m
        }, null, 8, ["model-value", "items", "label"]),
        b.value !== void 0 && b.value.directions.length > 1 ? (h(), T(r(Y), {
          key: 0,
          icon: s.value[0].order === "asc" ? "$sortAsc" : "$sortDesc",
          "aria-label": s.value[0].order === "asc" ? r(l).ascending : r(l).descending,
          variant: "text",
          size: "small",
          onClick: c
        }, null, 8, ["icon", "aria-label"])) : U("", !0)
      ])) : U("", !0),
      i.value ? (h(), T(r(Y), {
        key: 1,
        variant: "text",
        size: "small",
        onClick: f[0] || (f[0] = ($) => n.value = {})
      }, {
        default: V(() => [
          D(A(r(l).clearFilters), 1)
        ]),
        _: 1
      })) : U("", !0)
    ]));
  }
}), zn = /* @__PURE__ */ ue(qn, [["__scopeId", "data-v-e5750ae5"]]), Yn = { class: "model-table" }, ta = /* @__PURE__ */ j({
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
    const l = e, n = E(e, "filters"), s = E(e, "sort"), a = E(e, "page"), o = E(e, "itemsPerPage"), u = t, i = Je(), y = /* @__PURE__ */ new Set(["integer", "number"]), b = /* @__PURE__ */ new Set(["json", "object", "objectList", "tags", "multiEnum", "range", "unsupported"]), d = v(() => Ct(l.model, l.fields, l.exclude)), m = v(() => Ll(l.model)), c = v(() => l.itemsLength !== void 0), p = v(() => m.value ? jt(l.model) : []), f = v(() => m.value ? et(l.model) : []), $ = v(() => new Set(p.value.map((S) => S.field).filter(Boolean))), g = v(() => new Set(d.value.map((S) => S.name))), k = (S) => p.value.find((O) => O.key === S) ?? p.value.find((O) => O.field === S), M = v(() => p.value.filter((S) => S.field === void 0 || !g.value.has(S.field) ? !0 : S.key !== k(S.field)?.key)), Q = v(() => d.value.map((S) => {
      const O = B(S);
      return {
        title: I(S),
        key: S.name,
        align: y.has(O) ? "end" : "start",
        sortable: m.value ? $.value.has(S.name) : !b.has(O)
      };
    }));
    function G(S, O) {
      return O === void 0 ? S.directions[0] : O === S.directions[0] ? S.directions[1] : void 0;
    }
    const K = v({
      get: () => s.value.map((S) => {
        const O = Ae(l.model, S.key)?.field;
        return O !== void 0 && g.value.has(O) ? { key: O, order: S.order } : S;
      }),
      set: (S) => {
        const O = K.value, C = (P) => s.value.find((Z) => Ae(l.model, Z.key)?.field === P), ne = S.flatMap((P) => {
          const Z = k(P.key);
          if (Z === void 0) return [P];
          const ae = C(P.key);
          if (ae !== void 0 && O.some((ot) => ot.key === P.key && ot.order === P.order)) return [ae];
          const st = G(Z, ae?.order);
          return st === void 0 ? [] : [{ key: P.key, order: st }];
        });
        if (!S.some((P) => !O.some((Z) => Z.key === P.key)))
          for (const P of O.filter((Z) => !S.some((ae) => ae.key === Z.key))) {
            const Z = k(P.key), ae = Z !== void 0 ? G(Z, C(P.key)?.order) : void 0;
            ae !== void 0 && ne.push({ key: P.key, order: ae });
          }
        s.value = ne;
      }
    }), W = v(() => ({ functions: l.functions, predicates: l.predicates })), se = v(() => Rl(l.model, l.items, n.value, W.value)), Te = v(() => Pl(l.model, se.value, s.value, W.value)), ve = v(() => o.value <= 0 ? Te.value : Te.value.slice((a.value - 1) * o.value, a.value * o.value)), Ie = v(() => !m.value || c.value ? l.items : ve.value), je = v(() => m.value && !c.value ? se.value.length : l.itemsLength);
    q(n, () => {
      a.value = 1;
    }, { deep: !0 }), q([m, c, s, n, a, o], () => {
      m.value && c.value && u("update:query", Kl(l.model, { sort: s.value, filters: n.value, page: a.value, itemsPerPage: o.value }));
    }, { immediate: !0, deep: !0 });
    const w = v(() => l.itemKey ?? Vl(l.model) ?? "id"), N = v(() => new Set(d.value.map((S) => `item.${S.name}`))), oe = v(() => Object.keys(i).filter((S) => !N.value.has(S)));
    return (S, O) => (h(), F("div", Yn, [
      m.value && e.filterBar && (f.value.length > 0 || M.value.length > 0) ? (h(), T(zn, {
        key: 0,
        filters: n.value,
        "onUpdate:filters": O[0] || (O[0] = (C) => n.value = C),
        sort: s.value,
        "onUpdate:sort": O[1] || (O[1] = (C) => s.value = C),
        model: e.model,
        "filter-options": f.value,
        "sort-options": M.value,
        texts: e.texts,
        class: "mb-2"
      }, null, 8, ["filters", "sort", "model", "filter-options", "sort-options", "texts"])) : U("", !0),
      (h(), T(me(m.value || e.itemsLength !== void 0 ? r(rl) : r(il)), X(S.$attrs, {
        page: a.value,
        "onUpdate:page": O[2] || (O[2] = (C) => a.value = C),
        "items-per-page": o.value,
        "onUpdate:itemsPerPage": O[3] || (O[3] = (C) => o.value = C),
        headers: Q.value,
        items: Ie.value,
        "item-value": w.value,
        "items-length": je.value
      }, Qt(m.value ? { "update:sortBy": (C) => {
        K.value = C;
      } } : {}), {
        "sort-by": m.value ? K.value : void 0
      }), Ge({ _: 2 }, [
        _(d.value, (C) => ({
          name: `item.${C.name}`,
          fn: V((ne) => [
            ce(S.$slots, `item.${C.name}`, X(ne, {
              field: C,
              formatted: r(Ve)(C, ne.value, e.locale)
            }), () => [
              D(A(r(Ve)(C, ne.value, e.locale)), 1)
            ])
          ])
        })),
        _(oe.value, (C) => ({
          name: C,
          fn: V((ne) => [
            ce(S.$slots, C, ye(Re(ne ?? {})))
          ])
        }))
      ]), 1040, ["page", "items-per-page", "headers", "items", "item-value", "items-length", "sort-by"]))
    ]));
  }
}), Jn = { class: "pa-2 pb-0" }, Gn = { class: "overflow-y-auto flex-grow-1" }, Wn = { class: "d-flex justify-end pa-1" }, Zn = /* @__PURE__ */ j({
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
    const t = e, l = E(e, "modelValue"), n = E(e, "open"), s = Yt(() => t.texts), a = v(() => new Set(l.value)), o = zt(() => t.items, () => a.value), u = o.search, i = v(() => new Map(t.items.map((c) => [c.value, c.title]))), y = v(() => l.value.filter((c) => !i.value.has(c))), b = (c) => i.value.get(c) ?? t.titles?.get(c), d = v(() => {
      const c = l.value;
      return c.length === 0 ? t.label : (c.length === 1 ? b(c[0]) : void 0) ?? `${t.label}: ${c.length}`;
    });
    function m(c, p) {
      const f = l.value.filter(($) => $ !== c);
      p && f.push(c), l.value = f;
    }
    return (c, p) => (h(), T(r(Ot), {
      modelValue: n.value,
      "onUpdate:modelValue": p[2] || (p[2] = (f) => n.value = f),
      "close-on-content-click": !1
    }, {
      activator: V(({ props: f }) => [
        x(r(Y), X({
          "append-icon": "mdi-menu-down",
          variant: "outlined",
          density: "compact",
          height: "40"
        }, X(f, c.$attrs), { class: "tree-select" }), {
          default: V(() => [
            D(A(d.value), 1)
          ]),
          _: 1
        }, 16)
      ]),
      default: V(() => [
        x(r(he), {
          width: "400",
          "max-height": "520",
          class: "d-flex flex-column"
        }, {
          default: V(() => [
            z("div", Jn, [
              x(r(re), {
                modelValue: r(u),
                "onUpdate:modelValue": p[0] || (p[0] = (f) => H(u) ? u.value = f : null),
                placeholder: r(s).search,
                "prepend-inner-icon": "mdi-magnify",
                density: "compact",
                variant: "outlined",
                "hide-details": "",
                clearable: ""
              }, null, 8, ["modelValue", "placeholder"])
            ]),
            x(r(Ft), {
              active: e.loading,
              indeterminate: "",
              height: "2"
            }, null, 8, ["active"]),
            z("div", Gn, [
              e.error ? (h(), T(r(Ze), {
                key: 0,
                type: "error",
                variant: "tonal",
                density: "compact",
                class: "ma-2"
              }, {
                default: V(() => [
                  D(A(e.error), 1)
                ]),
                _: 1
              })) : U("", !0),
              y.value.length > 0 ? (h(), T(r(ul), {
                key: 1,
                density: "compact",
                class: "py-0"
              }, {
                default: V(() => [
                  x(r(dl), null, {
                    default: V(() => [
                      D(A(r(s).selectedNotListed), 1)
                    ]),
                    _: 1
                  }),
                  (h(!0), F(J, null, _(y.value, (f) => (h(), T(r(cl), {
                    key: f,
                    density: "compact"
                  }, {
                    default: V(() => [
                      x(r(We), {
                        "model-value": !0,
                        label: b(f) ?? `#${f}`,
                        density: "compact",
                        "hide-details": "",
                        "onUpdate:modelValue": ($) => m(f, !1)
                      }, null, 8, ["label", "onUpdate:modelValue"])
                    ]),
                    _: 2
                  }, 1024))), 128)),
                  x(r(dt))
                ]),
                _: 1
              })) : U("", !0),
              x(qt, {
                state: r(o),
                selected: a.value,
                texts: r(s),
                empty: !e.loading && !e.error,
                onToggle: m
              }, null, 8, ["state", "selected", "texts", "empty"])
            ]),
            l.value.length > 0 ? (h(), F(J, { key: 0 }, [
              x(r(dt)),
              z("div", Wn, [
                x(r(Y), {
                  variant: "text",
                  size: "small",
                  onClick: p[1] || (p[1] = (f) => l.value = [])
                }, {
                  default: V(() => [
                    D(A(r(s).clear), 1)
                  ]),
                  _: 1
                })
              ])
            ], 64)) : U("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}), la = /* @__PURE__ */ ue(Zn, [["__scopeId", "data-v-129f9f79"]]);
export {
  yn as EnumTitlesKey,
  ze as FormComponentsKey,
  Nt as INTEGER_RANGES,
  Rn as ListTextsKey,
  Zl as ModelBooleanField,
  Jt as ModelField,
  at as ModelFields,
  ea as ModelForm,
  ln as ModelFormField,
  Hl as ModelInputControl,
  nn as ModelObjectField,
  sn as ModelObjectListField,
  fn as ModelRangeField,
  vn as ModelReferenceField,
  De as ModelSelectField,
  ta as ModelTable,
  zn as ModelTableFilters,
  de as ModelTextField,
  Ue as ModelTextareaField,
  Ln as ModelTreeField,
  Vt as ModelsKey,
  Wl as ReferencesKey,
  la as TreeSelect,
  Nn as TreeTextsKey,
  Yl as branchValues,
  Rt as buildTree,
  El as defaultListTexts,
  vt as defaultMessages,
  Jl as defaultTreeTexts,
  Xe as emptyRecord,
  He as enumValues,
  le as fieldConstraints,
  B as fieldKind,
  I as fieldLabel,
  ie as fieldRules,
  Fe as filterField,
  Dt as filterLabel,
  Rl as filterRows,
  Le as foreignKeyOf,
  ql as formField,
  Ut as formOf,
  Ee as formOptions,
  Ve as formatValue,
  ke as fromInput,
  Ll as hasListOptions,
  At as humanize,
  kt as initiallyOpened,
  Ol as inputRules,
  Lt as isDateAlone,
  kl as isEditable,
  ee as isEmpty,
  tt as isFilterOn,
  Se as isRequired,
  Et as isVisible,
  et as listFilterOptions,
  Kl as listQuery,
  jt as listSortOptions,
  Vl as primaryKeyField,
  $e as rangeBound,
  Nl as recordErrors,
  $l as referencedModel,
  Cl as resolveListTexts,
  Qe as resolveMessages,
  Ct as selectFields,
  Il as sortLabel,
  Ae as sortOptionOf,
  Bl as sortParameter,
  Pl as sortRows,
  qe as toInput,
  ht as toResolver,
  pn as useEnumTitle,
  fe as useFieldInput,
  Ql as useFormComponents,
  tn as useFormFields,
  Pn as useListTexts,
  Pt as useModels,
  lt as useReferences,
  Yt as useTreeTexts,
  zl as visibleRows
};

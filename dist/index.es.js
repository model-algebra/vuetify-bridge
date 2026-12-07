import { inject as _, computed as f, isRef as q, provide as be, ref as X, watch as J, defineComponent as j, mergeModels as N, useModel as F, createBlock as V, openBlock as g, unref as o, resolveDynamicComponent as G, h as te, useSlots as he, createElementBlock as C, Fragment as K, renderSlot as Y, createVNode as M, withCtx as $, renderList as P, createTextVNode as E, toDisplayString as A, createCommentVNode as I, createSlots as $e, normalizeClass as Vt, withModifiers as kt, normalizeProps as Z, guardReactiveProps as de, mergeProps as ne, toHandlers as St } from "vue";
import { VCheckbox as He, VRow as Mt, VCol as Tt, VAlert as xt, VInput as Ve, VCard as ce, VCardItem as me, VCardTitle as fe, VCardSubtitle as We, VBtn as L, VCardText as ve, VCombobox as Ot, VSelect as Xe, VTextField as Qe, VTextarea as Ft, VForm as Nt, VSpacer as wt, VDataTableServer as At, VDataTable as Et } from "vuetify/components";
import { sortOptions as jt, filterOptions as Ct } from "model-algebra-common";
const _e = /* @__PURE__ */ new Map([
  ["integer", void 0],
  ["INT16", [-32768, 32767]],
  ["INT32", [-2147483648, 2147483647]],
  ["INT64", void 0]
]), It = /* @__PURE__ */ new Set(["number", "FLOAT32", "FLOAT64", "DECIMAL"]), Dt = /* @__PURE__ */ new Set(["string", "STRING", "UUID", "DURATION"]), Lt = /* @__PURE__ */ new Set(["DATETIME", "TIMESTAMP", "TIMESTAMP_TZ"]), Ut = /* @__PURE__ */ new Set(["JSON", "UNION", "object", "array"]);
function R(e) {
  const t = e.constraints;
  return t == null ? {} : Array.isArray(t) ? Object.fromEntries(t.map((n) => [n.name, n.value])) : t;
}
function ke(e) {
  const t = R(e).enum;
  if (Array.isArray(t)) return t;
  const n = e.type === "ARRAY" ? e.parameters?.items : e, l = n?.type === "ENUM" ? n.parameters?.values : void 0;
  return Array.isArray(l) ? l : void 0;
}
function re(e) {
  const t = e.type;
  return _e.has(t) ? "integer" : It.has(t) ? "number" : Dt.has(t) ? "text" : t === "TEXT" ? "longText" : t === "boolean" || t === "BOOLEAN" ? "boolean" : t === "ENUM" ? "enum" : t === "date" || t === "DATE" ? "date" : t === "TIME" ? "time" : Lt.has(t) ? "datetime" : t === "OBJECT" ? "object" : Ut.has(t) ? "json" : "unsupported";
}
function U(e) {
  if (e.type === "ARRAY") {
    if (ke(e) !== void 0) return "multiEnum";
    const t = e.parameters?.items, n = t !== void 0 ? re(t) : "json";
    return n === "text" ? "tags" : n === "object" ? "objectList" : "json";
  }
  return R(e).enum !== void 0 && re(e) === "text" ? "enum" : re(e);
}
function Pt(e) {
  const t = e.type === "ARRAY" ? e.parameters?.items : e, n = t?.type === "OBJECT" ? t.parameters?.ref : void 0;
  return typeof n == "string" ? n : void 0;
}
function D(e) {
  return e.label ?? et(e.name);
}
function et(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((n) => n.length > 0).map((n, l) => {
    const s = n.length > 1 && n === n.toUpperCase() ? n : n.toLowerCase();
    return l === 0 ? s[0].toUpperCase() + s.slice(1) : s;
  }).join(" ");
}
function Se(e) {
  const t = R(e);
  return t.nullable === !1 || t.required === !0;
}
function tt(e, t) {
  return !(t === "create" && R(e).identity !== void 0);
}
function Rt(e, t) {
  if (t === "view" || U(e) === "unsupported") return !1;
  const n = R(e);
  return n.identity === "always" ? !1 : !(t === "edit" && (n.primaryKey === !0 || n.identity !== void 0));
}
function nt(e, t, n = []) {
  const l = new Map(e.fields.map((a) => [a.name, a]));
  return (t === void 0 ? e.fields : t.map((a) => {
    const r = l.get(a);
    if (r === void 0)
      throw new Error(`Model ${e.metadata.name} has no field ${a}`);
    return r;
  })).filter((a) => !n.includes(a.name));
}
function Bt(e) {
  const t = e.fields.find((l) => R(l).primaryKey === !0);
  if (t !== void 0) return t.name;
  const n = e.constraints?.find((l) => l.type === "primaryKey");
  return n?.fields?.length === 1 ? n.fields[0] : void 0;
}
function Me(e) {
  return Object.fromEntries(e.fields.map((t) => {
    const n = R(t).default, l = n !== null && typeof n == "object" && "value" in n ? n.value : null;
    return [t.name, l];
  }));
}
const H = (e, t = 2) => String(e).padStart(t, "0"), De = (e) => `${e.getFullYear()}-${H(e.getMonth() + 1)}-${H(e.getDate())}`, Le = (e) => `${H(e.getHours())}:${H(e.getMinutes())}:${H(e.getSeconds())}`;
function Ue(e) {
  if (e instanceof Date) return e;
  if (typeof e == "string" && /(Z|[+-]\d\d:?\d\d)$/.test(e)) return new Date(e);
}
function Q(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function Pe(e, t) {
  const n = U(e);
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
      const l = Ue(t);
      return l !== void 0 ? De(l) : String(t).slice(0, 10);
    }
    case "time":
      return t instanceof Date ? Le(t) : String(t);
    case "datetime": {
      const l = Ue(t);
      return l !== void 0 ? `${De(l)}T${Le(l)}` : String(t).replace(" ", "T").slice(0, 19);
    }
    case "json":
    case "object":
    case "objectList":
      return JSON.stringify(t, null, 2);
    default:
      return String(t);
  }
}
function ye(e, t) {
  const n = U(e);
  if (n === "multiEnum" || n === "tags")
    return { ok: !0, value: Array.isArray(t) ? t : [] };
  if (Q(t)) return { ok: !0, value: null };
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
const Kt = {
  "=": "equal to",
  "!=": "different from",
  "<": "less than",
  "<=": "at most",
  ">": "greater than",
  ">=": "at least"
}, Re = {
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
  check: (e, t, n) => `${e} must be ${Kt[t]} ${n}`
};
function Te(e) {
  return e === void 0 ? Re : { ...Re, ...e };
}
const qt = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, zt = /^-?P(?!$)(\d+(\.\d+)?Y)?(\d+(\.\d+)?M)?(\d+(\.\d+)?W)?(\d+(\.\d+)?D)?(T(?=\d)(\d+(\.\d+)?H)?(\d+(\.\d+)?M)?(\d+(\.\d+)?S)?)?$/;
function Yt(e) {
  const [t, n] = String(e).split("e"), l = t.split(".")[1]?.length ?? 0;
  return Math.max(0, l - Number(n ?? 0));
}
const Jt = (e) => e instanceof Date ? !Number.isNaN(e.getTime()) : !Number.isNaN(new Date(String(e)).getTime());
function xe(e, t) {
  const n = Te(t), l = D(e), s = U(e), a = R(e), r = e.parameters ?? {}, c = [], i = (u, d) => c.push((y) => u(y) || d);
  if ((s === "integer" || s === "number") && i((u) => typeof u == "number" && Number.isFinite(u), n.number(l)), s === "integer") {
    i((d) => Number.isInteger(d), n.integer(l));
    const u = _e.get(e.type);
    u !== void 0 && (i((d) => d >= u[0], n.min(l, u[0])), i((d) => d <= u[1], n.max(l, u[1])));
  }
  if (e.type === "DECIMAL" && typeof r.scale == "number" && i((u) => Yt(u) <= r.scale, n.decimals(l, r.scale)), typeof a.min == "number" && i((u) => u >= a.min, n.min(l, a.min)), typeof a.max == "number" && i((u) => u <= a.max, n.max(l, a.max)), e.type === "STRING" && typeof r.length == "number" && i((u) => String(u).length <= r.length, n.maxLength(l, r.length)), e.type === "UUID" && i((u) => qt.test(String(u)), n.uuid(l)), e.type === "DURATION" && i((u) => zt.test(String(u)), n.duration(l)), typeof a.regex == "string" && e.type !== "ARRAY") {
    const u = new RegExp(a.regex);
    i((d) => u.test(String(d)), n.pattern(l, a.regex));
  }
  const v = ke(e);
  v !== void 0 && i(
    (u) => Array.isArray(u) ? u.every((d) => v.includes(d)) : v.includes(u),
    n.oneOf(l, v)
  ), (s === "date" || s === "datetime") && i(Jt, n.date(l));
  const p = Se(e);
  return [(u) => {
    if (Q(u)) return p ? n.required(l) : !0;
    for (const d of c) {
      const y = d(u);
      if (y !== !0) return y;
    }
    return !0;
  }];
}
function Gt(e, t) {
  const n = Te(t), l = D(e), s = xe(e, t);
  return [(a) => {
    const r = ye(e, a);
    if (!r.ok) return n[r.error](l);
    for (const c of s) {
      const i = c(r.value);
      if (i !== !0) return i;
    }
    return !0;
  }];
}
const Be = (e) => e instanceof Date ? e.getTime() : e;
function Zt(e, t, n) {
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
function Ht(e, t, n) {
  const l = Te(n), s = new Map(e.fields.map((c) => [c.name, c])), a = (c) => {
    const i = s.get(c);
    return i !== void 0 ? D(i) : c;
  }, r = [];
  for (const c of e.constraints ?? []) {
    if (c.type !== "check" || c.rule === void 0) continue;
    const i = c.rule, v = t[i.field], p = i.otherField !== void 0 ? t[i.otherField] : i.value;
    if (!(Q(v) || Q(p)) && !Zt(i.op, Be(v), Be(p))) {
      const u = i.otherField !== void 0 ? a(i.otherField) : String(i.value);
      r.push(l.check(a(i.field), i.op, u));
    }
  }
  return r;
}
const Ke = 60;
function qe(e) {
  if (e instanceof Date) return e;
  const t = String(e), n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n !== null ? new Date(Number(n[1]), Number(n[2]) - 1, Number(n[3])) : new Date(t);
}
function pe(e, t, n) {
  if (t == null) return "";
  switch (U(e)) {
    case "integer":
    case "number": {
      if (typeof t != "number") return String(t);
      const l = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return new Intl.NumberFormat(n, typeof l == "number" ? { minimumFractionDigits: l, maximumFractionDigits: l } : { maximumFractionDigits: 20 }).format(t);
    }
    case "boolean":
      return t ? "Yes" : "No";
    case "date": {
      const l = qe(t);
      return Number.isNaN(l.getTime()) ? String(t) : l.toLocaleDateString(n);
    }
    case "datetime": {
      const l = qe(t);
      return Number.isNaN(l.getTime()) ? String(t) : l.toLocaleString(n);
    }
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t.join(", ") : String(t);
    case "json":
    case "object":
    case "objectList": {
      const l = JSON.stringify(t);
      return l.length > Ke ? `${l.slice(0, Ke - 1)}…` : l;
    }
    case "unsupported":
      return t instanceof Uint8Array ? `${t.length} bytes` : String(t);
    default:
      return String(t);
  }
}
function ze(e) {
  if (typeof e == "function") return e;
  const t = new Map(Array.isArray(e) ? e.map((n) => [n.metadata.name, n]) : Object.entries(e));
  return (n) => t.get(n);
}
const Wt = { "=": "=", "!=": "≠", "<": "<", "<=": "≤", ">": ">", ">=": "≥" }, Oe = (e) => {
  const t = et(e);
  return t.charAt(0).toLowerCase() + t.slice(1);
}, Xt = {
  sortBy: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  clearFilters: "Clear filters",
  name: Oe
};
function Qt(...e) {
  return Object.assign({}, Xt, ...e.filter((t) => t !== void 0));
}
const lt = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function _t(e) {
  return e.fields.some((t) => t.sortable !== void 0 || t.filterable !== void 0) || e.sortings !== void 0 || e.filters !== void 0;
}
const st = (e) => jt(e), Fe = (e) => Ct(e);
function le(e, t) {
  return e.fields.find((n) => n.name === t);
}
function en(e, t, n) {
  const l = n?.name ?? Oe;
  if (t.field === void 0) return lt(l(t.key));
  const s = D(le(e, t.field));
  return t.definitionName === "" ? s : `${s}: ${l(t.definitionName)}`;
}
function at(e, t, n) {
  const l = n?.name ?? Oe;
  if (t.scope === "model") return lt(l(t.name));
  const s = D(le(e, t.field)), a = t.definitionName !== "" ? `${s}: ${l(t.definitionName)}` : s;
  if (t.predicate !== void 0) return t.definitionName !== "" ? a : `${s}: ${l(t.predicate)}`;
  const r = t.op === "=" && t.input === "value" ? "" : ` ${Wt[t.op]}`;
  if (t.input === "value") return `${a}${r}`;
  if (t.definitionName !== "") return a;
  const c = t.otherField !== void 0 ? D(le(e, t.otherField)) : String(t.value);
  return `${s}${r} ${c}`;
}
function tn(e, t, n) {
  const l = t.valueType === "field" || t.valueType === void 0 ? le(e, t.field) : t.valueType;
  return {
    name: t.name,
    label: at(e, t, n),
    type: l.type,
    ...l.parameters !== void 0 ? { parameters: l.parameters } : {}
  };
}
function Ne(e, t) {
  return e.input === "switch" ? t === !0 : !Q(t);
}
function W(e, t, n, l) {
  const s = e?.[t];
  if (s === void 0) throw new Error(`No ${n} ${t}: give it to the table in ${n === "function" ? "functions" : "predicates"}`);
  return s(...l);
}
const se = (e) => e instanceof Date ? e.getTime() : e;
function nn(e, t, n) {
  if (e == null || n === null || n === void 0) return !1;
  const l = se(e), s = se(n);
  switch (t) {
    case "=":
      return l === s;
    case "!=":
      return l !== s;
    case "<":
      return l < s;
    case "<=":
      return l <= s;
    case ">":
      return l > s;
    case ">=":
      return l >= s;
  }
}
function ln(e, t, n, l) {
  const s = e.input === "value" ? [n] : [];
  if (e.predicate !== void 0) {
    const i = e.scope === "field" ? [t[e.field], t, ...s] : [t, ...s];
    return W(l.predicates, e.predicate, "predicate", i) === !0;
  }
  const a = t[e.field], r = e.function !== void 0 ? W(l.functions, e.function, "function", [a, t]) : a, c = e.input === "value" ? n : e.otherField !== void 0 ? t[e.otherField] : e.value;
  return nn(r, e.op, c);
}
function sn(e, t, n, l = {}) {
  const s = Fe(e).filter((a) => Ne(a, n[a.name]));
  return s.length === 0 ? t : t.filter((a) => s.every((r) => ln(r, a, n[r.name], l)));
}
function Ye(e, t, n, l = "last") {
  const s = e == null, a = t == null;
  if (s || a) return s === a ? 0 : s === (l === "first") ? -1 : 1;
  const r = se(e), c = se(t);
  return (typeof r == "string" && typeof c == "string" ? r.localeCompare(c) : r < c ? -1 : r > c ? 1 : 0) * n;
}
function ae(e, t) {
  const n = st(e);
  return n.find((l) => l.key === t) ?? n.find((l) => l.field === t);
}
function an(e, t, n, l = {}) {
  const s = n.map((a) => {
    const r = ae(e, a.key);
    if (r === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${a.key}`);
    const c = a.order === "desc" ? -1 : 1;
    if (r.sortKeys !== void 0) {
      const u = r.sortKeys.map((d) => ({
        value: (y) => d.field === void 0 ? W(l.functions, d.function, "function", [y]) : d.function !== void 0 ? W(l.functions, d.function, "function", [y[d.field], y]) : y[d.field],
        sign: d.direction === "desc" ? -1 : 1,
        nulls: d.nulls
      }));
      return (d, y) => {
        for (const b of u) {
          const m = Ye(b.value(d), b.value(y), b.sign * c, b.nulls);
          if (m !== 0) return m;
        }
        return 0;
      };
    }
    const { field: i, definition: v } = r, p = (u) => v.function !== void 0 ? W(l.functions, v.function, "function", [u[i], u]) : u[i];
    return (u, d) => Ye(p(u), p(d), c, v.nulls);
  });
  return s.length === 0 ? t : [...t].sort((a, r) => {
    for (const c of s) {
      const i = c(a, r);
      if (i !== 0) return i;
    }
    return 0;
  });
}
function on(e, t) {
  return t.map((n) => {
    const l = ae(e, n.key);
    if (l === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${n.key}`);
    return n.order === "desc" ? `-${l.key}` : l.key;
  });
}
function rn(e, t) {
  const n = {};
  t.itemsPerPage > 0 && (n.limit = t.itemsPerPage, n.offset = (t.page - 1) * t.itemsPerPage);
  const l = on(e, t.sort);
  l.length > 0 && (n.sort = l.join(","));
  for (const s of Fe(e))
    Ne(s, t.filters[s.name]) && (n[s.name] = t.filters[s.name]);
  return n;
}
const oe = (e) => e.form ?? {}, ot = (e) => e.form ?? {};
function un(e) {
  const { label: t, hint: n } = oe(e);
  return t === void 0 && n === void 0 ? e : Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    ...t !== void 0 ? { label: t } : {},
    ...n !== void 0 ? { description: n } : {}
  });
}
const Je = /* @__PURE__ */ Symbol("vuetify-bridge models"), dn = () => {
};
function rt(e) {
  const t = _(Je, void 0), n = f(() => {
    const l = e();
    return l !== void 0 ? ze(l) : t === void 0 ? dn : q(t) ? t.value : ze(t);
  });
  return be(Je, n), n;
}
const Ge = (e, t) => e === t || JSON.stringify(e) === JSON.stringify(t);
function ee(e, t, n) {
  const l = X(Pe(e(), t.value));
  return J(l, (s) => {
    const a = ye(e(), s);
    a.ok && !Ge(a.value, t.value) && (t.value = a.value);
  }), J([t, e], ([s]) => {
    const a = ye(e(), l.value);
    (!a.ok || !Ge(a.value, s)) && (l.value = Pe(e(), s));
  }, { deep: !0 }), {
    input: l,
    kind: f(() => U(e())),
    label: f(() => D(e())),
    hint: f(() => e().description),
    required: f(() => Se(e())),
    rules: f(() => Gt(e(), n()))
  };
}
const cn = /* @__PURE__ */ j({
  __name: "ModelBooleanField",
  props: /* @__PURE__ */ N({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = F(e, "modelValue"), { input: l, label: s, hint: a, rules: r } = ee(() => t.field, n, () => t.messages);
    return (c, i) => (g(), V(o(He), {
      modelValue: o(l),
      "onUpdate:modelValue": i[0] || (i[0] = (v) => q(l) ? l.value = v : null),
      label: o(s),
      hint: o(a),
      "persistent-hint": o(a) !== void 0,
      rules: o(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "persistent-hint", "rules", "readonly"]));
  }
}), mn = /* @__PURE__ */ j({
  __name: "ModelInputControl",
  props: /* @__PURE__ */ N({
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
    const t = e, n = F(e, "modelValue"), { input: l, label: s, hint: a, rules: r } = ee(() => t.field, n, () => t.messages);
    return (c, i) => (g(), V(G(e.control), {
      modelValue: o(l),
      "onUpdate:modelValue": i[0] || (i[0] = (v) => q(l) ? l.value = v : null),
      label: o(s),
      hint: o(a),
      rules: o(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"]));
  }
}), ge = /* @__PURE__ */ Symbol("FormComponents"), it = (e) => (t) => typeof t != "string" ? t : e()[t] ?? G(t);
function fn(e) {
  const t = _(ge, {}), n = f(() => ({ ...o(t), ...e() }));
  return be(ge, n), it(() => n.value);
}
function vn() {
  const e = _(ge, {});
  return it(() => o(e));
}
const ut = /* @__PURE__ */ Symbol("FormFields");
function yn(e) {
  be(ut, e);
}
function pn() {
  const e = _(ut, void 0);
  if (e === void 0) throw new Error("ModelFormField must be inside a ModelForm or ModelFields");
  return e;
}
function Ze(e, t) {
  if (typeof e == "string") return !1;
  const n = e.props;
  return Array.isArray(n) ? n.includes(t) : typeof n == "object" && n !== null && t in n;
}
const gn = j({
  name: "ModelFormField",
  inheritAttrs: !1,
  props: {
    /** Name of the field. */
    name: { type: String, required: !0 },
    /** The field itself, instead of looking it up by name. */
    field: { type: Object, default: void 0 }
  },
  setup(e, { attrs: t }) {
    const n = pn(), l = vn(), s = f(() => {
      if (e.field !== void 0) return e.field;
      const a = n.model(), r = a.fields.find((c) => c.name === e.name);
      if (r === void 0) throw new Error(`Model ${a.metadata.name} has no field ${e.name}`);
      return r;
    });
    return () => {
      const a = oe(s.value), r = un(s.value), c = n.mode();
      if (a.hidden === !0 || !tt(r, c)) return null;
      const i = n.record.value[r.name], v = (b) => n.update(r.name, b), p = !Rt(r, c), u = n.messages(), d = n.slots[`field.${r.name}`], y = () => {
        if (d !== void 0) return d({ field: r, value: i, update: v, readonly: p });
        const b = { ...a.props, ...t, modelValue: i, "onUpdate:modelValue": v, field: r, readonly: p, messages: u };
        if (a.control === void 0) return te(ct, { ...b, mode: c });
        const m = l(a.control);
        return Ze(m, "field") ? te(m, Ze(m, "mode") ? { ...b, mode: c } : b) : te(mn, { ...b, control: m });
      };
      return a.row === void 0 ? y() : te(
        l(a.row),
        { field: r, value: i, update: v, readonly: p, mode: c, record: n.record.value },
        { default: y }
      );
    };
  }
}), we = /* @__PURE__ */ j({
  __name: "ModelFields",
  props: /* @__PURE__ */ N({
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
    const t = e, n = F(e, "modelValue"), l = he(), s = f(() => nt(t.model, t.fields ?? ot(t.model).order, t.exclude).filter((p) => tt(p, t.mode) && oe(p).hidden !== !0)), a = f(() => Ht(t.model, n.value, t.messages)), r = [() => a.value.length === 0 || a.value[0]], c = /* @__PURE__ */ new Set(["longText", "json", "tags", "multiEnum", "object", "objectList"]), i = (p) => oe(p).cols ?? (c.has(U(p)) ? 12 : 6);
    function v(p, u) {
      n.value = { ...n.value, [p]: u };
    }
    return yn({
      model: () => t.model,
      record: n,
      update: v,
      mode: () => t.mode,
      messages: () => t.messages,
      slots: l
    }), (p, u) => (g(), C(K, null, [
      Y(p.$slots, "default", {
        fields: s.value,
        record: n.value,
        update: v,
        mode: e.mode
      }, () => [
        M(o(Mt), null, {
          default: $(() => [
            (g(!0), C(K, null, P(s.value, (d) => (g(), V(o(Tt), {
              key: d.name,
              cols: "12",
              md: i(d)
            }, {
              default: $(() => [
                M(o(gn), {
                  name: d.name,
                  field: d
                }, null, 8, ["name", "field"])
              ]),
              _: 2
            }, 1032, ["md"]))), 128))
          ]),
          _: 1
        })
      ]),
      (g(!0), C(K, null, P(a.value, (d) => (g(), V(o(xt), {
        key: d,
        type: "error",
        variant: "tonal",
        density: "compact",
        class: "mb-2"
      }, {
        default: $(() => [
          E(A(d), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      M(o(Ve), {
        "model-value": n.value,
        rules: r,
        class: "d-none",
        "hide-details": ""
      }, null, 8, ["model-value"])
    ], 64));
  }
}), bn = /* @__PURE__ */ j({
  __name: "ModelObjectField",
  props: /* @__PURE__ */ N({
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
    const t = e, n = F(e, "modelValue"), l = f(() => D(t.field)), s = f(() => Se(t.field)), a = f(() => xe(t.field, t.messages)), r = X(!1), c = f(() => t.readonly ? "view" : r.value ? "create" : t.mode ?? "edit");
    function i() {
      r.value = !0, n.value = Me(t.model);
    }
    function v() {
      r.value = !1, n.value = null;
    }
    return (p, u) => (g(), V(o(Ve), {
      "model-value": n.value,
      rules: a.value,
      class: "model-object-field"
    }, {
      default: $(() => [
        M(o(ce), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: $(() => [
            M(o(me), null, {
              append: $(() => [
                n.value == null && !e.readonly ? (g(), V(o(L), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: i
                }, {
                  default: $(() => [...u[1] || (u[1] = [
                    E("Add", -1)
                  ])]),
                  _: 1
                })) : n.value != null && !e.readonly && !s.value ? (g(), V(o(L), {
                  key: 1,
                  variant: "text",
                  size: "small",
                  "prepend-icon": "$delete",
                  onClick: v
                }, {
                  default: $(() => [...u[2] || (u[2] = [
                    E("Remove", -1)
                  ])]),
                  _: 1
                })) : I("", !0)
              ]),
              default: $(() => [
                M(o(fe), { class: "text-body-1" }, {
                  default: $(() => [
                    E(A(l.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (g(), V(o(We), { key: 0 }, {
                  default: $(() => [
                    E(A(e.field.description), 1)
                  ]),
                  _: 1
                })) : I("", !0)
              ]),
              _: 1
            }),
            n.value != null ? (g(), V(o(ve), { key: 0 }, {
              default: $(() => [
                M(we, {
                  modelValue: n.value,
                  "onUpdate:modelValue": u[0] || (u[0] = (d) => n.value = d),
                  model: e.model,
                  mode: c.value,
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
}), hn = {
  key: 0,
  class: "text-medium-emphasis"
}, $n = /* @__PURE__ */ j({
  __name: "ModelObjectListField",
  props: /* @__PURE__ */ N({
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
    const t = e, n = F(e, "modelValue"), l = f(() => n.value ?? []), s = f(() => D(t.field)), a = f(() => D({ name: t.model.metadata.name })), r = f(() => xe(t.field, t.messages));
    let c = 0;
    const i = X([]), v = X(/* @__PURE__ */ new Set());
    J(() => l.value.length, (m) => {
      i.value.length !== m && (i.value = Array.from({ length: m }, () => c++));
    }, { immediate: !0 });
    const p = (m) => t.readonly ? "view" : v.value.has(i.value[m]) ? "create" : t.mode ?? "edit";
    function u(m, O) {
      n.value = l.value.map((x, T) => T === m ? O : x);
    }
    function d() {
      const m = c++;
      i.value = [...i.value, m], v.value = new Set(v.value).add(m), n.value = [...l.value, Me(t.model)];
    }
    function y(m) {
      i.value = i.value.filter((O, x) => x !== m), n.value = l.value.filter((O, x) => x !== m);
    }
    function b(m, O) {
      const x = (T) => {
        const w = [...T];
        return [w[m], w[m + O]] = [w[m + O], w[m]], w;
      };
      i.value = x(i.value), n.value = x(l.value);
    }
    return (m, O) => (g(), V(o(Ve), {
      "model-value": l.value,
      rules: r.value,
      class: "model-object-list-field"
    }, {
      default: $(() => [
        M(o(ce), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: $(() => [
            M(o(me), null, {
              append: $(() => [
                e.readonly ? I("", !0) : (g(), V(o(L), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: d
                }, {
                  default: $(() => [
                    E(" Add " + A(a.value.toLowerCase()), 1)
                  ]),
                  _: 1
                }))
              ]),
              default: $(() => [
                M(o(fe), { class: "text-body-1" }, {
                  default: $(() => [
                    E(A(s.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (g(), V(o(We), { key: 0 }, {
                  default: $(() => [
                    E(A(e.field.description), 1)
                  ]),
                  _: 1
                })) : I("", !0)
              ]),
              _: 1
            }),
            M(o(ve), null, {
              default: $(() => [
                l.value.length === 0 ? (g(), C("p", hn, "No " + A(a.value.toLowerCase()) + " items.", 1)) : I("", !0),
                (g(!0), C(K, null, P(l.value, (x, T) => (g(), V(o(ce), {
                  key: i.value[T],
                  variant: "tonal",
                  class: "mb-3",
                  "aria-label": `${a.value} ${T + 1}`
                }, {
                  default: $(() => [
                    M(o(me), null, $e({
                      default: $(() => [
                        M(o(fe), { class: "text-body-2" }, {
                          default: $(() => [
                            E(A(a.value) + " " + A(T + 1), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, [
                      e.readonly ? void 0 : {
                        name: "append",
                        fn: $(() => [
                          M(o(L), {
                            icon: "$expand",
                            variant: "text",
                            size: "small",
                            disabled: T === l.value.length - 1,
                            "aria-label": `Move ${a.value} ${T + 1} down`,
                            onClick: (w) => b(T, 1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          M(o(L), {
                            icon: "$collapse",
                            variant: "text",
                            size: "small",
                            disabled: T === 0,
                            "aria-label": `Move ${a.value} ${T + 1} up`,
                            onClick: (w) => b(T, -1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          M(o(L), {
                            icon: "$delete",
                            variant: "text",
                            size: "small",
                            "aria-label": `Remove ${a.value} ${T + 1}`,
                            onClick: (w) => y(T)
                          }, null, 8, ["aria-label", "onClick"])
                        ]),
                        key: "0"
                      }
                    ]), 1024),
                    M(o(ve), null, {
                      default: $(() => [
                        M(we, {
                          "model-value": x,
                          model: e.model,
                          mode: p(T),
                          messages: e.messages,
                          "onUpdate:modelValue": (w) => u(T, w)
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
}), ie = /* @__PURE__ */ j({
  __name: "ModelSelectField",
  props: /* @__PURE__ */ N({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = F(e, "modelValue"), { input: l, kind: s, label: a, hint: r, required: c, rules: i } = ee(() => t.field, n, () => t.messages), v = f(() => ke(t.field) ?? []);
    return (p, u) => o(s) === "tags" ? (g(), V(o(Ot), {
      key: 0,
      modelValue: o(l),
      "onUpdate:modelValue": u[0] || (u[0] = (d) => q(l) ? l.value = d : null),
      label: o(a),
      hint: o(r),
      rules: o(i),
      readonly: e.readonly,
      multiple: "",
      chips: "",
      "closable-chips": "",
      "hide-no-data": ""
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"])) : (g(), V(o(Xe), {
      key: 1,
      modelValue: o(l),
      "onUpdate:modelValue": u[1] || (u[1] = (d) => q(l) ? l.value = d : null),
      items: v.value,
      multiple: o(s) === "multiEnum",
      chips: o(s) === "multiEnum",
      clearable: !o(c) && !e.readonly,
      label: o(a),
      hint: o(r),
      rules: o(i),
      readonly: e.readonly
    }, null, 8, ["modelValue", "items", "multiple", "chips", "clearable", "label", "hint", "rules", "readonly"]));
  }
}), z = /* @__PURE__ */ j({
  __name: "ModelTextField",
  props: /* @__PURE__ */ N({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = F(e, "modelValue"), { input: l, kind: s, label: a, hint: r, rules: c } = ee(() => t.field, n, () => t.messages), i = {
      integer: "number",
      number: "number",
      date: "date",
      time: "time",
      datetime: "datetime-local"
    }, v = f(() => i[s.value] ?? "text"), p = f(() => {
      switch (s.value) {
        case "integer":
          return 1;
        case "number": {
          const d = t.field.type === "DECIMAL" ? t.field.parameters?.scale : void 0;
          return typeof d == "number" ? 10 ** -d : "any";
        }
        case "time":
        case "datetime":
          return 1;
        default:
          return;
      }
    }), u = f(() => t.field.type === "STRING" && typeof t.field.parameters?.length == "number" ? t.field.parameters.length : void 0);
    return (d, y) => (g(), V(o(Qe), {
      modelValue: o(l),
      "onUpdate:modelValue": y[0] || (y[0] = (b) => q(l) ? l.value = b : null),
      type: v.value,
      step: p.value,
      counter: u.value,
      label: o(a),
      hint: o(r),
      rules: o(c),
      readonly: e.readonly
    }, null, 8, ["modelValue", "type", "step", "counter", "label", "hint", "rules", "readonly"]));
  }
}), Vn = /* @__PURE__ */ j({
  __name: "ModelTextareaField",
  props: /* @__PURE__ */ N({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = F(e, "modelValue"), { input: l, kind: s, label: a, hint: r, rules: c } = ee(() => t.field, n, () => t.messages);
    return (i, v) => (g(), V(o(Ft), {
      modelValue: o(l),
      "onUpdate:modelValue": v[0] || (v[0] = (p) => q(l) ? l.value = p : null),
      class: Vt({ "model-json-field": o(s) !== "longText" }),
      label: o(a),
      hint: o(r),
      rules: o(c),
      readonly: e.readonly,
      "auto-grow": "",
      rows: "3"
    }, null, 8, ["modelValue", "class", "label", "hint", "rules", "readonly"]));
  }
}), dt = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, s] of t)
    n[l] = s;
  return n;
}, ue = /* @__PURE__ */ dt(Vn, [["__scopeId", "data-v-9ba3dee9"]]), ct = /* @__PURE__ */ j({
  __name: "ModelField",
  props: /* @__PURE__ */ N({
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
    const t = e, n = F(e, "modelValue"), l = {
      integer: z,
      number: z,
      text: z,
      date: z,
      time: z,
      datetime: z,
      longText: ue,
      json: ue,
      boolean: cn,
      enum: ie,
      multiEnum: ie,
      tags: ie,
      object: bn,
      objectList: $n
    }, s = rt(() => t.models), a = f(() => U(t.field)), r = f(() => {
      const i = Pt(t.field);
      return i !== void 0 ? s.value(i) : void 0;
    }), c = f(() => {
      if (a.value !== "unsupported")
        return (a.value === "object" || a.value === "objectList") && r.value === void 0 ? ue : l[a.value];
    });
    return (i, v) => c.value === void 0 ? (g(), V(o(Qe), {
      key: 0,
      "model-value": o(pe)(e.field, n.value),
      label: o(D)(e.field),
      hint: e.field.description,
      readonly: ""
    }, null, 8, ["model-value", "label", "hint"])) : r.value !== void 0 ? (g(), V(G(c.value), {
      key: 1,
      modelValue: n.value,
      "onUpdate:modelValue": v[0] || (v[0] = (p) => n.value = p),
      field: e.field,
      model: r.value,
      mode: e.mode,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "model", "mode", "readonly", "messages"])) : (g(), V(G(c.value), {
      key: 2,
      modelValue: n.value,
      "onUpdate:modelValue": v[1] || (v[1] = (p) => n.value = p),
      field: e.field,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "readonly", "messages"]));
  }
}), kn = {
  key: 1,
  class: "d-flex ga-2"
}, jn = /* @__PURE__ */ j({
  __name: "ModelForm",
  props: /* @__PURE__ */ N({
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
  emits: /* @__PURE__ */ N(["submit", "cancel"], ["update:modelValue"]),
  setup(e, { expose: t, emit: n }) {
    const l = e, s = F(e, "modelValue"), a = n;
    rt(() => l.models);
    const r = fn(() => l.components), c = he(), i = f(() => Object.keys(c).filter((m) => m.startsWith("field."))), v = f(() => ot(l.model)), p = f(() => ({
      submit: y,
      cancel: b,
      validate: d,
      mode: l.mode,
      record: s.value,
      submitText: l.submitText ?? v.value.submitText ?? "Save",
      cancelText: l.cancelText ?? v.value.cancelText ?? "Cancel"
    })), u = X();
    async function d() {
      return (await u.value?.validate())?.valid ?? !1;
    }
    async function y() {
      await d() && a("submit", s.value);
    }
    function b() {
      a("cancel");
    }
    return J(() => l.mode, (m) => {
      m === "create" && (s.value = { ...Me(l.model), ...s.value });
    }, { immediate: !0 }), t({
      validate: d,
      resetValidation: () => u.value?.resetValidation()
    }), (m, O) => (g(), V(o(Nt), {
      ref_key: "form",
      ref: u,
      onSubmit: kt(y, ["prevent"])
    }, {
      default: $(() => [
        M(we, {
          modelValue: s.value,
          "onUpdate:modelValue": O[0] || (O[0] = (x) => s.value = x),
          model: e.model,
          mode: e.mode,
          fields: e.fields,
          exclude: e.exclude,
          messages: e.messages
        }, $e({ _: 2 }, [
          o(c).default ? {
            name: "default",
            fn: $((x) => [
              Y(m.$slots, "default", Z(de(x)))
            ]),
            key: "0"
          } : void 0,
          P(i.value, (x) => ({
            name: x,
            fn: $((T) => [
              Y(m.$slots, x, Z(de(T)))
            ])
          }))
        ]), 1032, ["modelValue", "model", "mode", "fields", "exclude", "messages"]),
        e.mode !== "view" ? Y(m.$slots, "actions", Z(ne({ key: 0 }, p.value)), () => [
          e.hideActions ? I("", !0) : (g(), C(K, { key: 0 }, [
            v.value.actions !== void 0 ? (g(), V(G(o(r)(v.value.actions)), Z(ne({ key: 0 }, p.value)), null, 16)) : (g(), C("div", kn, [
              M(o(wt)),
              M(o(L), {
                variant: "text",
                onClick: b
              }, {
                default: $(() => [
                  E(A(p.value.cancelText), 1)
                ]),
                _: 1
              }),
              M(o(L), {
                type: "submit",
                color: "primary"
              }, {
                default: $(() => [
                  E(A(p.value.submitText), 1)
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
}), Sn = /* @__PURE__ */ Symbol("vuetify-bridge list texts");
function Mn(e) {
  const t = _(Sn, void 0);
  return f(() => Qt(o(t), e()));
}
const Tn = { class: "model-table-filters d-flex flex-wrap align-center ga-3" }, xn = {
  key: 0,
  class: "d-flex align-center"
}, On = /* @__PURE__ */ j({
  __name: "ModelTableFilters",
  props: /* @__PURE__ */ N({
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
    const t = e, n = Mn(() => t.texts), l = F(e, "filters"), s = F(e, "sort"), a = f(() => t.filterOptions.filter((y) => y.input === "value")), r = f(() => t.filterOptions.filter((y) => y.input === "switch")), c = f(() => t.filterOptions.some((y) => Ne(y, l.value[y.name])));
    function i(y, b) {
      const m = { ...l.value };
      b == null || b === "" || b === !1 ? delete m[y] : m[y] = b, l.value = m;
    }
    const v = f(() => t.sortOptions.find((y) => y.key === s.value[0]?.key)), p = f(() => t.sortOptions.map((y) => ({ title: en(t.model, y, n.value), value: y.key })));
    function u(y) {
      const b = t.sortOptions.find((m) => m.key === y);
      s.value = b !== void 0 ? [{ key: b.key, order: b.directions[0] }] : [];
    }
    function d() {
      const [y, ...b] = s.value;
      s.value = [{ key: y.key, order: y.order === "asc" ? "desc" : "asc" }, ...b];
    }
    return (y, b) => (g(), C("div", Tn, [
      (g(!0), C(K, null, P(a.value, (m) => (g(), V(ct, {
        key: m.name,
        field: o(tn)(e.model, m, o(n)),
        "model-value": l.value[m.name] ?? null,
        class: "model-table-filter",
        density: "compact",
        variant: "outlined",
        "hide-details": "",
        clearable: "",
        "onUpdate:modelValue": (O) => i(m.name, O)
      }, null, 8, ["field", "model-value", "onUpdate:modelValue"]))), 128)),
      (g(!0), C(K, null, P(r.value, (m) => (g(), V(o(He), {
        key: m.name,
        label: o(at)(e.model, m, o(n)),
        "model-value": l.value[m.name] === !0,
        class: "flex-grow-0",
        density: "compact",
        "hide-details": "",
        "onUpdate:modelValue": (O) => i(m.name, O === !0)
      }, null, 8, ["label", "model-value", "onUpdate:modelValue"]))), 128)),
      e.sortOptions.length > 0 ? (g(), C("div", xn, [
        M(o(Xe), {
          "model-value": v.value?.key ?? null,
          items: p.value,
          label: o(n).sortBy,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": u
        }, null, 8, ["model-value", "items", "label"]),
        v.value !== void 0 && v.value.directions.length > 1 ? (g(), V(o(L), {
          key: 0,
          icon: s.value[0].order === "asc" ? "$sortAsc" : "$sortDesc",
          "aria-label": s.value[0].order === "asc" ? o(n).ascending : o(n).descending,
          variant: "text",
          size: "small",
          onClick: d
        }, null, 8, ["icon", "aria-label"])) : I("", !0)
      ])) : I("", !0),
      c.value ? (g(), V(o(L), {
        key: 1,
        variant: "text",
        size: "small",
        onClick: b[0] || (b[0] = (m) => l.value = {})
      }, {
        default: $(() => [
          E(A(o(n).clearFilters), 1)
        ]),
        _: 1
      })) : I("", !0)
    ]));
  }
}), Fn = /* @__PURE__ */ dt(On, [["__scopeId", "data-v-9d6af9eb"]]), Nn = { class: "model-table" }, Cn = /* @__PURE__ */ j({
  inheritAttrs: !1,
  __name: "ModelTable",
  props: /* @__PURE__ */ N({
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
  emits: /* @__PURE__ */ N(["update:query"], ["update:filters", "update:sort", "update:page", "update:itemsPerPage"]),
  setup(e, { emit: t }) {
    const n = e, l = F(e, "filters"), s = F(e, "sort"), a = F(e, "page"), r = F(e, "itemsPerPage"), c = t, i = he(), v = /* @__PURE__ */ new Set(["integer", "number"]), p = /* @__PURE__ */ new Set(["json", "object", "objectList", "tags", "multiEnum", "unsupported"]), u = f(() => nt(n.model, n.fields, n.exclude)), d = f(() => _t(n.model)), y = f(() => n.itemsLength !== void 0), b = f(() => d.value ? st(n.model) : []), m = f(() => d.value ? Fe(n.model) : []), O = f(() => new Set(b.value.map((h) => h.field).filter(Boolean))), x = f(() => new Set(u.value.map((h) => h.name))), T = (h) => b.value.find((k) => k.key === h) ?? b.value.find((k) => k.field === h), w = f(() => b.value.filter((h) => h.field === void 0 || !x.value.has(h.field) ? !0 : h.key !== T(h.field)?.key)), mt = f(() => u.value.map((h) => {
      const k = U(h);
      return {
        title: D(h),
        key: h.name,
        align: v.has(k) ? "end" : "start",
        sortable: d.value ? O.value.has(h.name) : !p.has(k)
      };
    }));
    function ft(h, k) {
      if (k === void 0) return h.directions[0];
      const S = k === "asc" ? "desc" : "asc";
      return h.directions.includes(S) ? S : void 0;
    }
    const Ae = f({
      get: () => s.value.map((h) => {
        const k = ae(n.model, h.key)?.field;
        return k !== void 0 && x.value.has(k) ? { key: k, order: h.order } : h;
      }),
      set: (h) => {
        s.value = h.flatMap((k) => {
          const S = T(k.key);
          if (S === void 0) return [k];
          const B = s.value.find(($t) => ae(n.model, $t.key)?.field === k.key), Ie = ft(S, B?.order);
          return Ie === void 0 ? [] : [{ key: k.key, order: Ie }];
        });
      }
    }), Ee = f(() => ({ functions: n.functions, predicates: n.predicates })), je = f(() => sn(n.model, n.items, l.value, Ee.value)), Ce = f(() => an(n.model, je.value, s.value, Ee.value)), vt = f(() => r.value <= 0 ? Ce.value : Ce.value.slice((a.value - 1) * r.value, a.value * r.value)), yt = f(() => !d.value || y.value ? n.items : vt.value), pt = f(() => d.value && !y.value ? je.value.length : n.itemsLength);
    J(l, () => {
      a.value = 1;
    }, { deep: !0 }), J([d, y, s, l, a, r], () => {
      d.value && y.value && c("update:query", rn(n.model, { sort: s.value, filters: l.value, page: a.value, itemsPerPage: r.value }));
    }, { immediate: !0, deep: !0 });
    const gt = f(() => n.itemKey ?? Bt(n.model) ?? "id"), bt = f(() => new Set(u.value.map((h) => `item.${h.name}`))), ht = f(() => Object.keys(i).filter((h) => !bt.value.has(h)));
    return (h, k) => (g(), C("div", Nn, [
      d.value && e.filterBar && (m.value.length > 0 || w.value.length > 0) ? (g(), V(Fn, {
        key: 0,
        filters: l.value,
        "onUpdate:filters": k[0] || (k[0] = (S) => l.value = S),
        sort: s.value,
        "onUpdate:sort": k[1] || (k[1] = (S) => s.value = S),
        model: e.model,
        "filter-options": m.value,
        "sort-options": w.value,
        texts: e.texts,
        class: "mb-2"
      }, null, 8, ["filters", "sort", "model", "filter-options", "sort-options", "texts"])) : I("", !0),
      (g(), V(G(d.value || e.itemsLength !== void 0 ? o(At) : o(Et)), ne(h.$attrs, {
        page: a.value,
        "onUpdate:page": k[2] || (k[2] = (S) => a.value = S),
        "items-per-page": r.value,
        "onUpdate:itemsPerPage": k[3] || (k[3] = (S) => r.value = S),
        headers: mt.value,
        items: yt.value,
        "item-value": gt.value,
        "items-length": pt.value
      }, St(d.value ? { "update:sortBy": (S) => {
        Ae.value = S;
      } } : {}), {
        "sort-by": d.value ? Ae.value : void 0
      }), $e({ _: 2 }, [
        P(u.value, (S) => ({
          name: `item.${S.name}`,
          fn: $((B) => [
            Y(h.$slots, `item.${S.name}`, ne(B, {
              field: S,
              formatted: o(pe)(S, B.value, e.locale)
            }), () => [
              E(A(o(pe)(S, B.value, e.locale)), 1)
            ])
          ])
        })),
        P(ht.value, (S) => ({
          name: S,
          fn: $((B) => [
            Y(h.$slots, S, Z(de(B ?? {})))
          ])
        }))
      ]), 1040, ["page", "items-per-page", "headers", "items", "item-value", "items-length", "sort-by"]))
    ]));
  }
});
export {
  ge as FormComponentsKey,
  _e as INTEGER_RANGES,
  Sn as ListTextsKey,
  cn as ModelBooleanField,
  ct as ModelField,
  we as ModelFields,
  jn as ModelForm,
  gn as ModelFormField,
  mn as ModelInputControl,
  bn as ModelObjectField,
  $n as ModelObjectListField,
  ie as ModelSelectField,
  Cn as ModelTable,
  Fn as ModelTableFilters,
  z as ModelTextField,
  ue as ModelTextareaField,
  Je as ModelsKey,
  Xt as defaultListTexts,
  Re as defaultMessages,
  Me as emptyRecord,
  ke as enumValues,
  R as fieldConstraints,
  U as fieldKind,
  D as fieldLabel,
  xe as fieldRules,
  tn as filterField,
  at as filterLabel,
  sn as filterRows,
  un as formField,
  ot as formOf,
  oe as formOptions,
  pe as formatValue,
  ye as fromInput,
  _t as hasListOptions,
  et as humanize,
  Gt as inputRules,
  Rt as isEditable,
  Q as isEmpty,
  Ne as isFilterOn,
  Se as isRequired,
  tt as isVisible,
  Fe as listFilterOptions,
  rn as listQuery,
  st as listSortOptions,
  Bt as primaryKeyField,
  Ht as recordErrors,
  Pt as referencedModel,
  Qt as resolveListTexts,
  Te as resolveMessages,
  nt as selectFields,
  en as sortLabel,
  ae as sortOptionOf,
  on as sortParameter,
  an as sortRows,
  Pe as toInput,
  ze as toResolver,
  ee as useFieldInput,
  vn as useFormComponents,
  pn as useFormFields,
  Mn as useListTexts,
  rt as useModels
};

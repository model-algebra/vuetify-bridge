import { inject as H, computed as y, isRef as G, provide as Me, ref as Z, watch as z, defineComponent as E, mergeModels as w, useModel as N, createBlock as S, openBlock as h, unref as s, resolveDynamicComponent as Q, h as ae, useSlots as Te, createElementBlock as I, Fragment as J, renderSlot as X, createVNode as T, withCtx as V, renderList as Y, createTextVNode as C, toDisplayString as j, createCommentVNode as D, createSlots as xe, onMounted as xt, normalizeClass as Ot, withModifiers as Ft, normalizeProps as _, guardReactiveProps as pe, mergeProps as se, toHandlers as Nt } from "vue";
import { VCheckbox as tt, VRow as wt, VCol as At, VAlert as Et, VInput as Oe, VCard as ge, VCardItem as be, VCardTitle as he, VCardSubtitle as nt, VBtn as P, VCardText as ke, VAutocomplete as jt, VCombobox as Ct, VSelect as lt, VTextField as ot, VTextarea as Lt, VForm as It, VSpacer as Dt, VDataTableServer as Ut, VDataTable as Pt } from "vuetify/components";
import { sortOptions as Rt, filterOptions as Bt } from "model-algebra-common";
const at = /* @__PURE__ */ new Map([
  ["integer", void 0],
  ["INT16", [-32768, 32767]],
  ["INT32", [-2147483648, 2147483647]],
  ["INT64", void 0]
]), Kt = /* @__PURE__ */ new Set(["number", "FLOAT32", "FLOAT64", "DECIMAL"]), qt = /* @__PURE__ */ new Set(["string", "STRING", "UUID", "DURATION"]), zt = /* @__PURE__ */ new Set(["DATETIME", "TIMESTAMP", "TIMESTAMP_TZ"]), Yt = /* @__PURE__ */ new Set(["JSON", "UNION", "object", "array"]);
function R(e) {
  const t = e.constraints;
  return t == null ? {} : Array.isArray(t) ? Object.fromEntries(t.map((n) => [n.name, n.value])) : t;
}
function Fe(e) {
  const t = R(e).enum;
  if (Array.isArray(t)) return t;
  const n = e.type === "ARRAY" ? e.parameters?.items : e, l = n?.type === "ENUM" ? n.parameters?.values : void 0;
  return Array.isArray(l) ? l : void 0;
}
function fe(e) {
  const t = e.type;
  return at.has(t) ? "integer" : Kt.has(t) ? "number" : qt.has(t) ? "text" : t === "TEXT" ? "longText" : t === "boolean" || t === "BOOLEAN" ? "boolean" : t === "ENUM" ? "enum" : t === "date" || t === "DATE" ? "date" : t === "TIME" ? "time" : zt.has(t) ? "datetime" : t === "OBJECT" ? "object" : Yt.has(t) ? "json" : "unsupported";
}
function B(e) {
  if (e.type === "ARRAY") {
    if (Fe(e) !== void 0) return "multiEnum";
    const t = e.parameters?.items, n = t !== void 0 ? fe(t) : "json";
    return n === "text" ? "tags" : n === "object" ? "objectList" : "json";
  }
  return R(e).enum !== void 0 && fe(e) === "text" ? "enum" : fe(e);
}
function Ne(e) {
  const t = R(e), n = t.foreignKey ?? t.foreign_key;
  if (typeof n?.ref == "string")
    return { ref: n.ref, field: typeof n.field == "string" ? n.field : "id" };
}
function Jt(e) {
  const t = e.type === "ARRAY" ? e.parameters?.items : e, n = t?.type === "OBJECT" ? t.parameters?.ref : void 0;
  return typeof n == "string" ? n : void 0;
}
function L(e) {
  return e.label ?? st(e.name);
}
function st(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((n) => n.length > 0).map((n, l) => {
    const o = n.length > 1 && n === n.toUpperCase() ? n : n.toLowerCase();
    return l === 0 ? o[0].toUpperCase() + o.slice(1) : o;
  }).join(" ");
}
function de(e) {
  const t = R(e);
  return t.nullable === !1 || t.required === !0;
}
function rt(e, t) {
  return !(t === "create" && R(e).identity !== void 0);
}
function Gt(e, t) {
  if (t === "view" || B(e) === "unsupported") return !1;
  const n = R(e);
  return n.identity === "always" ? !1 : !(t === "edit" && (n.primaryKey === !0 || n.identity !== void 0));
}
function it(e, t, n = []) {
  const l = new Map(e.fields.map((a) => [a.name, a]));
  return (t === void 0 ? e.fields : t.map((a) => {
    const r = l.get(a);
    if (r === void 0)
      throw new Error(`Model ${e.metadata.name} has no field ${a}`);
    return r;
  })).filter((a) => !n.includes(a.name));
}
function Zt(e) {
  const t = e.fields.find((l) => R(l).primaryKey === !0);
  if (t !== void 0) return t.name;
  const n = e.constraints?.find((l) => l.type === "primaryKey");
  return n?.fields?.length === 1 ? n.fields[0] : void 0;
}
function we(e) {
  return Object.fromEntries(e.fields.map((t) => {
    const n = R(t).default, l = n !== null && typeof n == "object" && "value" in n ? n.value : null;
    return [t.name, l];
  }));
}
const ee = (e, t = 2) => String(e).padStart(t, "0"), Ke = (e) => `${e.getFullYear()}-${ee(e.getMonth() + 1)}-${ee(e.getDate())}`, qe = (e) => `${ee(e.getHours())}:${ee(e.getMinutes())}:${ee(e.getSeconds())}`;
function ze(e) {
  if (e instanceof Date) return e;
  if (typeof e == "string" && /(Z|[+-]\d\d:?\d\d)$/.test(e)) return new Date(e);
}
function ne(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function Ye(e, t) {
  const n = B(e);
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
      const l = ze(t);
      return l !== void 0 ? Ke(l) : String(t).slice(0, 10);
    }
    case "time":
      return t instanceof Date ? qe(t) : String(t);
    case "datetime": {
      const l = ze(t);
      return l !== void 0 ? `${Ke(l)}T${qe(l)}` : String(t).replace(" ", "T").slice(0, 19);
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
  const n = B(e);
  if (n === "multiEnum" || n === "tags")
    return { ok: !0, value: Array.isArray(t) ? t : [] };
  if (ne(t)) return { ok: !0, value: null };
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
const Ht = {
  "=": "equal to",
  "!=": "different from",
  "<": "less than",
  "<=": "at most",
  ">": "greater than",
  ">=": "at least"
}, Je = {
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
  check: (e, t, n) => `${e} must be ${Ht[t]} ${n}`
};
function Ae(e) {
  return e === void 0 ? Je : { ...Je, ...e };
}
const Wt = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Xt = /^-?P(?!$)(\d+(\.\d+)?Y)?(\d+(\.\d+)?M)?(\d+(\.\d+)?W)?(\d+(\.\d+)?D)?(T(?=\d)(\d+(\.\d+)?H)?(\d+(\.\d+)?M)?(\d+(\.\d+)?S)?)?$/;
function Qt(e) {
  const [t, n] = String(e).split("e"), l = t.split(".")[1]?.length ?? 0;
  return Math.max(0, l - Number(n ?? 0));
}
const _t = (e) => e instanceof Date ? !Number.isNaN(e.getTime()) : !Number.isNaN(new Date(String(e)).getTime());
function ce(e, t) {
  const n = Ae(t), l = L(e), o = B(e), a = R(e), r = e.parameters ?? {}, c = [], i = (u, d) => c.push((v) => u(v) || d);
  if ((o === "integer" || o === "number") && i((u) => typeof u == "number" && Number.isFinite(u), n.number(l)), o === "integer") {
    i((d) => Number.isInteger(d), n.integer(l));
    const u = at.get(e.type);
    u !== void 0 && (i((d) => d >= u[0], n.min(l, u[0])), i((d) => d <= u[1], n.max(l, u[1])));
  }
  if (e.type === "DECIMAL" && typeof r.scale == "number" && i((u) => Qt(u) <= r.scale, n.decimals(l, r.scale)), typeof a.min == "number" && i((u) => u >= a.min, n.min(l, a.min)), typeof a.max == "number" && i((u) => u <= a.max, n.max(l, a.max)), e.type === "STRING" && typeof r.length == "number" && i((u) => String(u).length <= r.length, n.maxLength(l, r.length)), e.type === "UUID" && i((u) => Wt.test(String(u)), n.uuid(l)), e.type === "DURATION" && i((u) => Xt.test(String(u)), n.duration(l)), typeof a.regex == "string" && e.type !== "ARRAY") {
    const u = new RegExp(a.regex);
    i((d) => u.test(String(d)), n.pattern(l, a.regex));
  }
  const f = Fe(e);
  f !== void 0 && i(
    (u) => Array.isArray(u) ? u.every((d) => f.includes(d)) : f.includes(u),
    n.oneOf(l, f)
  ), (o === "date" || o === "datetime") && i(_t, n.date(l));
  const p = de(e);
  return [(u) => {
    if (ne(u)) return p ? n.required(l) : !0;
    for (const d of c) {
      const v = d(u);
      if (v !== !0) return v;
    }
    return !0;
  }];
}
function en(e, t) {
  const n = Ae(t), l = L(e), o = ce(e, t);
  return [(a) => {
    const r = $e(e, a);
    if (!r.ok) return n[r.error](l);
    for (const c of o) {
      const i = c(r.value);
      if (i !== !0) return i;
    }
    return !0;
  }];
}
const Ge = (e) => e instanceof Date ? e.getTime() : e;
function tn(e, t, n) {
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
function nn(e, t, n) {
  const l = Ae(n), o = new Map(e.fields.map((c) => [c.name, c])), a = (c) => {
    const i = o.get(c);
    return i !== void 0 ? L(i) : c;
  }, r = [];
  for (const c of e.constraints ?? []) {
    if (c.type !== "check" || c.rule === void 0) continue;
    const i = c.rule, f = t[i.field], p = i.otherField !== void 0 ? t[i.otherField] : i.value;
    if (!(ne(f) || ne(p)) && !tn(i.op, Ge(f), Ge(p))) {
      const u = i.otherField !== void 0 ? a(i.otherField) : String(i.value);
      r.push(l.check(a(i.field), i.op, u));
    }
  }
  return r;
}
const Ze = 60;
function He(e) {
  if (e instanceof Date) return e;
  const t = String(e), n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n !== null ? new Date(Number(n[1]), Number(n[2]) - 1, Number(n[3])) : new Date(t);
}
function Ve(e, t, n) {
  if (t == null) return "";
  switch (B(e)) {
    case "integer":
    case "number": {
      if (typeof t != "number") return String(t);
      const l = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return new Intl.NumberFormat(n, typeof l == "number" ? { minimumFractionDigits: l, maximumFractionDigits: l } : { maximumFractionDigits: 20 }).format(t);
    }
    case "boolean":
      return t ? "Yes" : "No";
    case "date": {
      const l = He(t);
      return Number.isNaN(l.getTime()) ? String(t) : l.toLocaleDateString(n);
    }
    case "datetime": {
      const l = He(t);
      return Number.isNaN(l.getTime()) ? String(t) : l.toLocaleString(n);
    }
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t.join(", ") : String(t);
    case "json":
    case "object":
    case "objectList": {
      const l = JSON.stringify(t);
      return l.length > Ze ? `${l.slice(0, Ze - 1)}…` : l;
    }
    case "unsupported":
      return t instanceof Uint8Array ? `${t.length} bytes` : String(t);
    default:
      return String(t);
  }
}
function We(e) {
  if (typeof e == "function") return e;
  const t = new Map(Array.isArray(e) ? e.map((n) => [n.metadata.name, n]) : Object.entries(e));
  return (n) => t.get(n);
}
const ln = { "=": "=", "!=": "≠", "<": "<", "<=": "≤", ">": ">", ">=": "≥" }, Ee = (e) => {
  const t = st(e);
  return t.charAt(0).toLowerCase() + t.slice(1);
}, on = {
  sortBy: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  clearFilters: "Clear filters",
  name: Ee
};
function an(...e) {
  return Object.assign({}, on, ...e.filter((t) => t !== void 0));
}
const ut = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function sn(e) {
  return e.fields.some((t) => t.sortable !== void 0 || t.filterable !== void 0) || e.sortings !== void 0 || e.filters !== void 0;
}
const dt = (e) => Rt(e), je = (e) => Bt(e);
function le(e, t) {
  return e.fields.find((n) => n.name === t);
}
function rn(e, t, n) {
  const l = n?.name ?? Ee;
  if (t.field === void 0) return ut(l(t.key));
  const o = L(le(e, t.field));
  return t.definitionName === "" ? o : `${o}: ${l(t.definitionName)}`;
}
function ct(e, t, n) {
  const l = n?.name ?? Ee;
  if (t.scope === "model") return ut(l(t.name));
  const o = L(le(e, t.field)), a = t.definitionName !== "" ? `${o}: ${l(t.definitionName)}` : o;
  if (t.predicate !== void 0) return t.definitionName !== "" ? a : `${o}: ${l(t.predicate)}`;
  const r = t.op === "=" && t.input === "value" ? "" : ` ${ln[t.op]}`;
  if (t.input === "value") return `${a}${r}`;
  if (t.definitionName !== "") return a;
  const c = t.otherField !== void 0 ? L(le(e, t.otherField)) : String(t.value);
  return `${o}${r} ${c}`;
}
function un(e, t, n) {
  const l = t.valueType === "field" || t.valueType === void 0, o = t.valueType === "field" || t.valueType === void 0 ? le(e, t.field) : t.valueType, a = l && (t.op === "=" || t.op === "!=") ? Ne(le(e, t.field)) : void 0;
  return {
    name: t.name,
    label: ct(e, t, n),
    type: o.type,
    ...o.parameters !== void 0 ? { parameters: o.parameters } : {},
    ...a !== void 0 ? { constraints: { foreignKey: a } } : {}
  };
}
function Ce(e, t) {
  return e.input === "switch" ? t === !0 : !ne(t);
}
function te(e, t, n, l) {
  const o = e?.[t];
  if (o === void 0) throw new Error(`No ${n} ${t}: give it to the table in ${n === "function" ? "functions" : "predicates"}`);
  return o(...l);
}
const re = (e) => e instanceof Date ? e.getTime() : e;
function dn(e, t, n) {
  if (e == null || n === null || n === void 0) return !1;
  const l = re(e), o = re(n);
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
function cn(e, t, n, l) {
  if (e.search !== void 0) {
    const i = String(n).toLocaleLowerCase();
    return e.search.some((f) => t[f] !== null && t[f] !== void 0 && String(t[f]).toLocaleLowerCase().includes(i));
  }
  const o = e.input === "value" ? [n] : [];
  if (e.predicate !== void 0) {
    const i = e.scope === "field" ? [t[e.field], t, ...o] : [t, ...o];
    return te(l.predicates, e.predicate, "predicate", i) === !0;
  }
  const a = t[e.field], r = e.function !== void 0 ? te(l.functions, e.function, "function", [a, t]) : a, c = e.input === "value" ? n : e.otherField !== void 0 ? t[e.otherField] : e.value;
  return dn(r, e.op, c);
}
function mn(e, t, n, l = {}) {
  const o = je(e).filter((a) => Ce(a, n[a.name]));
  return o.length === 0 ? t : t.filter((a) => o.every((r) => cn(r, a, n[r.name], l)));
}
function Xe(e, t, n, l = "last") {
  const o = e == null, a = t == null;
  if (o || a) return o === a ? 0 : o === (l === "first") ? -1 : 1;
  const r = re(e), c = re(t);
  return (typeof r == "string" && typeof c == "string" ? r.localeCompare(c) : r < c ? -1 : r > c ? 1 : 0) * n;
}
function ie(e, t) {
  const n = dt(e);
  return n.find((l) => l.key === t) ?? n.find((l) => l.field === t);
}
function fn(e, t, n, l = {}) {
  const o = n.map((a) => {
    const r = ie(e, a.key);
    if (r === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${a.key}`);
    const c = a.order === "desc" ? -1 : 1;
    if (r.sortKeys !== void 0) {
      const u = r.sortKeys.map((d) => ({
        value: (v) => d.field === void 0 ? te(l.functions, d.function, "function", [v]) : d.function !== void 0 ? te(l.functions, d.function, "function", [v[d.field], v]) : v[d.field],
        sign: d.direction === "desc" ? -1 : 1,
        nulls: d.nulls
      }));
      return (d, v) => {
        for (const g of u) {
          const m = Xe(g.value(d), g.value(v), g.sign * c, g.nulls);
          if (m !== 0) return m;
        }
        return 0;
      };
    }
    const { field: i, definition: f } = r, p = (u) => f.function !== void 0 ? te(l.functions, f.function, "function", [u[i], u]) : u[i];
    return (u, d) => Xe(p(u), p(d), c, f.nulls);
  });
  return o.length === 0 ? t : [...t].sort((a, r) => {
    for (const c of o) {
      const i = c(a, r);
      if (i !== 0) return i;
    }
    return 0;
  });
}
function vn(e, t) {
  return t.map((n) => {
    const l = ie(e, n.key);
    if (l === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${n.key}`);
    return n.order === "desc" ? `-${l.key}` : l.key;
  });
}
function yn(e, t) {
  const n = {};
  t.itemsPerPage > 0 && (n.limit = t.itemsPerPage, n.offset = (t.page - 1) * t.itemsPerPage);
  const l = vn(e, t.sort);
  l.length > 0 && (n.sort = l.join(","));
  for (const o of je(e))
    Ce(o, t.filters[o.name]) && (n[o.name] = t.filters[o.name]);
  return n;
}
const ue = (e) => e.form ?? {}, mt = (e) => e.form ?? {};
function pn(e) {
  const { label: t, hint: n } = ue(e);
  return t === void 0 && n === void 0 ? e : Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    ...t !== void 0 ? { label: t } : {},
    ...n !== void 0 ? { description: n } : {}
  });
}
const Qe = /* @__PURE__ */ Symbol("vuetify-bridge models"), gn = () => {
};
function ft(e) {
  const t = H(Qe, void 0), n = y(() => {
    const l = e();
    return l !== void 0 ? We(l) : t === void 0 ? gn : G(t) ? t.value : We(t);
  });
  return Me(Qe, n), n;
}
const bn = /* @__PURE__ */ Symbol("vuetify-bridge references");
function vt() {
  return H(bn, void 0);
}
const _e = (e, t) => e === t || JSON.stringify(e) === JSON.stringify(t);
function oe(e, t, n) {
  const l = Z(Ye(e(), t.value));
  return z(l, (o) => {
    const a = $e(e(), o);
    a.ok && !_e(a.value, t.value) && (t.value = a.value);
  }), z([t, e], ([o]) => {
    const a = $e(e(), l.value);
    (!a.ok || !_e(a.value, o)) && (l.value = Ye(e(), o));
  }, { deep: !0 }), {
    input: l,
    kind: y(() => B(e())),
    label: y(() => L(e())),
    hint: y(() => e().description),
    required: y(() => de(e())),
    rules: y(() => en(e(), n()))
  };
}
const hn = /* @__PURE__ */ E({
  __name: "ModelBooleanField",
  props: /* @__PURE__ */ w({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = N(e, "modelValue"), { input: l, label: o, hint: a, rules: r } = oe(() => t.field, n, () => t.messages);
    return (c, i) => (h(), S(s(tt), {
      modelValue: s(l),
      "onUpdate:modelValue": i[0] || (i[0] = (f) => G(l) ? l.value = f : null),
      label: s(o),
      hint: s(a),
      "persistent-hint": s(a) !== void 0,
      rules: s(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "persistent-hint", "rules", "readonly"]));
  }
}), kn = /* @__PURE__ */ E({
  __name: "ModelInputControl",
  props: /* @__PURE__ */ w({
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
    const t = e, n = N(e, "modelValue"), { input: l, label: o, hint: a, rules: r } = oe(() => t.field, n, () => t.messages);
    return (c, i) => (h(), S(Q(e.control), {
      modelValue: s(l),
      "onUpdate:modelValue": i[0] || (i[0] = (f) => G(l) ? l.value = f : null),
      label: s(o),
      hint: s(a),
      rules: s(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"]));
  }
}), Se = /* @__PURE__ */ Symbol("FormComponents"), yt = (e) => (t) => typeof t != "string" ? t : e()[t] ?? Q(t);
function $n(e) {
  const t = H(Se, {}), n = y(() => ({ ...s(t), ...e() }));
  return Me(Se, n), yt(() => n.value);
}
function Vn() {
  const e = H(Se, {});
  return yt(() => s(e));
}
const pt = /* @__PURE__ */ Symbol("FormFields");
function Sn(e) {
  Me(pt, e);
}
function Mn() {
  const e = H(pt, void 0);
  if (e === void 0) throw new Error("ModelFormField must be inside a ModelForm or ModelFields");
  return e;
}
function et(e, t) {
  if (typeof e == "string") return !1;
  const n = e.props;
  return Array.isArray(n) ? n.includes(t) : typeof n == "object" && n !== null && t in n;
}
const Tn = E({
  name: "ModelFormField",
  inheritAttrs: !1,
  props: {
    /** Name of the field. */
    name: { type: String, required: !0 },
    /** The field itself, instead of looking it up by name. */
    field: { type: Object, default: void 0 }
  },
  setup(e, { attrs: t }) {
    const n = Mn(), l = Vn(), o = y(() => {
      if (e.field !== void 0) return e.field;
      const a = n.model(), r = a.fields.find((c) => c.name === e.name);
      if (r === void 0) throw new Error(`Model ${a.metadata.name} has no field ${e.name}`);
      return r;
    });
    return () => {
      const a = ue(o.value), r = pn(o.value), c = n.mode();
      if (a.hidden === !0 || !rt(r, c)) return null;
      const i = n.record.value[r.name], f = (g) => n.update(r.name, g), p = !Gt(r, c), u = n.messages(), d = n.slots[`field.${r.name}`], v = () => {
        if (d !== void 0) return d({ field: r, value: i, update: f, readonly: p });
        const g = { ...a.props, ...t, modelValue: i, "onUpdate:modelValue": f, field: r, readonly: p, messages: u };
        if (a.control === void 0) return ae(bt, { ...g, mode: c });
        const m = l(a.control);
        return et(m, "field") ? ae(m, et(m, "mode") ? { ...g, mode: c } : g) : ae(kn, { ...g, control: m });
      };
      return a.row === void 0 ? v() : ae(
        l(a.row),
        { field: r, value: i, update: f, readonly: p, mode: c, record: n.record.value },
        { default: v }
      );
    };
  }
}), Le = /* @__PURE__ */ E({
  __name: "ModelFields",
  props: /* @__PURE__ */ w({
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
    const t = e, n = N(e, "modelValue"), l = Te(), o = y(() => it(t.model, t.fields ?? mt(t.model).order, t.exclude).filter((p) => rt(p, t.mode) && ue(p).hidden !== !0)), a = y(() => nn(t.model, n.value, t.messages)), r = [() => a.value.length === 0 || a.value[0]], c = /* @__PURE__ */ new Set(["longText", "json", "tags", "multiEnum", "object", "objectList"]), i = (p) => ue(p).cols ?? (c.has(B(p)) ? 12 : 6);
    function f(p, u) {
      n.value = { ...n.value, [p]: u };
    }
    return Sn({
      model: () => t.model,
      record: n,
      update: f,
      mode: () => t.mode,
      messages: () => t.messages,
      slots: l
    }), (p, u) => (h(), I(J, null, [
      X(p.$slots, "default", {
        fields: o.value,
        record: n.value,
        update: f,
        mode: e.mode
      }, () => [
        T(s(wt), null, {
          default: V(() => [
            (h(!0), I(J, null, Y(o.value, (d) => (h(), S(s(At), {
              key: d.name,
              cols: "12",
              md: i(d)
            }, {
              default: V(() => [
                T(s(Tn), {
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
      (h(!0), I(J, null, Y(a.value, (d) => (h(), S(s(Et), {
        key: d,
        type: "error",
        variant: "tonal",
        density: "compact",
        class: "mb-2"
      }, {
        default: V(() => [
          C(j(d), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      T(s(Oe), {
        "model-value": n.value,
        rules: r,
        class: "d-none",
        "hide-details": ""
      }, null, 8, ["model-value"])
    ], 64));
  }
}), xn = /* @__PURE__ */ E({
  __name: "ModelObjectField",
  props: /* @__PURE__ */ w({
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
    const t = e, n = N(e, "modelValue"), l = y(() => L(t.field)), o = y(() => de(t.field)), a = y(() => ce(t.field, t.messages)), r = Z(!1), c = y(() => t.readonly ? "view" : r.value ? "create" : t.mode ?? "edit");
    function i() {
      r.value = !0, n.value = we(t.model);
    }
    function f() {
      r.value = !1, n.value = null;
    }
    return (p, u) => (h(), S(s(Oe), {
      "model-value": n.value,
      rules: a.value,
      class: "model-object-field"
    }, {
      default: V(() => [
        T(s(ge), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: V(() => [
            T(s(be), null, {
              append: V(() => [
                n.value == null && !e.readonly ? (h(), S(s(P), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: i
                }, {
                  default: V(() => [...u[1] || (u[1] = [
                    C("Add", -1)
                  ])]),
                  _: 1
                })) : n.value != null && !e.readonly && !o.value ? (h(), S(s(P), {
                  key: 1,
                  variant: "text",
                  size: "small",
                  "prepend-icon": "$delete",
                  onClick: f
                }, {
                  default: V(() => [...u[2] || (u[2] = [
                    C("Remove", -1)
                  ])]),
                  _: 1
                })) : D("", !0)
              ]),
              default: V(() => [
                T(s(he), { class: "text-body-1" }, {
                  default: V(() => [
                    C(j(l.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), S(s(nt), { key: 0 }, {
                  default: V(() => [
                    C(j(e.field.description), 1)
                  ]),
                  _: 1
                })) : D("", !0)
              ]),
              _: 1
            }),
            n.value != null ? (h(), S(s(ke), { key: 0 }, {
              default: V(() => [
                T(Le, {
                  modelValue: n.value,
                  "onUpdate:modelValue": u[0] || (u[0] = (d) => n.value = d),
                  model: e.model,
                  mode: c.value,
                  messages: e.messages
                }, null, 8, ["modelValue", "model", "mode", "messages"])
              ]),
              _: 1
            })) : D("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["model-value", "rules"]));
  }
}), On = {
  key: 0,
  class: "text-medium-emphasis"
}, Fn = /* @__PURE__ */ E({
  __name: "ModelObjectListField",
  props: /* @__PURE__ */ w({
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
    const t = e, n = N(e, "modelValue"), l = y(() => n.value ?? []), o = y(() => L(t.field)), a = y(() => L({ name: t.model.metadata.name })), r = y(() => ce(t.field, t.messages));
    let c = 0;
    const i = Z([]), f = Z(/* @__PURE__ */ new Set());
    z(() => l.value.length, (m) => {
      i.value.length !== m && (i.value = Array.from({ length: m }, () => c++));
    }, { immediate: !0 });
    const p = (m) => t.readonly ? "view" : f.value.has(i.value[m]) ? "create" : t.mode ?? "edit";
    function u(m, F) {
      n.value = l.value.map((b, k) => k === m ? F : b);
    }
    function d() {
      const m = c++;
      i.value = [...i.value, m], f.value = new Set(f.value).add(m), n.value = [...l.value, we(t.model)];
    }
    function v(m) {
      i.value = i.value.filter((F, b) => b !== m), n.value = l.value.filter((F, b) => b !== m);
    }
    function g(m, F) {
      const b = (k) => {
        const O = [...k];
        return [O[m], O[m + F]] = [O[m + F], O[m]], O;
      };
      i.value = b(i.value), n.value = b(l.value);
    }
    return (m, F) => (h(), S(s(Oe), {
      "model-value": l.value,
      rules: r.value,
      class: "model-object-list-field"
    }, {
      default: V(() => [
        T(s(ge), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: V(() => [
            T(s(be), null, {
              append: V(() => [
                e.readonly ? D("", !0) : (h(), S(s(P), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: d
                }, {
                  default: V(() => [
                    C(" Add " + j(a.value.toLowerCase()), 1)
                  ]),
                  _: 1
                }))
              ]),
              default: V(() => [
                T(s(he), { class: "text-body-1" }, {
                  default: V(() => [
                    C(j(o.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), S(s(nt), { key: 0 }, {
                  default: V(() => [
                    C(j(e.field.description), 1)
                  ]),
                  _: 1
                })) : D("", !0)
              ]),
              _: 1
            }),
            T(s(ke), null, {
              default: V(() => [
                l.value.length === 0 ? (h(), I("p", On, "No " + j(a.value.toLowerCase()) + " items.", 1)) : D("", !0),
                (h(!0), I(J, null, Y(l.value, (b, k) => (h(), S(s(ge), {
                  key: i.value[k],
                  variant: "tonal",
                  class: "mb-3",
                  "aria-label": `${a.value} ${k + 1}`
                }, {
                  default: V(() => [
                    T(s(be), null, xe({
                      default: V(() => [
                        T(s(he), { class: "text-body-2" }, {
                          default: V(() => [
                            C(j(a.value) + " " + j(k + 1), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, [
                      e.readonly ? void 0 : {
                        name: "append",
                        fn: V(() => [
                          T(s(P), {
                            icon: "$expand",
                            variant: "text",
                            size: "small",
                            disabled: k === l.value.length - 1,
                            "aria-label": `Move ${a.value} ${k + 1} down`,
                            onClick: (O) => g(k, 1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          T(s(P), {
                            icon: "$collapse",
                            variant: "text",
                            size: "small",
                            disabled: k === 0,
                            "aria-label": `Move ${a.value} ${k + 1} up`,
                            onClick: (O) => g(k, -1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          T(s(P), {
                            icon: "$delete",
                            variant: "text",
                            size: "small",
                            "aria-label": `Remove ${a.value} ${k + 1}`,
                            onClick: (O) => v(k)
                          }, null, 8, ["aria-label", "onClick"])
                        ]),
                        key: "0"
                      }
                    ]), 1024),
                    T(s(ke), null, {
                      default: V(() => [
                        T(Le, {
                          "model-value": b,
                          model: e.model,
                          mode: p(k),
                          messages: e.messages,
                          "onUpdate:modelValue": (O) => u(k, O)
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
}), Nn = /* @__PURE__ */ E({
  __name: "ModelReferenceField",
  props: /* @__PURE__ */ w({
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
    const t = e, n = N(e, "modelValue"), l = vt(), o = y(() => Ne(t.field)), a = Z([]), r = Z(!1), c = y(() => ce(t.field, t.messages)), i = y(() => de(t.field)), f = (b) => b != null && b !== "", p = () => a.value.find((b) => b.value === n.value);
    function u(b) {
      const k = p();
      return k !== void 0 && !b.some((O) => O.value === k.value) ? [k, ...b] : b;
    }
    let d = 0;
    async function v(b) {
      if (l === void 0 || o.value === void 0) return;
      const k = ++d;
      r.value = !0;
      try {
        const O = await l.search(o.value, b);
        k === d && (a.value = u(O));
      } catch {
      } finally {
        k === d && (r.value = !1);
      }
    }
    async function g() {
      if (!f(n.value) || p() !== void 0 || l === void 0 || o.value === void 0) return;
      const b = n.value;
      let k;
      try {
        k = await l.get(o.value, b);
      } catch {
        k = void 0;
      }
      n.value === b && p() === void 0 && (a.value = [k ?? { value: b, title: `#${String(b)}` }, ...a.value]);
    }
    let m;
    function F(b) {
      b !== null && b === p()?.title || (clearTimeout(m), m = setTimeout(() => v(b ?? ""), t.debounce));
    }
    return xt(async () => {
      await g(), await v("");
    }), z(n, g), z(o, () => v("")), (b, k) => (h(), S(s(jt), {
      modelValue: n.value,
      "onUpdate:modelValue": k[0] || (k[0] = (O) => n.value = O),
      items: a.value,
      label: s(L)(e.field),
      hint: e.field.description,
      rules: c.value,
      readonly: e.readonly,
      loading: r.value,
      clearable: !i.value && !e.readonly,
      "no-filter": "",
      "onUpdate:search": F
    }, null, 8, ["modelValue", "items", "label", "hint", "rules", "readonly", "loading", "clearable"]));
  }
}), wn = /* @__PURE__ */ Symbol("vuetify-bridge enum titles");
function An() {
  const e = H(wn, void 0);
  return (t, n) => {
    const l = s(e);
    return l !== void 0 ? l(t, n) : t;
  };
}
const ve = /* @__PURE__ */ E({
  __name: "ModelSelectField",
  props: /* @__PURE__ */ w({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = N(e, "modelValue"), { input: l, kind: o, label: a, hint: r, required: c, rules: i } = oe(() => t.field, n, () => t.messages), f = An(), p = y(() => (Fe(t.field) ?? []).map((u) => ({ value: u, title: f(u, t.field) })));
    return (u, d) => s(o) === "tags" ? (h(), S(s(Ct), {
      key: 0,
      modelValue: s(l),
      "onUpdate:modelValue": d[0] || (d[0] = (v) => G(l) ? l.value = v : null),
      label: s(a),
      hint: s(r),
      rules: s(i),
      readonly: e.readonly,
      multiple: "",
      chips: "",
      "closable-chips": "",
      "hide-no-data": ""
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"])) : (h(), S(s(lt), {
      key: 1,
      modelValue: s(l),
      "onUpdate:modelValue": d[1] || (d[1] = (v) => G(l) ? l.value = v : null),
      items: p.value,
      multiple: s(o) === "multiEnum",
      chips: s(o) === "multiEnum",
      clearable: !s(c) && !e.readonly,
      label: s(a),
      hint: s(r),
      rules: s(i),
      readonly: e.readonly
    }, null, 8, ["modelValue", "items", "multiple", "chips", "clearable", "label", "hint", "rules", "readonly"]));
  }
}), W = /* @__PURE__ */ E({
  __name: "ModelTextField",
  props: /* @__PURE__ */ w({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = N(e, "modelValue"), { input: l, kind: o, label: a, hint: r, rules: c } = oe(() => t.field, n, () => t.messages), i = {
      integer: "number",
      number: "number",
      date: "date",
      time: "time",
      datetime: "datetime-local"
    }, f = y(() => i[o.value] ?? "text"), p = y(() => {
      switch (o.value) {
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
    }), u = y(() => t.field.type === "STRING" && typeof t.field.parameters?.length == "number" ? t.field.parameters.length : void 0);
    return (d, v) => (h(), S(s(ot), {
      modelValue: s(l),
      "onUpdate:modelValue": v[0] || (v[0] = (g) => G(l) ? l.value = g : null),
      type: f.value,
      step: p.value,
      counter: u.value,
      label: s(a),
      hint: s(r),
      rules: s(c),
      readonly: e.readonly
    }, null, 8, ["modelValue", "type", "step", "counter", "label", "hint", "rules", "readonly"]));
  }
}), En = /* @__PURE__ */ E({
  __name: "ModelTextareaField",
  props: /* @__PURE__ */ w({
    field: {},
    readonly: { type: Boolean },
    messages: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = N(e, "modelValue"), { input: l, kind: o, label: a, hint: r, rules: c } = oe(() => t.field, n, () => t.messages);
    return (i, f) => (h(), S(s(Lt), {
      modelValue: s(l),
      "onUpdate:modelValue": f[0] || (f[0] = (p) => G(l) ? l.value = p : null),
      class: Ot({ "model-json-field": s(o) !== "longText" }),
      label: s(a),
      hint: s(r),
      rules: s(c),
      readonly: e.readonly,
      "auto-grow": "",
      rows: "3"
    }, null, 8, ["modelValue", "class", "label", "hint", "rules", "readonly"]));
  }
}), gt = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, o] of t)
    n[l] = o;
  return n;
}, ye = /* @__PURE__ */ gt(En, [["__scopeId", "data-v-9ba3dee9"]]), bt = /* @__PURE__ */ E({
  __name: "ModelField",
  props: /* @__PURE__ */ w({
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
    const t = e, n = N(e, "modelValue"), l = {
      integer: W,
      number: W,
      text: W,
      date: W,
      time: W,
      datetime: W,
      longText: ye,
      json: ye,
      boolean: hn,
      enum: ve,
      multiEnum: ve,
      tags: ve,
      object: xn,
      objectList: Fn
    }, o = ft(() => t.models), a = vt(), r = y(() => B(t.field)), c = y(() => {
      const f = Jt(t.field);
      return f !== void 0 ? o.value(f) : void 0;
    }), i = y(() => {
      if (a !== void 0 && Ne(t.field) !== void 0) return Nn;
      if (r.value !== "unsupported")
        return (r.value === "object" || r.value === "objectList") && c.value === void 0 ? ye : l[r.value];
    });
    return (f, p) => i.value === void 0 ? (h(), S(s(ot), {
      key: 0,
      "model-value": s(Ve)(e.field, n.value),
      label: s(L)(e.field),
      hint: e.field.description,
      readonly: ""
    }, null, 8, ["model-value", "label", "hint"])) : c.value !== void 0 ? (h(), S(Q(i.value), {
      key: 1,
      modelValue: n.value,
      "onUpdate:modelValue": p[0] || (p[0] = (u) => n.value = u),
      field: e.field,
      model: c.value,
      mode: e.mode,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "model", "mode", "readonly", "messages"])) : (h(), S(Q(i.value), {
      key: 2,
      modelValue: n.value,
      "onUpdate:modelValue": p[1] || (p[1] = (u) => n.value = u),
      field: e.field,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "readonly", "messages"]));
  }
}), jn = {
  key: 1,
  class: "d-flex ga-2"
}, zn = /* @__PURE__ */ E({
  __name: "ModelForm",
  props: /* @__PURE__ */ w({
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
  emits: /* @__PURE__ */ w(["submit", "cancel"], ["update:modelValue"]),
  setup(e, { expose: t, emit: n }) {
    const l = e, o = N(e, "modelValue"), a = n;
    ft(() => l.models);
    const r = $n(() => l.components), c = Te(), i = y(() => Object.keys(c).filter((m) => m.startsWith("field."))), f = y(() => mt(l.model)), p = y(() => ({
      submit: v,
      cancel: g,
      validate: d,
      mode: l.mode,
      record: o.value,
      submitText: l.submitText ?? f.value.submitText ?? "Save",
      cancelText: l.cancelText ?? f.value.cancelText ?? "Cancel"
    })), u = Z();
    async function d() {
      return (await u.value?.validate())?.valid ?? !1;
    }
    async function v() {
      await d() && a("submit", o.value);
    }
    function g() {
      a("cancel");
    }
    return z(() => l.mode, (m) => {
      m === "create" && (o.value = { ...we(l.model), ...o.value });
    }, { immediate: !0 }), t({
      validate: d,
      resetValidation: () => u.value?.resetValidation()
    }), (m, F) => (h(), S(s(It), {
      ref_key: "form",
      ref: u,
      onSubmit: Ft(v, ["prevent"])
    }, {
      default: V(() => [
        T(Le, {
          modelValue: o.value,
          "onUpdate:modelValue": F[0] || (F[0] = (b) => o.value = b),
          model: e.model,
          mode: e.mode,
          fields: e.fields,
          exclude: e.exclude,
          messages: e.messages
        }, xe({ _: 2 }, [
          s(c).default ? {
            name: "default",
            fn: V((b) => [
              X(m.$slots, "default", _(pe(b)))
            ]),
            key: "0"
          } : void 0,
          Y(i.value, (b) => ({
            name: b,
            fn: V((k) => [
              X(m.$slots, b, _(pe(k)))
            ])
          }))
        ]), 1032, ["modelValue", "model", "mode", "fields", "exclude", "messages"]),
        e.mode !== "view" ? X(m.$slots, "actions", _(se({ key: 0 }, p.value)), () => [
          e.hideActions ? D("", !0) : (h(), I(J, { key: 0 }, [
            f.value.actions !== void 0 ? (h(), S(Q(s(r)(f.value.actions)), _(se({ key: 0 }, p.value)), null, 16)) : (h(), I("div", jn, [
              T(s(Dt)),
              T(s(P), {
                variant: "text",
                onClick: g
              }, {
                default: V(() => [
                  C(j(p.value.cancelText), 1)
                ]),
                _: 1
              }),
              T(s(P), {
                type: "submit",
                color: "primary"
              }, {
                default: V(() => [
                  C(j(p.value.submitText), 1)
                ]),
                _: 1
              })
            ]))
          ], 64))
        ]) : D("", !0)
      ]),
      _: 3
    }, 512));
  }
}), Cn = /* @__PURE__ */ Symbol("vuetify-bridge list texts");
function Ln(e) {
  const t = H(Cn, void 0);
  return y(() => an(s(t), e()));
}
const In = { class: "model-table-filters d-flex flex-wrap align-center ga-3" }, Dn = {
  key: 0,
  class: "d-flex align-center"
}, Un = /* @__PURE__ */ E({
  __name: "ModelTableFilters",
  props: /* @__PURE__ */ w({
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
    const t = e, n = Ln(() => t.texts), l = N(e, "filters"), o = N(e, "sort"), a = y(() => t.filterOptions.filter((v) => v.input === "value")), r = y(() => t.filterOptions.filter((v) => v.input === "switch")), c = y(() => t.filterOptions.some((v) => Ce(v, l.value[v.name])));
    function i(v, g) {
      const m = { ...l.value };
      g == null || g === "" || g === !1 ? delete m[v] : m[v] = g, l.value = m;
    }
    const f = y(() => t.sortOptions.find((v) => v.key === o.value[0]?.key)), p = y(() => t.sortOptions.map((v) => ({ title: rn(t.model, v, n.value), value: v.key })));
    function u(v) {
      const g = t.sortOptions.find((m) => m.key === v);
      o.value = g !== void 0 ? [{ key: g.key, order: g.directions[0] }] : [];
    }
    function d() {
      const [v, ...g] = o.value;
      o.value = [{ key: v.key, order: v.order === "asc" ? "desc" : "asc" }, ...g];
    }
    return (v, g) => (h(), I("div", In, [
      (h(!0), I(J, null, Y(a.value, (m) => (h(), S(bt, {
        key: m.name,
        field: s(un)(e.model, m, s(n)),
        "model-value": l.value[m.name] ?? null,
        class: "model-table-filter",
        density: "compact",
        variant: "outlined",
        "hide-details": "",
        clearable: "",
        "onUpdate:modelValue": (F) => i(m.name, F)
      }, null, 8, ["field", "model-value", "onUpdate:modelValue"]))), 128)),
      (h(!0), I(J, null, Y(r.value, (m) => (h(), S(s(tt), {
        key: m.name,
        label: s(ct)(e.model, m, s(n)),
        "model-value": l.value[m.name] === !0,
        class: "flex-grow-0",
        density: "compact",
        "hide-details": "",
        "onUpdate:modelValue": (F) => i(m.name, F === !0)
      }, null, 8, ["label", "model-value", "onUpdate:modelValue"]))), 128)),
      e.sortOptions.length > 0 ? (h(), I("div", Dn, [
        T(s(lt), {
          "model-value": f.value?.key ?? null,
          items: p.value,
          label: s(n).sortBy,
          class: "model-table-filter",
          density: "compact",
          variant: "outlined",
          "hide-details": "",
          clearable: "",
          "onUpdate:modelValue": u
        }, null, 8, ["model-value", "items", "label"]),
        f.value !== void 0 && f.value.directions.length > 1 ? (h(), S(s(P), {
          key: 0,
          icon: o.value[0].order === "asc" ? "$sortAsc" : "$sortDesc",
          "aria-label": o.value[0].order === "asc" ? s(n).ascending : s(n).descending,
          variant: "text",
          size: "small",
          onClick: d
        }, null, 8, ["icon", "aria-label"])) : D("", !0)
      ])) : D("", !0),
      c.value ? (h(), S(s(P), {
        key: 1,
        variant: "text",
        size: "small",
        onClick: g[0] || (g[0] = (m) => l.value = {})
      }, {
        default: V(() => [
          C(j(s(n).clearFilters), 1)
        ]),
        _: 1
      })) : D("", !0)
    ]));
  }
}), Pn = /* @__PURE__ */ gt(Un, [["__scopeId", "data-v-9d6af9eb"]]), Rn = { class: "model-table" }, Yn = /* @__PURE__ */ E({
  inheritAttrs: !1,
  __name: "ModelTable",
  props: /* @__PURE__ */ w({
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
  emits: /* @__PURE__ */ w(["update:query"], ["update:filters", "update:sort", "update:page", "update:itemsPerPage"]),
  setup(e, { emit: t }) {
    const n = e, l = N(e, "filters"), o = N(e, "sort"), a = N(e, "page"), r = N(e, "itemsPerPage"), c = t, i = Te(), f = /* @__PURE__ */ new Set(["integer", "number"]), p = /* @__PURE__ */ new Set(["json", "object", "objectList", "tags", "multiEnum", "unsupported"]), u = y(() => it(n.model, n.fields, n.exclude)), d = y(() => sn(n.model)), v = y(() => n.itemsLength !== void 0), g = y(() => d.value ? dt(n.model) : []), m = y(() => d.value ? je(n.model) : []), F = y(() => new Set(g.value.map(($) => $.field).filter(Boolean))), b = y(() => new Set(u.value.map(($) => $.name))), k = ($) => g.value.find((M) => M.key === $) ?? g.value.find((M) => M.field === $), O = y(() => g.value.filter(($) => $.field === void 0 || !b.value.has($.field) ? !0 : $.key !== k($.field)?.key)), ht = y(() => u.value.map(($) => {
      const M = B($);
      return {
        title: L($),
        key: $.name,
        align: f.has(M) ? "end" : "start",
        sortable: d.value ? F.value.has($.name) : !p.has(M)
      };
    }));
    function Ie($, M) {
      return M === void 0 ? $.directions[0] : M === $.directions[0] ? $.directions[1] : void 0;
    }
    const me = y({
      get: () => o.value.map(($) => {
        const M = ie(n.model, $.key)?.field;
        return M !== void 0 && b.value.has(M) ? { key: M, order: $.order } : $;
      }),
      set: ($) => {
        const M = me.value, x = (A) => o.value.find((U) => ie(n.model, U.key)?.field === A), K = $.flatMap((A) => {
          const U = k(A.key);
          if (U === void 0) return [A];
          const q = x(A.key);
          if (q !== void 0 && M.some((Be) => Be.key === A.key && Be.order === A.order)) return [q];
          const Re = Ie(U, q?.order);
          return Re === void 0 ? [] : [{ key: A.key, order: Re }];
        });
        if (!$.some((A) => !M.some((U) => U.key === A.key)))
          for (const A of M.filter((U) => !$.some((q) => q.key === U.key))) {
            const U = k(A.key), q = U !== void 0 ? Ie(U, x(A.key)?.order) : void 0;
            q !== void 0 && K.push({ key: A.key, order: q });
          }
        o.value = K;
      }
    }), De = y(() => ({ functions: n.functions, predicates: n.predicates })), Ue = y(() => mn(n.model, n.items, l.value, De.value)), Pe = y(() => fn(n.model, Ue.value, o.value, De.value)), kt = y(() => r.value <= 0 ? Pe.value : Pe.value.slice((a.value - 1) * r.value, a.value * r.value)), $t = y(() => !d.value || v.value ? n.items : kt.value), Vt = y(() => d.value && !v.value ? Ue.value.length : n.itemsLength);
    z(l, () => {
      a.value = 1;
    }, { deep: !0 }), z([d, v, o, l, a, r], () => {
      d.value && v.value && c("update:query", yn(n.model, { sort: o.value, filters: l.value, page: a.value, itemsPerPage: r.value }));
    }, { immediate: !0, deep: !0 });
    const St = y(() => n.itemKey ?? Zt(n.model) ?? "id"), Mt = y(() => new Set(u.value.map(($) => `item.${$.name}`))), Tt = y(() => Object.keys(i).filter(($) => !Mt.value.has($)));
    return ($, M) => (h(), I("div", Rn, [
      d.value && e.filterBar && (m.value.length > 0 || O.value.length > 0) ? (h(), S(Pn, {
        key: 0,
        filters: l.value,
        "onUpdate:filters": M[0] || (M[0] = (x) => l.value = x),
        sort: o.value,
        "onUpdate:sort": M[1] || (M[1] = (x) => o.value = x),
        model: e.model,
        "filter-options": m.value,
        "sort-options": O.value,
        texts: e.texts,
        class: "mb-2"
      }, null, 8, ["filters", "sort", "model", "filter-options", "sort-options", "texts"])) : D("", !0),
      (h(), S(Q(d.value || e.itemsLength !== void 0 ? s(Ut) : s(Pt)), se($.$attrs, {
        page: a.value,
        "onUpdate:page": M[2] || (M[2] = (x) => a.value = x),
        "items-per-page": r.value,
        "onUpdate:itemsPerPage": M[3] || (M[3] = (x) => r.value = x),
        headers: ht.value,
        items: $t.value,
        "item-value": St.value,
        "items-length": Vt.value
      }, Nt(d.value ? { "update:sortBy": (x) => {
        me.value = x;
      } } : {}), {
        "sort-by": d.value ? me.value : void 0
      }), xe({ _: 2 }, [
        Y(u.value, (x) => ({
          name: `item.${x.name}`,
          fn: V((K) => [
            X($.$slots, `item.${x.name}`, se(K, {
              field: x,
              formatted: s(Ve)(x, K.value, e.locale)
            }), () => [
              C(j(s(Ve)(x, K.value, e.locale)), 1)
            ])
          ])
        })),
        Y(Tt.value, (x) => ({
          name: x,
          fn: V((K) => [
            X($.$slots, x, _(pe(K ?? {})))
          ])
        }))
      ]), 1040, ["page", "items-per-page", "headers", "items", "item-value", "items-length", "sort-by"]))
    ]));
  }
});
export {
  wn as EnumTitlesKey,
  Se as FormComponentsKey,
  at as INTEGER_RANGES,
  Cn as ListTextsKey,
  hn as ModelBooleanField,
  bt as ModelField,
  Le as ModelFields,
  zn as ModelForm,
  Tn as ModelFormField,
  kn as ModelInputControl,
  xn as ModelObjectField,
  Fn as ModelObjectListField,
  Nn as ModelReferenceField,
  ve as ModelSelectField,
  Yn as ModelTable,
  Pn as ModelTableFilters,
  W as ModelTextField,
  ye as ModelTextareaField,
  Qe as ModelsKey,
  bn as ReferencesKey,
  on as defaultListTexts,
  Je as defaultMessages,
  we as emptyRecord,
  Fe as enumValues,
  R as fieldConstraints,
  B as fieldKind,
  L as fieldLabel,
  ce as fieldRules,
  un as filterField,
  ct as filterLabel,
  mn as filterRows,
  Ne as foreignKeyOf,
  pn as formField,
  mt as formOf,
  ue as formOptions,
  Ve as formatValue,
  $e as fromInput,
  sn as hasListOptions,
  st as humanize,
  en as inputRules,
  Gt as isEditable,
  ne as isEmpty,
  Ce as isFilterOn,
  de as isRequired,
  rt as isVisible,
  je as listFilterOptions,
  yn as listQuery,
  dt as listSortOptions,
  Zt as primaryKeyField,
  nn as recordErrors,
  Jt as referencedModel,
  an as resolveListTexts,
  Ae as resolveMessages,
  it as selectFields,
  rn as sortLabel,
  ie as sortOptionOf,
  vn as sortParameter,
  fn as sortRows,
  Ye as toInput,
  We as toResolver,
  An as useEnumTitle,
  oe as useFieldInput,
  Vn as useFormComponents,
  Mn as useFormFields,
  Ln as useListTexts,
  ft as useModels,
  vt as useReferences
};

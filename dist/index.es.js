import { inject as J, computed as y, isRef as z, provide as $e, ref as Y, watch as R, defineComponent as A, mergeModels as w, useModel as N, createBlock as S, openBlock as h, unref as s, resolveDynamicComponent as H, h as ne, useSlots as Ve, createElementBlock as L, Fragment as q, renderSlot as Z, createVNode as x, withCtx as k, renderList as B, createTextVNode as j, toDisplayString as E, createCommentVNode as I, createSlots as ke, onMounted as St, normalizeClass as Mt, withModifiers as Tt, normalizeProps as W, guardReactiveProps as me, mergeProps as le, toHandlers as xt } from "vue";
import { VCheckbox as We, VRow as Ot, VCol as Ft, VAlert as Nt, VInput as Se, VCard as fe, VCardItem as ve, VCardTitle as ye, VCardSubtitle as Xe, VBtn as D, VCardText as pe, VAutocomplete as wt, VCombobox as At, VSelect as Qe, VTextField as _e, VTextarea as Et, VForm as jt, VSpacer as Ct, VDataTableServer as Lt, VDataTable as It } from "vuetify/components";
import { sortOptions as Dt, filterOptions as Ut } from "model-algebra-common";
const et = /* @__PURE__ */ new Map([
  ["integer", void 0],
  ["INT16", [-32768, 32767]],
  ["INT32", [-2147483648, 2147483647]],
  ["INT64", void 0]
]), Pt = /* @__PURE__ */ new Set(["number", "FLOAT32", "FLOAT64", "DECIMAL"]), Rt = /* @__PURE__ */ new Set(["string", "STRING", "UUID", "DURATION"]), Bt = /* @__PURE__ */ new Set(["DATETIME", "TIMESTAMP", "TIMESTAMP_TZ"]), Kt = /* @__PURE__ */ new Set(["JSON", "UNION", "object", "array"]);
function U(e) {
  const t = e.constraints;
  return t == null ? {} : Array.isArray(t) ? Object.fromEntries(t.map((n) => [n.name, n.value])) : t;
}
function Me(e) {
  const t = U(e).enum;
  if (Array.isArray(t)) return t;
  const n = e.type === "ARRAY" ? e.parameters?.items : e, l = n?.type === "ENUM" ? n.parameters?.values : void 0;
  return Array.isArray(l) ? l : void 0;
}
function ue(e) {
  const t = e.type;
  return et.has(t) ? "integer" : Pt.has(t) ? "number" : Rt.has(t) ? "text" : t === "TEXT" ? "longText" : t === "boolean" || t === "BOOLEAN" ? "boolean" : t === "ENUM" ? "enum" : t === "date" || t === "DATE" ? "date" : t === "TIME" ? "time" : Bt.has(t) ? "datetime" : t === "OBJECT" ? "object" : Kt.has(t) ? "json" : "unsupported";
}
function P(e) {
  if (e.type === "ARRAY") {
    if (Me(e) !== void 0) return "multiEnum";
    const t = e.parameters?.items, n = t !== void 0 ? ue(t) : "json";
    return n === "text" ? "tags" : n === "object" ? "objectList" : "json";
  }
  return U(e).enum !== void 0 && ue(e) === "text" ? "enum" : ue(e);
}
function Te(e) {
  const t = U(e), n = t.foreignKey ?? t.foreign_key;
  if (typeof n?.ref == "string")
    return { ref: n.ref, field: typeof n.field == "string" ? n.field : "id" };
}
function qt(e) {
  const t = e.type === "ARRAY" ? e.parameters?.items : e, n = t?.type === "OBJECT" ? t.parameters?.ref : void 0;
  return typeof n == "string" ? n : void 0;
}
function C(e) {
  return e.label ?? tt(e.name);
}
function tt(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((n) => n.length > 0).map((n, l) => {
    const a = n.length > 1 && n === n.toUpperCase() ? n : n.toLowerCase();
    return l === 0 ? a[0].toUpperCase() + a.slice(1) : a;
  }).join(" ");
}
function re(e) {
  const t = U(e);
  return t.nullable === !1 || t.required === !0;
}
function nt(e, t) {
  return !(t === "create" && U(e).identity !== void 0);
}
function zt(e, t) {
  if (t === "view" || P(e) === "unsupported") return !1;
  const n = U(e);
  return n.identity === "always" ? !1 : !(t === "edit" && (n.primaryKey === !0 || n.identity !== void 0));
}
function lt(e, t, n = []) {
  const l = new Map(e.fields.map((o) => [o.name, o]));
  return (t === void 0 ? e.fields : t.map((o) => {
    const r = l.get(o);
    if (r === void 0)
      throw new Error(`Model ${e.metadata.name} has no field ${o}`);
    return r;
  })).filter((o) => !n.includes(o.name));
}
function Yt(e) {
  const t = e.fields.find((l) => U(l).primaryKey === !0);
  if (t !== void 0) return t.name;
  const n = e.constraints?.find((l) => l.type === "primaryKey");
  return n?.fields?.length === 1 ? n.fields[0] : void 0;
}
function xe(e) {
  return Object.fromEntries(e.fields.map((t) => {
    const n = U(t).default, l = n !== null && typeof n == "object" && "value" in n ? n.value : null;
    return [t.name, l];
  }));
}
const X = (e, t = 2) => String(e).padStart(t, "0"), De = (e) => `${e.getFullYear()}-${X(e.getMonth() + 1)}-${X(e.getDate())}`, Ue = (e) => `${X(e.getHours())}:${X(e.getMinutes())}:${X(e.getSeconds())}`;
function Pe(e) {
  if (e instanceof Date) return e;
  if (typeof e == "string" && /(Z|[+-]\d\d:?\d\d)$/.test(e)) return new Date(e);
}
function _(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function Re(e, t) {
  const n = P(e);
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
      const l = Pe(t);
      return l !== void 0 ? De(l) : String(t).slice(0, 10);
    }
    case "time":
      return t instanceof Date ? Ue(t) : String(t);
    case "datetime": {
      const l = Pe(t);
      return l !== void 0 ? `${De(l)}T${Ue(l)}` : String(t).replace(" ", "T").slice(0, 19);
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
  const n = P(e);
  if (n === "multiEnum" || n === "tags")
    return { ok: !0, value: Array.isArray(t) ? t : [] };
  if (_(t)) return { ok: !0, value: null };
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
const Jt = {
  "=": "equal to",
  "!=": "different from",
  "<": "less than",
  "<=": "at most",
  ">": "greater than",
  ">=": "at least"
}, Be = {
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
  check: (e, t, n) => `${e} must be ${Jt[t]} ${n}`
};
function Oe(e) {
  return e === void 0 ? Be : { ...Be, ...e };
}
const Gt = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Zt = /^-?P(?!$)(\d+(\.\d+)?Y)?(\d+(\.\d+)?M)?(\d+(\.\d+)?W)?(\d+(\.\d+)?D)?(T(?=\d)(\d+(\.\d+)?H)?(\d+(\.\d+)?M)?(\d+(\.\d+)?S)?)?$/;
function Ht(e) {
  const [t, n] = String(e).split("e"), l = t.split(".")[1]?.length ?? 0;
  return Math.max(0, l - Number(n ?? 0));
}
const Wt = (e) => e instanceof Date ? !Number.isNaN(e.getTime()) : !Number.isNaN(new Date(String(e)).getTime());
function ie(e, t) {
  const n = Oe(t), l = C(e), a = P(e), o = U(e), r = e.parameters ?? {}, c = [], i = (u, d) => c.push((v) => u(v) || d);
  if ((a === "integer" || a === "number") && i((u) => typeof u == "number" && Number.isFinite(u), n.number(l)), a === "integer") {
    i((d) => Number.isInteger(d), n.integer(l));
    const u = et.get(e.type);
    u !== void 0 && (i((d) => d >= u[0], n.min(l, u[0])), i((d) => d <= u[1], n.max(l, u[1])));
  }
  if (e.type === "DECIMAL" && typeof r.scale == "number" && i((u) => Ht(u) <= r.scale, n.decimals(l, r.scale)), typeof o.min == "number" && i((u) => u >= o.min, n.min(l, o.min)), typeof o.max == "number" && i((u) => u <= o.max, n.max(l, o.max)), e.type === "STRING" && typeof r.length == "number" && i((u) => String(u).length <= r.length, n.maxLength(l, r.length)), e.type === "UUID" && i((u) => Gt.test(String(u)), n.uuid(l)), e.type === "DURATION" && i((u) => Zt.test(String(u)), n.duration(l)), typeof o.regex == "string" && e.type !== "ARRAY") {
    const u = new RegExp(o.regex);
    i((d) => u.test(String(d)), n.pattern(l, o.regex));
  }
  const f = Me(e);
  f !== void 0 && i(
    (u) => Array.isArray(u) ? u.every((d) => f.includes(d)) : f.includes(u),
    n.oneOf(l, f)
  ), (a === "date" || a === "datetime") && i(Wt, n.date(l));
  const p = re(e);
  return [(u) => {
    if (_(u)) return p ? n.required(l) : !0;
    for (const d of c) {
      const v = d(u);
      if (v !== !0) return v;
    }
    return !0;
  }];
}
function Xt(e, t) {
  const n = Oe(t), l = C(e), a = ie(e, t);
  return [(o) => {
    const r = ge(e, o);
    if (!r.ok) return n[r.error](l);
    for (const c of a) {
      const i = c(r.value);
      if (i !== !0) return i;
    }
    return !0;
  }];
}
const Ke = (e) => e instanceof Date ? e.getTime() : e;
function Qt(e, t, n) {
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
function _t(e, t, n) {
  const l = Oe(n), a = new Map(e.fields.map((c) => [c.name, c])), o = (c) => {
    const i = a.get(c);
    return i !== void 0 ? C(i) : c;
  }, r = [];
  for (const c of e.constraints ?? []) {
    if (c.type !== "check" || c.rule === void 0) continue;
    const i = c.rule, f = t[i.field], p = i.otherField !== void 0 ? t[i.otherField] : i.value;
    if (!(_(f) || _(p)) && !Qt(i.op, Ke(f), Ke(p))) {
      const u = i.otherField !== void 0 ? o(i.otherField) : String(i.value);
      r.push(l.check(o(i.field), i.op, u));
    }
  }
  return r;
}
const qe = 60;
function ze(e) {
  if (e instanceof Date) return e;
  const t = String(e), n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n !== null ? new Date(Number(n[1]), Number(n[2]) - 1, Number(n[3])) : new Date(t);
}
function be(e, t, n) {
  if (t == null) return "";
  switch (P(e)) {
    case "integer":
    case "number": {
      if (typeof t != "number") return String(t);
      const l = e.type === "DECIMAL" ? e.parameters?.scale : void 0;
      return new Intl.NumberFormat(n, typeof l == "number" ? { minimumFractionDigits: l, maximumFractionDigits: l } : { maximumFractionDigits: 20 }).format(t);
    }
    case "boolean":
      return t ? "Yes" : "No";
    case "date": {
      const l = ze(t);
      return Number.isNaN(l.getTime()) ? String(t) : l.toLocaleDateString(n);
    }
    case "datetime": {
      const l = ze(t);
      return Number.isNaN(l.getTime()) ? String(t) : l.toLocaleString(n);
    }
    case "multiEnum":
    case "tags":
      return Array.isArray(t) ? t.join(", ") : String(t);
    case "json":
    case "object":
    case "objectList": {
      const l = JSON.stringify(t);
      return l.length > qe ? `${l.slice(0, qe - 1)}…` : l;
    }
    case "unsupported":
      return t instanceof Uint8Array ? `${t.length} bytes` : String(t);
    default:
      return String(t);
  }
}
function Ye(e) {
  if (typeof e == "function") return e;
  const t = new Map(Array.isArray(e) ? e.map((n) => [n.metadata.name, n]) : Object.entries(e));
  return (n) => t.get(n);
}
const en = { "=": "=", "!=": "≠", "<": "<", "<=": "≤", ">": ">", ">=": "≥" }, Fe = (e) => {
  const t = tt(e);
  return t.charAt(0).toLowerCase() + t.slice(1);
}, tn = {
  sortBy: "Sort by",
  ascending: "Ascending",
  descending: "Descending",
  clearFilters: "Clear filters",
  name: Fe
};
function nn(...e) {
  return Object.assign({}, tn, ...e.filter((t) => t !== void 0));
}
const at = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function ln(e) {
  return e.fields.some((t) => t.sortable !== void 0 || t.filterable !== void 0) || e.sortings !== void 0 || e.filters !== void 0;
}
const ot = (e) => Dt(e), Ne = (e) => Ut(e);
function ee(e, t) {
  return e.fields.find((n) => n.name === t);
}
function an(e, t, n) {
  const l = n?.name ?? Fe;
  if (t.field === void 0) return at(l(t.key));
  const a = C(ee(e, t.field));
  return t.definitionName === "" ? a : `${a}: ${l(t.definitionName)}`;
}
function st(e, t, n) {
  const l = n?.name ?? Fe;
  if (t.scope === "model") return at(l(t.name));
  const a = C(ee(e, t.field)), o = t.definitionName !== "" ? `${a}: ${l(t.definitionName)}` : a;
  if (t.predicate !== void 0) return t.definitionName !== "" ? o : `${a}: ${l(t.predicate)}`;
  const r = t.op === "=" && t.input === "value" ? "" : ` ${en[t.op]}`;
  if (t.input === "value") return `${o}${r}`;
  if (t.definitionName !== "") return o;
  const c = t.otherField !== void 0 ? C(ee(e, t.otherField)) : String(t.value);
  return `${a}${r} ${c}`;
}
function on(e, t, n) {
  const l = t.valueType === "field" || t.valueType === void 0, a = t.valueType === "field" || t.valueType === void 0 ? ee(e, t.field) : t.valueType, o = l && (t.op === "=" || t.op === "!=") ? Te(ee(e, t.field)) : void 0;
  return {
    name: t.name,
    label: st(e, t, n),
    type: a.type,
    ...a.parameters !== void 0 ? { parameters: a.parameters } : {},
    ...o !== void 0 ? { constraints: { foreignKey: o } } : {}
  };
}
function we(e, t) {
  return e.input === "switch" ? t === !0 : !_(t);
}
function Q(e, t, n, l) {
  const a = e?.[t];
  if (a === void 0) throw new Error(`No ${n} ${t}: give it to the table in ${n === "function" ? "functions" : "predicates"}`);
  return a(...l);
}
const ae = (e) => e instanceof Date ? e.getTime() : e;
function sn(e, t, n) {
  if (e == null || n === null || n === void 0) return !1;
  const l = ae(e), a = ae(n);
  switch (t) {
    case "=":
      return l === a;
    case "!=":
      return l !== a;
    case "<":
      return l < a;
    case "<=":
      return l <= a;
    case ">":
      return l > a;
    case ">=":
      return l >= a;
  }
}
function rn(e, t, n, l) {
  if (e.search !== void 0) {
    const i = String(n).toLocaleLowerCase();
    return e.search.some((f) => t[f] !== null && t[f] !== void 0 && String(t[f]).toLocaleLowerCase().includes(i));
  }
  const a = e.input === "value" ? [n] : [];
  if (e.predicate !== void 0) {
    const i = e.scope === "field" ? [t[e.field], t, ...a] : [t, ...a];
    return Q(l.predicates, e.predicate, "predicate", i) === !0;
  }
  const o = t[e.field], r = e.function !== void 0 ? Q(l.functions, e.function, "function", [o, t]) : o, c = e.input === "value" ? n : e.otherField !== void 0 ? t[e.otherField] : e.value;
  return sn(r, e.op, c);
}
function un(e, t, n, l = {}) {
  const a = Ne(e).filter((o) => we(o, n[o.name]));
  return a.length === 0 ? t : t.filter((o) => a.every((r) => rn(r, o, n[r.name], l)));
}
function Je(e, t, n, l = "last") {
  const a = e == null, o = t == null;
  if (a || o) return a === o ? 0 : a === (l === "first") ? -1 : 1;
  const r = ae(e), c = ae(t);
  return (typeof r == "string" && typeof c == "string" ? r.localeCompare(c) : r < c ? -1 : r > c ? 1 : 0) * n;
}
function oe(e, t) {
  const n = ot(e);
  return n.find((l) => l.key === t) ?? n.find((l) => l.field === t);
}
function dn(e, t, n, l = {}) {
  const a = n.map((o) => {
    const r = oe(e, o.key);
    if (r === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${o.key}`);
    const c = o.order === "desc" ? -1 : 1;
    if (r.sortKeys !== void 0) {
      const u = r.sortKeys.map((d) => ({
        value: (v) => d.field === void 0 ? Q(l.functions, d.function, "function", [v]) : d.function !== void 0 ? Q(l.functions, d.function, "function", [v[d.field], v]) : v[d.field],
        sign: d.direction === "desc" ? -1 : 1,
        nulls: d.nulls
      }));
      return (d, v) => {
        for (const g of u) {
          const m = Je(g.value(d), g.value(v), g.sign * c, g.nulls);
          if (m !== 0) return m;
        }
        return 0;
      };
    }
    const { field: i, definition: f } = r, p = (u) => f.function !== void 0 ? Q(l.functions, f.function, "function", [u[i], u]) : u[i];
    return (u, d) => Je(p(u), p(d), c, f.nulls);
  });
  return a.length === 0 ? t : [...t].sort((o, r) => {
    for (const c of a) {
      const i = c(o, r);
      if (i !== 0) return i;
    }
    return 0;
  });
}
function cn(e, t) {
  return t.map((n) => {
    const l = oe(e, n.key);
    if (l === void 0) throw new Error(`Model ${e.metadata.name} can't be sorted by ${n.key}`);
    return n.order === "desc" ? `-${l.key}` : l.key;
  });
}
function mn(e, t) {
  const n = {};
  t.itemsPerPage > 0 && (n.limit = t.itemsPerPage, n.offset = (t.page - 1) * t.itemsPerPage);
  const l = cn(e, t.sort);
  l.length > 0 && (n.sort = l.join(","));
  for (const a of Ne(e))
    we(a, t.filters[a.name]) && (n[a.name] = t.filters[a.name]);
  return n;
}
const se = (e) => e.form ?? {}, rt = (e) => e.form ?? {};
function fn(e) {
  const { label: t, hint: n } = se(e);
  return t === void 0 && n === void 0 ? e : Object.assign(Object.create(Object.getPrototypeOf(e)), e, {
    ...t !== void 0 ? { label: t } : {},
    ...n !== void 0 ? { description: n } : {}
  });
}
const Ge = /* @__PURE__ */ Symbol("vuetify-bridge models"), vn = () => {
};
function it(e) {
  const t = J(Ge, void 0), n = y(() => {
    const l = e();
    return l !== void 0 ? Ye(l) : t === void 0 ? vn : z(t) ? t.value : Ye(t);
  });
  return $e(Ge, n), n;
}
const yn = /* @__PURE__ */ Symbol("vuetify-bridge references");
function ut() {
  return J(yn, void 0);
}
const Ze = (e, t) => e === t || JSON.stringify(e) === JSON.stringify(t);
function te(e, t, n) {
  const l = Y(Re(e(), t.value));
  return R(l, (a) => {
    const o = ge(e(), a);
    o.ok && !Ze(o.value, t.value) && (t.value = o.value);
  }), R([t, e], ([a]) => {
    const o = ge(e(), l.value);
    (!o.ok || !Ze(o.value, a)) && (l.value = Re(e(), a));
  }, { deep: !0 }), {
    input: l,
    kind: y(() => P(e())),
    label: y(() => C(e())),
    hint: y(() => e().description),
    required: y(() => re(e())),
    rules: y(() => Xt(e(), n()))
  };
}
const pn = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), { input: l, label: a, hint: o, rules: r } = te(() => t.field, n, () => t.messages);
    return (c, i) => (h(), S(s(We), {
      modelValue: s(l),
      "onUpdate:modelValue": i[0] || (i[0] = (f) => z(l) ? l.value = f : null),
      label: s(a),
      hint: s(o),
      "persistent-hint": s(o) !== void 0,
      rules: s(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "persistent-hint", "rules", "readonly"]));
  }
}), gn = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), { input: l, label: a, hint: o, rules: r } = te(() => t.field, n, () => t.messages);
    return (c, i) => (h(), S(H(e.control), {
      modelValue: s(l),
      "onUpdate:modelValue": i[0] || (i[0] = (f) => z(l) ? l.value = f : null),
      label: s(a),
      hint: s(o),
      rules: s(r),
      readonly: e.readonly
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"]));
  }
}), he = /* @__PURE__ */ Symbol("FormComponents"), dt = (e) => (t) => typeof t != "string" ? t : e()[t] ?? H(t);
function bn(e) {
  const t = J(he, {}), n = y(() => ({ ...s(t), ...e() }));
  return $e(he, n), dt(() => n.value);
}
function hn() {
  const e = J(he, {});
  return dt(() => s(e));
}
const ct = /* @__PURE__ */ Symbol("FormFields");
function $n(e) {
  $e(ct, e);
}
function Vn() {
  const e = J(ct, void 0);
  if (e === void 0) throw new Error("ModelFormField must be inside a ModelForm or ModelFields");
  return e;
}
function He(e, t) {
  if (typeof e == "string") return !1;
  const n = e.props;
  return Array.isArray(n) ? n.includes(t) : typeof n == "object" && n !== null && t in n;
}
const kn = A({
  name: "ModelFormField",
  inheritAttrs: !1,
  props: {
    /** Name of the field. */
    name: { type: String, required: !0 },
    /** The field itself, instead of looking it up by name. */
    field: { type: Object, default: void 0 }
  },
  setup(e, { attrs: t }) {
    const n = Vn(), l = hn(), a = y(() => {
      if (e.field !== void 0) return e.field;
      const o = n.model(), r = o.fields.find((c) => c.name === e.name);
      if (r === void 0) throw new Error(`Model ${o.metadata.name} has no field ${e.name}`);
      return r;
    });
    return () => {
      const o = se(a.value), r = fn(a.value), c = n.mode();
      if (o.hidden === !0 || !nt(r, c)) return null;
      const i = n.record.value[r.name], f = (g) => n.update(r.name, g), p = !zt(r, c), u = n.messages(), d = n.slots[`field.${r.name}`], v = () => {
        if (d !== void 0) return d({ field: r, value: i, update: f, readonly: p });
        const g = { ...o.props, ...t, modelValue: i, "onUpdate:modelValue": f, field: r, readonly: p, messages: u };
        if (o.control === void 0) return ne(ft, { ...g, mode: c });
        const m = l(o.control);
        return He(m, "field") ? ne(m, He(m, "mode") ? { ...g, mode: c } : g) : ne(gn, { ...g, control: m });
      };
      return o.row === void 0 ? v() : ne(
        l(o.row),
        { field: r, value: i, update: f, readonly: p, mode: c, record: n.record.value },
        { default: v }
      );
    };
  }
}), Ae = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), l = Ve(), a = y(() => lt(t.model, t.fields ?? rt(t.model).order, t.exclude).filter((p) => nt(p, t.mode) && se(p).hidden !== !0)), o = y(() => _t(t.model, n.value, t.messages)), r = [() => o.value.length === 0 || o.value[0]], c = /* @__PURE__ */ new Set(["longText", "json", "tags", "multiEnum", "object", "objectList"]), i = (p) => se(p).cols ?? (c.has(P(p)) ? 12 : 6);
    function f(p, u) {
      n.value = { ...n.value, [p]: u };
    }
    return $n({
      model: () => t.model,
      record: n,
      update: f,
      mode: () => t.mode,
      messages: () => t.messages,
      slots: l
    }), (p, u) => (h(), L(q, null, [
      Z(p.$slots, "default", {
        fields: a.value,
        record: n.value,
        update: f,
        mode: e.mode
      }, () => [
        x(s(Ot), null, {
          default: k(() => [
            (h(!0), L(q, null, B(a.value, (d) => (h(), S(s(Ft), {
              key: d.name,
              cols: "12",
              md: i(d)
            }, {
              default: k(() => [
                x(s(kn), {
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
      (h(!0), L(q, null, B(o.value, (d) => (h(), S(s(Nt), {
        key: d,
        type: "error",
        variant: "tonal",
        density: "compact",
        class: "mb-2"
      }, {
        default: k(() => [
          j(E(d), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      x(s(Se), {
        "model-value": n.value,
        rules: r,
        class: "d-none",
        "hide-details": ""
      }, null, 8, ["model-value"])
    ], 64));
  }
}), Sn = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), l = y(() => C(t.field)), a = y(() => re(t.field)), o = y(() => ie(t.field, t.messages)), r = Y(!1), c = y(() => t.readonly ? "view" : r.value ? "create" : t.mode ?? "edit");
    function i() {
      r.value = !0, n.value = xe(t.model);
    }
    function f() {
      r.value = !1, n.value = null;
    }
    return (p, u) => (h(), S(s(Se), {
      "model-value": n.value,
      rules: o.value,
      class: "model-object-field"
    }, {
      default: k(() => [
        x(s(fe), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: k(() => [
            x(s(ve), null, {
              append: k(() => [
                n.value == null && !e.readonly ? (h(), S(s(D), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: i
                }, {
                  default: k(() => [...u[1] || (u[1] = [
                    j("Add", -1)
                  ])]),
                  _: 1
                })) : n.value != null && !e.readonly && !a.value ? (h(), S(s(D), {
                  key: 1,
                  variant: "text",
                  size: "small",
                  "prepend-icon": "$delete",
                  onClick: f
                }, {
                  default: k(() => [...u[2] || (u[2] = [
                    j("Remove", -1)
                  ])]),
                  _: 1
                })) : I("", !0)
              ]),
              default: k(() => [
                x(s(ye), { class: "text-body-1" }, {
                  default: k(() => [
                    j(E(l.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), S(s(Xe), { key: 0 }, {
                  default: k(() => [
                    j(E(e.field.description), 1)
                  ]),
                  _: 1
                })) : I("", !0)
              ]),
              _: 1
            }),
            n.value != null ? (h(), S(s(pe), { key: 0 }, {
              default: k(() => [
                x(Ae, {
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
}), Mn = {
  key: 0,
  class: "text-medium-emphasis"
}, Tn = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), l = y(() => n.value ?? []), a = y(() => C(t.field)), o = y(() => C({ name: t.model.metadata.name })), r = y(() => ie(t.field, t.messages));
    let c = 0;
    const i = Y([]), f = Y(/* @__PURE__ */ new Set());
    R(() => l.value.length, (m) => {
      i.value.length !== m && (i.value = Array.from({ length: m }, () => c++));
    }, { immediate: !0 });
    const p = (m) => t.readonly ? "view" : f.value.has(i.value[m]) ? "create" : t.mode ?? "edit";
    function u(m, F) {
      n.value = l.value.map((b, $) => $ === m ? F : b);
    }
    function d() {
      const m = c++;
      i.value = [...i.value, m], f.value = new Set(f.value).add(m), n.value = [...l.value, xe(t.model)];
    }
    function v(m) {
      i.value = i.value.filter((F, b) => b !== m), n.value = l.value.filter((F, b) => b !== m);
    }
    function g(m, F) {
      const b = ($) => {
        const O = [...$];
        return [O[m], O[m + F]] = [O[m + F], O[m]], O;
      };
      i.value = b(i.value), n.value = b(l.value);
    }
    return (m, F) => (h(), S(s(Se), {
      "model-value": l.value,
      rules: r.value,
      class: "model-object-list-field"
    }, {
      default: k(() => [
        x(s(fe), {
          variant: "outlined",
          class: "w-100"
        }, {
          default: k(() => [
            x(s(ve), null, {
              append: k(() => [
                e.readonly ? I("", !0) : (h(), S(s(D), {
                  key: 0,
                  variant: "tonal",
                  size: "small",
                  "prepend-icon": "$plus",
                  onClick: d
                }, {
                  default: k(() => [
                    j(" Add " + E(o.value.toLowerCase()), 1)
                  ]),
                  _: 1
                }))
              ]),
              default: k(() => [
                x(s(ye), { class: "text-body-1" }, {
                  default: k(() => [
                    j(E(a.value), 1)
                  ]),
                  _: 1
                }),
                e.field.description ? (h(), S(s(Xe), { key: 0 }, {
                  default: k(() => [
                    j(E(e.field.description), 1)
                  ]),
                  _: 1
                })) : I("", !0)
              ]),
              _: 1
            }),
            x(s(pe), null, {
              default: k(() => [
                l.value.length === 0 ? (h(), L("p", Mn, "No " + E(o.value.toLowerCase()) + " items.", 1)) : I("", !0),
                (h(!0), L(q, null, B(l.value, (b, $) => (h(), S(s(fe), {
                  key: i.value[$],
                  variant: "tonal",
                  class: "mb-3",
                  "aria-label": `${o.value} ${$ + 1}`
                }, {
                  default: k(() => [
                    x(s(ve), null, ke({
                      default: k(() => [
                        x(s(ye), { class: "text-body-2" }, {
                          default: k(() => [
                            j(E(o.value) + " " + E($ + 1), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, [
                      e.readonly ? void 0 : {
                        name: "append",
                        fn: k(() => [
                          x(s(D), {
                            icon: "$expand",
                            variant: "text",
                            size: "small",
                            disabled: $ === l.value.length - 1,
                            "aria-label": `Move ${o.value} ${$ + 1} down`,
                            onClick: (O) => g($, 1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          x(s(D), {
                            icon: "$collapse",
                            variant: "text",
                            size: "small",
                            disabled: $ === 0,
                            "aria-label": `Move ${o.value} ${$ + 1} up`,
                            onClick: (O) => g($, -1)
                          }, null, 8, ["disabled", "aria-label", "onClick"]),
                          x(s(D), {
                            icon: "$delete",
                            variant: "text",
                            size: "small",
                            "aria-label": `Remove ${o.value} ${$ + 1}`,
                            onClick: (O) => v($)
                          }, null, 8, ["aria-label", "onClick"])
                        ]),
                        key: "0"
                      }
                    ]), 1024),
                    x(s(pe), null, {
                      default: k(() => [
                        x(Ae, {
                          "model-value": b,
                          model: e.model,
                          mode: p($),
                          messages: e.messages,
                          "onUpdate:modelValue": (O) => u($, O)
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
}), xn = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), l = ut(), a = y(() => Te(t.field)), o = Y([]), r = Y(!1), c = y(() => ie(t.field, t.messages)), i = y(() => re(t.field)), f = (b) => b != null && b !== "", p = () => o.value.find((b) => b.value === n.value);
    function u(b) {
      const $ = p();
      return $ !== void 0 && !b.some((O) => O.value === $.value) ? [$, ...b] : b;
    }
    let d = 0;
    async function v(b) {
      if (l === void 0 || a.value === void 0) return;
      const $ = ++d;
      r.value = !0;
      try {
        const O = await l.search(a.value, b);
        $ === d && (o.value = u(O));
      } catch {
      } finally {
        $ === d && (r.value = !1);
      }
    }
    async function g() {
      if (!f(n.value) || p() !== void 0 || l === void 0 || a.value === void 0) return;
      const b = n.value;
      let $;
      try {
        $ = await l.get(a.value, b);
      } catch {
        $ = void 0;
      }
      n.value === b && p() === void 0 && (o.value = [$ ?? { value: b, title: `#${String(b)}` }, ...o.value]);
    }
    let m;
    function F(b) {
      b !== null && b === p()?.title || (clearTimeout(m), m = setTimeout(() => v(b ?? ""), t.debounce));
    }
    return St(async () => {
      await g(), await v("");
    }), R(n, g), R(a, () => v("")), (b, $) => (h(), S(s(wt), {
      modelValue: n.value,
      "onUpdate:modelValue": $[0] || ($[0] = (O) => n.value = O),
      items: o.value,
      label: s(C)(e.field),
      hint: e.field.description,
      rules: c.value,
      readonly: e.readonly,
      loading: r.value,
      clearable: !i.value && !e.readonly,
      "no-filter": "",
      "onUpdate:search": F
    }, null, 8, ["modelValue", "items", "label", "hint", "rules", "readonly", "loading", "clearable"]));
  }
}), On = /* @__PURE__ */ Symbol("vuetify-bridge enum titles");
function Fn() {
  const e = J(On, void 0);
  return (t, n) => {
    const l = s(e);
    return l !== void 0 ? l(t, n) : t;
  };
}
const de = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), { input: l, kind: a, label: o, hint: r, required: c, rules: i } = te(() => t.field, n, () => t.messages), f = Fn(), p = y(() => (Me(t.field) ?? []).map((u) => ({ value: u, title: f(u, t.field) })));
    return (u, d) => s(a) === "tags" ? (h(), S(s(At), {
      key: 0,
      modelValue: s(l),
      "onUpdate:modelValue": d[0] || (d[0] = (v) => z(l) ? l.value = v : null),
      label: s(o),
      hint: s(r),
      rules: s(i),
      readonly: e.readonly,
      multiple: "",
      chips: "",
      "closable-chips": "",
      "hide-no-data": ""
    }, null, 8, ["modelValue", "label", "hint", "rules", "readonly"])) : (h(), S(s(Qe), {
      key: 1,
      modelValue: s(l),
      "onUpdate:modelValue": d[1] || (d[1] = (v) => z(l) ? l.value = v : null),
      items: p.value,
      multiple: s(a) === "multiEnum",
      chips: s(a) === "multiEnum",
      clearable: !s(c) && !e.readonly,
      label: s(o),
      hint: s(r),
      rules: s(i),
      readonly: e.readonly
    }, null, 8, ["modelValue", "items", "multiple", "chips", "clearable", "label", "hint", "rules", "readonly"]));
  }
}), G = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), { input: l, kind: a, label: o, hint: r, rules: c } = te(() => t.field, n, () => t.messages), i = {
      integer: "number",
      number: "number",
      date: "date",
      time: "time",
      datetime: "datetime-local"
    }, f = y(() => i[a.value] ?? "text"), p = y(() => {
      switch (a.value) {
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
    return (d, v) => (h(), S(s(_e), {
      modelValue: s(l),
      "onUpdate:modelValue": v[0] || (v[0] = (g) => z(l) ? l.value = g : null),
      type: f.value,
      step: p.value,
      counter: u.value,
      label: s(o),
      hint: s(r),
      rules: s(c),
      readonly: e.readonly
    }, null, 8, ["modelValue", "type", "step", "counter", "label", "hint", "rules", "readonly"]));
  }
}), Nn = /* @__PURE__ */ A({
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
    const t = e, n = N(e, "modelValue"), { input: l, kind: a, label: o, hint: r, rules: c } = te(() => t.field, n, () => t.messages);
    return (i, f) => (h(), S(s(Et), {
      modelValue: s(l),
      "onUpdate:modelValue": f[0] || (f[0] = (p) => z(l) ? l.value = p : null),
      class: Mt({ "model-json-field": s(a) !== "longText" }),
      label: s(o),
      hint: s(r),
      rules: s(c),
      readonly: e.readonly,
      "auto-grow": "",
      rows: "3"
    }, null, 8, ["modelValue", "class", "label", "hint", "rules", "readonly"]));
  }
}), mt = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, a] of t)
    n[l] = a;
  return n;
}, ce = /* @__PURE__ */ mt(Nn, [["__scopeId", "data-v-9ba3dee9"]]), ft = /* @__PURE__ */ A({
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
      integer: G,
      number: G,
      text: G,
      date: G,
      time: G,
      datetime: G,
      longText: ce,
      json: ce,
      boolean: pn,
      enum: de,
      multiEnum: de,
      tags: de,
      object: Sn,
      objectList: Tn
    }, a = it(() => t.models), o = ut(), r = y(() => P(t.field)), c = y(() => {
      const f = qt(t.field);
      return f !== void 0 ? a.value(f) : void 0;
    }), i = y(() => {
      if (o !== void 0 && Te(t.field) !== void 0) return xn;
      if (r.value !== "unsupported")
        return (r.value === "object" || r.value === "objectList") && c.value === void 0 ? ce : l[r.value];
    });
    return (f, p) => i.value === void 0 ? (h(), S(s(_e), {
      key: 0,
      "model-value": s(be)(e.field, n.value),
      label: s(C)(e.field),
      hint: e.field.description,
      readonly: ""
    }, null, 8, ["model-value", "label", "hint"])) : c.value !== void 0 ? (h(), S(H(i.value), {
      key: 1,
      modelValue: n.value,
      "onUpdate:modelValue": p[0] || (p[0] = (u) => n.value = u),
      field: e.field,
      model: c.value,
      mode: e.mode,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "model", "mode", "readonly", "messages"])) : (h(), S(H(i.value), {
      key: 2,
      modelValue: n.value,
      "onUpdate:modelValue": p[1] || (p[1] = (u) => n.value = u),
      field: e.field,
      readonly: e.readonly,
      messages: e.messages
    }, null, 8, ["modelValue", "field", "readonly", "messages"]));
  }
}), wn = {
  key: 1,
  class: "d-flex ga-2"
}, Bn = /* @__PURE__ */ A({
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
    const l = e, a = N(e, "modelValue"), o = n;
    it(() => l.models);
    const r = bn(() => l.components), c = Ve(), i = y(() => Object.keys(c).filter((m) => m.startsWith("field."))), f = y(() => rt(l.model)), p = y(() => ({
      submit: v,
      cancel: g,
      validate: d,
      mode: l.mode,
      record: a.value,
      submitText: l.submitText ?? f.value.submitText ?? "Save",
      cancelText: l.cancelText ?? f.value.cancelText ?? "Cancel"
    })), u = Y();
    async function d() {
      return (await u.value?.validate())?.valid ?? !1;
    }
    async function v() {
      await d() && o("submit", a.value);
    }
    function g() {
      o("cancel");
    }
    return R(() => l.mode, (m) => {
      m === "create" && (a.value = { ...xe(l.model), ...a.value });
    }, { immediate: !0 }), t({
      validate: d,
      resetValidation: () => u.value?.resetValidation()
    }), (m, F) => (h(), S(s(jt), {
      ref_key: "form",
      ref: u,
      onSubmit: Tt(v, ["prevent"])
    }, {
      default: k(() => [
        x(Ae, {
          modelValue: a.value,
          "onUpdate:modelValue": F[0] || (F[0] = (b) => a.value = b),
          model: e.model,
          mode: e.mode,
          fields: e.fields,
          exclude: e.exclude,
          messages: e.messages
        }, ke({ _: 2 }, [
          s(c).default ? {
            name: "default",
            fn: k((b) => [
              Z(m.$slots, "default", W(me(b)))
            ]),
            key: "0"
          } : void 0,
          B(i.value, (b) => ({
            name: b,
            fn: k(($) => [
              Z(m.$slots, b, W(me($)))
            ])
          }))
        ]), 1032, ["modelValue", "model", "mode", "fields", "exclude", "messages"]),
        e.mode !== "view" ? Z(m.$slots, "actions", W(le({ key: 0 }, p.value)), () => [
          e.hideActions ? I("", !0) : (h(), L(q, { key: 0 }, [
            f.value.actions !== void 0 ? (h(), S(H(s(r)(f.value.actions)), W(le({ key: 0 }, p.value)), null, 16)) : (h(), L("div", wn, [
              x(s(Ct)),
              x(s(D), {
                variant: "text",
                onClick: g
              }, {
                default: k(() => [
                  j(E(p.value.cancelText), 1)
                ]),
                _: 1
              }),
              x(s(D), {
                type: "submit",
                color: "primary"
              }, {
                default: k(() => [
                  j(E(p.value.submitText), 1)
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
}), An = /* @__PURE__ */ Symbol("vuetify-bridge list texts");
function En(e) {
  const t = J(An, void 0);
  return y(() => nn(s(t), e()));
}
const jn = { class: "model-table-filters d-flex flex-wrap align-center ga-3" }, Cn = {
  key: 0,
  class: "d-flex align-center"
}, Ln = /* @__PURE__ */ A({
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
    const t = e, n = En(() => t.texts), l = N(e, "filters"), a = N(e, "sort"), o = y(() => t.filterOptions.filter((v) => v.input === "value")), r = y(() => t.filterOptions.filter((v) => v.input === "switch")), c = y(() => t.filterOptions.some((v) => we(v, l.value[v.name])));
    function i(v, g) {
      const m = { ...l.value };
      g == null || g === "" || g === !1 ? delete m[v] : m[v] = g, l.value = m;
    }
    const f = y(() => t.sortOptions.find((v) => v.key === a.value[0]?.key)), p = y(() => t.sortOptions.map((v) => ({ title: an(t.model, v, n.value), value: v.key })));
    function u(v) {
      const g = t.sortOptions.find((m) => m.key === v);
      a.value = g !== void 0 ? [{ key: g.key, order: g.directions[0] }] : [];
    }
    function d() {
      const [v, ...g] = a.value;
      a.value = [{ key: v.key, order: v.order === "asc" ? "desc" : "asc" }, ...g];
    }
    return (v, g) => (h(), L("div", jn, [
      (h(!0), L(q, null, B(o.value, (m) => (h(), S(ft, {
        key: m.name,
        field: s(on)(e.model, m, s(n)),
        "model-value": l.value[m.name] ?? null,
        class: "model-table-filter",
        density: "compact",
        variant: "outlined",
        "hide-details": "",
        clearable: "",
        "onUpdate:modelValue": (F) => i(m.name, F)
      }, null, 8, ["field", "model-value", "onUpdate:modelValue"]))), 128)),
      (h(!0), L(q, null, B(r.value, (m) => (h(), S(s(We), {
        key: m.name,
        label: s(st)(e.model, m, s(n)),
        "model-value": l.value[m.name] === !0,
        class: "flex-grow-0",
        density: "compact",
        "hide-details": "",
        "onUpdate:modelValue": (F) => i(m.name, F === !0)
      }, null, 8, ["label", "model-value", "onUpdate:modelValue"]))), 128)),
      e.sortOptions.length > 0 ? (h(), L("div", Cn, [
        x(s(Qe), {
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
        f.value !== void 0 && f.value.directions.length > 1 ? (h(), S(s(D), {
          key: 0,
          icon: a.value[0].order === "asc" ? "$sortAsc" : "$sortDesc",
          "aria-label": a.value[0].order === "asc" ? s(n).ascending : s(n).descending,
          variant: "text",
          size: "small",
          onClick: d
        }, null, 8, ["icon", "aria-label"])) : I("", !0)
      ])) : I("", !0),
      c.value ? (h(), S(s(D), {
        key: 1,
        variant: "text",
        size: "small",
        onClick: g[0] || (g[0] = (m) => l.value = {})
      }, {
        default: k(() => [
          j(E(s(n).clearFilters), 1)
        ]),
        _: 1
      })) : I("", !0)
    ]));
  }
}), In = /* @__PURE__ */ mt(Ln, [["__scopeId", "data-v-9d6af9eb"]]), Dn = { class: "model-table" }, Kn = /* @__PURE__ */ A({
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
    const n = e, l = N(e, "filters"), a = N(e, "sort"), o = N(e, "page"), r = N(e, "itemsPerPage"), c = t, i = Ve(), f = /* @__PURE__ */ new Set(["integer", "number"]), p = /* @__PURE__ */ new Set(["json", "object", "objectList", "tags", "multiEnum", "unsupported"]), u = y(() => lt(n.model, n.fields, n.exclude)), d = y(() => ln(n.model)), v = y(() => n.itemsLength !== void 0), g = y(() => d.value ? ot(n.model) : []), m = y(() => d.value ? Ne(n.model) : []), F = y(() => new Set(g.value.map((V) => V.field).filter(Boolean))), b = y(() => new Set(u.value.map((V) => V.name))), $ = (V) => g.value.find((M) => M.key === V) ?? g.value.find((M) => M.field === V), O = y(() => g.value.filter((V) => V.field === void 0 || !b.value.has(V.field) ? !0 : V.key !== $(V.field)?.key)), vt = y(() => u.value.map((V) => {
      const M = P(V);
      return {
        title: C(V),
        key: V.name,
        align: f.has(M) ? "end" : "start",
        sortable: d.value ? F.value.has(V.name) : !p.has(M)
      };
    }));
    function yt(V, M) {
      if (M === void 0) return V.directions[0];
      const T = M === "asc" ? "desc" : "asc";
      return V.directions.includes(T) ? T : void 0;
    }
    const Ee = y({
      get: () => a.value.map((V) => {
        const M = oe(n.model, V.key)?.field;
        return M !== void 0 && b.value.has(M) ? { key: M, order: V.order } : V;
      }),
      set: (V) => {
        a.value = V.flatMap((M) => {
          const T = $(M.key);
          if (T === void 0) return [M];
          const K = a.value.find((kt) => oe(n.model, kt.key)?.field === M.key), Ie = yt(T, K?.order);
          return Ie === void 0 ? [] : [{ key: M.key, order: Ie }];
        });
      }
    }), je = y(() => ({ functions: n.functions, predicates: n.predicates })), Ce = y(() => un(n.model, n.items, l.value, je.value)), Le = y(() => dn(n.model, Ce.value, a.value, je.value)), pt = y(() => r.value <= 0 ? Le.value : Le.value.slice((o.value - 1) * r.value, o.value * r.value)), gt = y(() => !d.value || v.value ? n.items : pt.value), bt = y(() => d.value && !v.value ? Ce.value.length : n.itemsLength);
    R(l, () => {
      o.value = 1;
    }, { deep: !0 }), R([d, v, a, l, o, r], () => {
      d.value && v.value && c("update:query", mn(n.model, { sort: a.value, filters: l.value, page: o.value, itemsPerPage: r.value }));
    }, { immediate: !0, deep: !0 });
    const ht = y(() => n.itemKey ?? Yt(n.model) ?? "id"), $t = y(() => new Set(u.value.map((V) => `item.${V.name}`))), Vt = y(() => Object.keys(i).filter((V) => !$t.value.has(V)));
    return (V, M) => (h(), L("div", Dn, [
      d.value && e.filterBar && (m.value.length > 0 || O.value.length > 0) ? (h(), S(In, {
        key: 0,
        filters: l.value,
        "onUpdate:filters": M[0] || (M[0] = (T) => l.value = T),
        sort: a.value,
        "onUpdate:sort": M[1] || (M[1] = (T) => a.value = T),
        model: e.model,
        "filter-options": m.value,
        "sort-options": O.value,
        texts: e.texts,
        class: "mb-2"
      }, null, 8, ["filters", "sort", "model", "filter-options", "sort-options", "texts"])) : I("", !0),
      (h(), S(H(d.value || e.itemsLength !== void 0 ? s(Lt) : s(It)), le(V.$attrs, {
        page: o.value,
        "onUpdate:page": M[2] || (M[2] = (T) => o.value = T),
        "items-per-page": r.value,
        "onUpdate:itemsPerPage": M[3] || (M[3] = (T) => r.value = T),
        headers: vt.value,
        items: gt.value,
        "item-value": ht.value,
        "items-length": bt.value
      }, xt(d.value ? { "update:sortBy": (T) => {
        Ee.value = T;
      } } : {}), {
        "sort-by": d.value ? Ee.value : void 0
      }), ke({ _: 2 }, [
        B(u.value, (T) => ({
          name: `item.${T.name}`,
          fn: k((K) => [
            Z(V.$slots, `item.${T.name}`, le(K, {
              field: T,
              formatted: s(be)(T, K.value, e.locale)
            }), () => [
              j(E(s(be)(T, K.value, e.locale)), 1)
            ])
          ])
        })),
        B(Vt.value, (T) => ({
          name: T,
          fn: k((K) => [
            Z(V.$slots, T, W(me(K ?? {})))
          ])
        }))
      ]), 1040, ["page", "items-per-page", "headers", "items", "item-value", "items-length", "sort-by"]))
    ]));
  }
});
export {
  On as EnumTitlesKey,
  he as FormComponentsKey,
  et as INTEGER_RANGES,
  An as ListTextsKey,
  pn as ModelBooleanField,
  ft as ModelField,
  Ae as ModelFields,
  Bn as ModelForm,
  kn as ModelFormField,
  gn as ModelInputControl,
  Sn as ModelObjectField,
  Tn as ModelObjectListField,
  xn as ModelReferenceField,
  de as ModelSelectField,
  Kn as ModelTable,
  In as ModelTableFilters,
  G as ModelTextField,
  ce as ModelTextareaField,
  Ge as ModelsKey,
  yn as ReferencesKey,
  tn as defaultListTexts,
  Be as defaultMessages,
  xe as emptyRecord,
  Me as enumValues,
  U as fieldConstraints,
  P as fieldKind,
  C as fieldLabel,
  ie as fieldRules,
  on as filterField,
  st as filterLabel,
  un as filterRows,
  Te as foreignKeyOf,
  fn as formField,
  rt as formOf,
  se as formOptions,
  be as formatValue,
  ge as fromInput,
  ln as hasListOptions,
  tt as humanize,
  Xt as inputRules,
  zt as isEditable,
  _ as isEmpty,
  we as isFilterOn,
  re as isRequired,
  nt as isVisible,
  Ne as listFilterOptions,
  mn as listQuery,
  ot as listSortOptions,
  Yt as primaryKeyField,
  _t as recordErrors,
  qt as referencedModel,
  nn as resolveListTexts,
  Oe as resolveMessages,
  lt as selectFields,
  an as sortLabel,
  oe as sortOptionOf,
  cn as sortParameter,
  dn as sortRows,
  Re as toInput,
  Ye as toResolver,
  Fn as useEnumTitle,
  te as useFieldInput,
  hn as useFormComponents,
  Vn as useFormFields,
  En as useListTexts,
  it as useModels,
  ut as useReferences
};

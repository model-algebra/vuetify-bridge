# vuetify-bridge

Vue 3 components that wrap Vuetify components and are driven by
[model-algebra](https://github.com/model-algebra) models (see `Model.ts` in
[common-typescript](https://github.com/model-algebra/common-typescript)):

- **`ModelField`**: an input control for one field of a model, bound to a value with `v-model`
- **`ModelForm`**: a form for a record of a model
- **`ModelTable`**: a data table of records of a model, sorted and filtered as the model declares
- **`TreeSelect`**: a choice of any items of a tree, quick with hundreds of them; it needs no model

Labels, input types, validation rules and value formatting all come from the field types and constraints of the model.

## Installation

```sh
pnpm add github:model-algebra/vuetify-bridge github:model-algebra/common-typescript
```

The built packages are in their repositories, so nothing is built when they are installed.

`vue` (3.4+) and `vuetify` (3.5+) are peer dependencies. Import the library styles once:

```ts
import 'vuetify-bridge/style.css'
```

## Usage

A model can be passed as a `Model` built with `Model.fromJSON()` or as its plain JSON object.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Model } from 'model-algebra-common'
import { ModelField, ModelForm, ModelTable } from 'vuetify-bridge'
import userJson from './user_core_model.json'

const userModel = Model.fromJSON(userJson)
const users = ref<Record<string, unknown>[]>([])
const user = ref<Record<string, unknown>>({})
</script>

<template>
  <!-- One field -->
  <ModelField :field="userModel.fields[1]" v-model="user.userName" variant="outlined" />

  <!-- A whole record -->
  <ModelForm :model="userModel" v-model="user" mode="create" @submit="save" @cancel="close" />

  <!-- A list of records -->
  <ModelTable :model="userModel" :items="users" :exclude="['id']" @click:row="open" />
</template>
```

Attributes not listed below are passed on to the wrapped Vuetify component (`variant`, `density`, `hover`, `loading`, events…).

### ModelField

| Prop | Type | |
|---|---|---|
| `field` | `Field` | The model field. |
| `v-model` | `unknown` | The value of the field in the record. |
| `readonly` | `boolean` | |
| `messages` | `Partial<ValidationMessages>` | Overrides of validation messages. |
| `models` | `ModelsOption` | Models referenced by `OBJECT` fields; inherited when not given. |
| `mode` | `FormMode` | Mode passed on to sub-forms. |

The control is chosen by field type:

| Types | Control |
|---|---|
| `INT16`, `INT32`, `INT64`, `integer` | number input, whole numbers within the range of the type |
| `FLOAT32`, `FLOAT64`, `DECIMAL`, `number` | number input; `DECIMAL` limits decimal places to its `scale` |
| `STRING`, `UUID`, `DURATION`, `string` | text input; `STRING` shows a counter for its `length` |
| `TEXT` | textarea |
| `BOOLEAN`, `boolean` | checkbox |
| `ENUM`, or a text field with an `enum` constraint | select |
| `ARRAY` of `ENUM` | multiple select |
| `ARRAY` of text | combobox of free-form chips |
| `DATE`, `TIME`, `DATETIME`, `TIMESTAMP`, `TIMESTAMP_TZ` | native `date`, `time` and `datetime-local` inputs |
| `OBJECT` | nested sub-form, see [Nested records](#nested-records) |
| `ARRAY` of `OBJECT` | list of sub-forms |
| `RANGE` | one field with two inputs, for the first and the last value, aligned to the right; the CSS variable `--model-range-align` (e.g. `start`) changes that |
| `JSON`, `UNION`, other `ARRAY`s | JSON textarea |
| `BYTES` | read-only |
| a field with a `foreignKey` constraint, when the app provides `ReferencesKey` | combobox of the referenced records, see [References](#references) |

The controls for each kind are also exported: `ModelTextField`, `ModelTextareaField`, `ModelBooleanField`,
`ModelSelectField`, `ModelObjectField`, `ModelObjectListField`, `ModelRangeField`, `ModelReferenceField`.

#### References

A foreign key holds the key of a record of another model, e.g. `cityId`. The library can't read those records
itself, so the app says where they come from by providing a `ReferenceSource`:

```ts
import { ReferencesKey, type ReferenceSource } from 'vuetify-bridge'

const references: ReferenceSource = {
    // Records of key.ref matching the typed text; the first ones when the text is empty
    search: async (key, text) => (await api.list(key.ref, { search: text, limit: 30 })).map(r => ({ value: r.id, title: r.name })),
    // The record with the value, to show its title; undefined if it can't be read
    get: async (key, value) => { const r = await api.get(key.ref, value); return r && { value: r.id, title: r.name } },
}
app.provide(ReferencesKey, references)
```

With it, every field with a `foreignKey` constraint is chosen in a combobox (`ModelReferenceField`): it lists the
referenced records, searches them as the user types (after a `debounce` of 250 ms), stores the key and shows the
title of the chosen record, or `#key` when `get` finds nothing. The same control is used for the filters of
`ModelTable` that compare a foreign key with `=` or `!=`, or give its value to a predicate. Without a source, foreign keys are typed as values.

Records that form a hierarchy, such as places or categories, are chosen in a tree (`ModelTreeField`) when the source has
a `tree` for their model. It is the default control of every foreign key to that model, the model's own reference to
its parent included, in forms and filters:

```ts
    // The hierarchy of the records of key.ref; undefined to search them in a combobox
    tree: key => key.ref !== 'City' ? undefined : {
        parentField: 'parentId',
        load: async () => (await api.all('City')).map(r => ({ value: r.id, title: r.name, parent: r.parentId })),
    },
```

The app decides which models have one: a self-reference alone does not make a tree worth choosing in (a user's manager),
and all the records are loaded when the tree is opened. In a form of the model itself, the record and those under it
can't be chosen as its parent; the server should refuse such loops too. A filter gives only the chosen record: whether
the records under it count too is up to the server, e.g. with a predicate of its own
(`"filterable": { "predicate": "inPlace", "argument": true }`). The texts of the trees are `TreeTexts`: provide
them with `TreeTextsKey`.

Models built from model-schema models have what the source needs: a model with a `title` (or a field named `name`,
`title`, `label`, …) takes the `search` filter, records whose title contains the text, which rest-bridge serves and
openapi-bridge documents; `titleFields(model)` of model-algebra-common names the fields to show as the title, and
`ModelSet.unsearchableReferences()` lists the foreign keys to models that have none.

#### Values

Record values are JSON-friendly. Empty input becomes `null`, and an empty multiple selection becomes `[]`. Numbers are
numbers. Dates are ISO 8601 strings:

| Type | Value |
|---|---|
| `DATE` | `"2026-10-31"` |
| `TIME` | `"13:45:00"` |
| `DATETIME`, `TIMESTAMP` | `"2026-10-31T13:45:00"` (no time zone) |
| `TIMESTAMP_TZ` | `"2026-10-31T11:45:00.000Z"` (entered in local time, stored in UTC) |

`Date` objects are accepted as input values as well.

#### Validation

| Constraint | Check |
|---|---|
| `nullable: false`, `required: true` | a value is required |
| `min`, `max` | numeric range |
| `regex` | text pattern |
| `enum` | one of the values |

`primaryKey`, `unique` and `foreignKey` need the database and are not checked. Fields without `nullable: false`
are optional.

Messages are in English. Override any of them with the `messages` prop:

```vue
<ModelForm :model="userModel" v-model="user" :messages="{ required: label => `${label} cannot be empty` }" />
```

### ModelForm

| Prop | Type | Default | |
|---|---|---|---|
| `model` | `Model` | | |
| `v-model` | `Record<string, unknown>` | | The record; replaced with a new object on every change. |
| `mode` | `'create' \| 'edit' \| 'view'` | `'edit'` | See below. |
| `fields` | `string[]` | all | Fields to show, in this order; the `order` of the form options by default. |
| `exclude` | `string[]` | | Fields not to show. |
| `messages` | `Partial<ValidationMessages>` | | |
| `models` | `ModelsOption` | | Models referenced by `OBJECT` fields. |
| `submitText`, `cancelText` | `string` | `Save`, `Cancel` | Override the texts of the form options. |
| `components` | `Record<string, Component>` | | Components the form options name. |
| `hideActions` | `boolean` | `false` | |

Modes:

- **`create`**: hides `identity` fields and fills in missing values from literal `default` constraints.
- **`edit`**: makes `primaryKey` and `identity` fields read-only.
- **`view`**: makes every field read-only and shows no buttons.

Events:

- **`submit(record)`**: emitted only when every field is valid and the record passes the `check` constraints of the
  model. Violated checks are listed below the fields.
- **`cancel`**

Slots:

- **default `{ fields, record, update, mode }`**: a layout of your own instead of the grid; see below.
- **`#field.<name>="{ field, value, update, readonly }"`**: replaces the control of one field.
- **`#actions="{ submit, cancel, validate, mode, record, submitText, cancelText }"`**: replaces the action bar.
  `submit` validates the record and emits `submit` when it passes.

Exposed: `validate(): Promise<boolean>`, `resetValidation()`.

#### Form models

How a model is shown in a form lives in a form model, apart from the model: a model of its own, with the same name
and only the fields it says something about, carrying form options under the `form` key of fields and of the model.
The union of the two models ([`union()` of model-algebra-typescript](https://github.com/model-algebra/model-algebra-typescript))
is what the form gets; the model itself stays the same for tables, APIs and databases. Most of what would take
templates is said in the form model, which is JSON like any model:

```json
{
    "metadata": { "name": "Event" },
    "fields": [
        { "name": "title", "form": { "label": "Name", "cols": 12 } },
        { "name": "status", "form": { "control": "StatusChips" } },
        { "name": "seats", "form": { "control": "VSlider", "props": { "min": 1, "max": 500, "step": 1 } } },
        { "name": "price", "form": { "props": { "prefix": "$" } } },
        { "name": "notes", "form": { "hidden": true } }
    ],
    "form": { "order": ["title", "status", "seats", "price"], "submitText": "Publish" }
}
```

```ts
import { union } from 'model-algebra-typescript'
const eventFormModel = union(eventModel, eventForm)   // a Model when eventModel is one
```

```vue
<ModelForm v-model="event" :model="eventFormModel" :components="{ StatusChips, VSlider }" />
```

Options of a field (`form` of the field):

| Option | |
|---|---|
| `label`, `hint` | Instead of the label and description of the field. |
| `hidden` | Not shown. |
| `cols` | Width on the 12-column grid of wider screens; 6, or 12 for long text, structured values and ranges of dates with times, by default. |
| `props` | Attributes of the control, e.g. `{ prefix: '$', variant: 'outlined' }`. |
| `control` | Replaces the control. |
| `row` | Replaces the whole place of the field; gets the control as its default slot. |

Options of the form (`form` of the model): `order` (fields to show, in this order), `submitText`, `cancelText`, and
`actions`, a component that replaces the action bar and gets the props of the `#actions` slot.

Components are named. A form looks them up in its `components` prop, then in components provided to the app, then
among globally registered components; sub-forms and fields of a layout of one's own see those of their form:

```ts
import { FormComponentsKey } from 'vuetify-bridge'
app.provide(FormComponentsKey, { StatusChips, FreeRow, VSlider })
```

A `control` that declares a `field` prop is a field control: it gets `field`, `v-model`, `readonly`, `messages`
(and `mode`, when it declares it), as the controls of the library do, and can use `useFieldInput()`. Any other
component, such as `VSlider`, `VRating` or `VSwitch`, is bound as a Vuetify input: `v-model` converted to and from the
field's type, `label`, `hint`, `rules` from the constraints, and `readonly`.

A `row` gets `{ field, value, update, readonly, mode, record }`, and the control in its default slot: use it to add
a caption, buttons or help around the control, or leave the slot out and edit the value yourself.

In code, `control`, `row` and `actions` can also be components themselves rather than names.

#### Layouts of your own

The default slot replaces the grid. Place fields with `ModelFormField`, which shows a field with its form options,
validation and mode; the rest (table-level checks, buttons, submit) stays with the form:

```vue
<ModelForm v-model="event" :model="eventFormModel">
    <v-row>
        <v-col cols="8"><ModelFormField name="title" /></v-col>
        <v-col cols="4"><ModelFormField name="status" /></v-col>
    </v-row>
    <v-expansion-panels>
        <v-expansion-panel title="Dates">
            <v-expansion-panel-text>
                <ModelFormField name="startDate" />
                <ModelFormField name="endDate" variant="outlined" />
            </v-expansion-panel-text>
        </v-expansion-panel>
    </v-expansion-panels>
</ModelForm>
```

Attributes of `ModelFormField` go to the control, after the `props` of the form model. `ModelFormField` works inside
`ModelForm` and `ModelFields`, sub-forms included.

### Nested records

An `OBJECT` field references another model by name in `parameters.ref`. Give the form the models it may reference,
and such fields become sub-forms; without them, they are edited as JSON.

```vue
<ModelForm :model="personModel" :models="[addressModel, contactModel, personModel]" v-model="person" />
```

`models` can be:

- a list, looked up by `metadata.name`
- a map by name
- a function `(name) => model | undefined`

Nested sub-forms inherit the models. To make them available everywhere, provide them once:

```ts
import { ModelsKey } from 'vuetify-bridge'
app.provide(ModelsKey, [addressModel, contactModel, personModel])
```

How sub-forms behave:

- **`OBJECT` field:** shows a card with the fields of the referenced model. An empty optional field has an **Add**
  button and can be removed again. An empty required field fails validation.
- **`ARRAY` of `OBJECT`:** shows a list of cards; items can be added, removed and moved up or down.
- **Validation:** nested fields and the `check` constraints of nested models are validated with the form, so
  `submit` is emitted only when every level is valid.
- **Modes:** sub-forms follow the mode of the form. Records added in a sub-form are new, so they are edited in create
  mode: identity fields are hidden and defaults are filled in.
- **Self-references:** a model can reference itself, e.g. `Person.manager`; a sub-form appears only when a value is
  added.

`ModelFields` is the body of a form without the `VForm` and the buttons: the fields of a record and its checks. Use
it to put the fields of a model into a form of your own.

### ModelTable

| Prop | Type | |
|---|---|---|
| `model` | `Model` | |
| `items` | `Record<string, unknown>[]` | |
| `fields`, `exclude` | `string[]` | Columns to show. |
| `itemKey` | `string` | Row identity; the primary key of the model by default. |
| `locale` | `string` | Locale for numbers and dates; the browser locale by default. |
| `itemsLength` | `number` | Total number of records for server-side paging; switches to `VDataTableServer`. |
| `functions` | `Record<string, Function>` | Functions sort and filter definitions name. |
| `predicates` | `Record<string, Function>` | Predicates filter definitions name. |
| `filterBar` | `boolean` | Show the filters and extra sort orders above the table (default `true`). |
| `v-model:filters` | `Record<string, unknown>` | Values of the filters that are on, by filter name. |
| `v-model:sort` | `{ key, order }[]` | Sort order: sort keys, or names of sorted columns. |
| `v-model:page`, `v-model:items-per-page` | `number` | Paging. |

Emits `update:query` with the query parameters of the API request (see below) when `itemsLength` is given.

Columns get the field label as title. Numbers are right-aligned. JSON, nested record and array columns are not sortable.

#### Sorting and filtering

A model that declares `sortable` or `filterable` fields, `sortings` or `filters` is sorted and filtered as it declares:

- Only columns of sortable fields are sortable. A click on a column sorts it by the most relevant definition of its
  field — the unnamed one if the field has it, the first one otherwise — in the direction the model allows; the next
  click reverses the direction, and the one after that leaves the column unsorted. A column that sorts one way only
  is unsorted by the second click.
- A filter bar above the table has a control for each filter: a field of the field's type (or of the argument's type)
  for filters that take a value (a choice of the referenced records for a foreign key compared with `=` or `!=` or given to a predicate,
  see [References](#references)), a date and an optional time for dates with times, a checkbox for filters that are only switched on. Its "Sort by" choice offers the
  sort orders of the model, the named definitions of fields other than the one their column sorts by, and sortable
  fields without columns. The column of a sort order is marked as sorted, whichever definition sorts it.
- Functions and predicates are looked up by name in the `functions` and `predicates` props:
  `function(value, row)` and `predicate(value, row[, argument])` for fields, `function(row)` and
  `predicate(row[, argument])` for the model. Comparisons with missing values are false, as in SQL.

Without `itemsLength` the table filters, sorts and pages `items` itself. With it, `items` is the page the server
returned, and the table emits `update:query` whenever the page, sort order or filters change, with parameters named
as [openapi-bridge-typescript](https://github.com/model-algebra/openapi-bridge-typescript) describes them:

```vue
<ModelTable :model="personModel" :items="page.items" :items-length="page.total" @update:query="load" />
<!-- load({ limit: 10, offset: 20, sort: '-age,lastName.caseless', 'age.gte': 18, adults: true }) -->
```

A filter by date and time whose time is left out gives the date alone (`'occurredAt.gte': '2026-12-20'`), and the server
says which midnight that is. The table filtering `items` itself takes the midnight of the browser's time zone.

Models without declarations keep the plain `VDataTable` behaviour. `ModelTableFilters` is the filter bar on its own.

#### Texts

The filter bar is in English. Its texts, and the words made of the names of definitions ("Last name: caseless"), are
`ListTexts`: give some or all of them to a table with the `texts` prop, or to every table of the app with
`ListTextsKey` (a ref or computed, for texts that change with the language); those of a table win.

```ts
import { ListTextsKey } from 'vuetify-bridge'
const names: Record<string, string> = { contains: 'містить', caseless: 'без регістру' }
app.provide(ListTextsKey, {
    sortBy: 'Сортувати', ascending: 'За зростанням', descending: 'За спаданням', clearFilters: 'Скинути фільтри', time: 'Час',
    name: name => names[name] ?? name,
})
```

`name(name)` turns a name the model gives into words: of a definition or predicate, shown after a colon in lower
case; of a sort order or filter of the model, shown capitalized.

Selects of enum values, in forms and in the filter bar, show the values themselves. Give every form and table of the
app their titles with `EnumTitlesKey`: a function of the value (and the field), called again when the reactive state
it reads, such as the language, changes.

```ts
import { EnumTitlesKey } from 'vuetify-bridge'
app.provide(EnumTitlesKey, value => t(`enum.${value}`))
```

Cells are formatted by type: numbers and dates by locale, `DECIMAL` with its scale, booleans as Yes/No, and JSON and
nested records shortened. Override a cell with `#item.<name>="{ item, value, field, formatted }"`. All other `VDataTable` slots
(`no-data`, `top`, headers…) are passed through.

### TreeSelect

A button with a menu in which any items of a tree are checked, with a search. It is a light replacement of `VTreeview`
for trees of hundreds of items: only the rows of open branches are made. Selecting an item does not select the items
under it.

```vue
<TreeSelect v-model="cityIds" v-model:open="menu" :items="places" label="City" prepend-icon="mdi-city" />
<!-- places: [{ value: 1, title: 'Sumy oblast', count: 3 }, { value: 2, title: 'Sumy', parent: 1, count: 2 }] -->
```

| Prop | Type | Description |
|------|------|-------------|
| `v-model` | `(string \| number)[]` | Values of the selected items. |
| `v-model:open` | `boolean` | Whether the menu is open, e.g. to load the items when it opens. |
| `items` | `TreeItem[]` | `{ value, title, parent?, count?, disabled? }` in a flat list, in the order to show. An item whose parent is not listed is a root. |
| `label` | `string` | Text of the button; a single selected item is named instead, several are counted. |
| `titles` | `Map` | Titles of selected values that may be missing in `items`; those are listed apart. |
| `loading`, `error` | `boolean`, `string` | A progress line, and a message above the tree. |
| `texts` | `Partial<TreeTexts>` | Texts in another language. |

Other attributes are passed on to the button. A tree of up to 40 items is opened whole at first, a larger one down to
the selected items.

### Helpers

The logic behind the components is exported for use in your own controls:

- **`useFieldInput()`**: binds any Vuetify control to a field.
- **`fieldKind`, `fieldLabel`, `fieldConstraints`, `enumValues`**: describe a field.
- **`isRequired`, `isEditable`, `isVisible`**: field state in a form.
- **`fieldRules`, `inputRules`**: field validation.
- **`recordErrors`**: table-level `check` constraints.
- **`formatValue`**: display text of a value.
- **`toInput`, `fromInput`**: conversion between record values and control values.
- **`emptyRecord`, `primaryKeyField`, `selectFields`**: model-level helpers.
- **`formOptions`, `formOf`, `formField`**: form options of fields and models; **`FormComponentsKey`**,
  **`useFormComponents`**: components form models name; **`ModelInputControl`** binds any Vuetify input to a field.
- **`referencedModel`, `toResolver`, `useModels`, `ModelsKey`**: references between models; **`foreignKeyOf`**,
  **`ReferencesKey`**, **`useReferences`**: the records foreign keys refer to.
- **`filterRows`, `sortRows`, `listQuery`, `listSortOptions`, `listFilterOptions`, `sortLabel`, `filterLabel`**: sorting
  and filtering of lists; **`ListTexts`**, **`defaultListTexts`**, **`resolveListTexts`**, **`ListTextsKey`**,
  **`useListTexts`**: their texts; **`EnumTitlesKey`**, **`useEnumTitle`**, **`EnumTitle`**: titles of enum values.
- **`buildTree`, `visibleRows`, `initiallyOpened`, `branchValues`**: the tree of a flat list of items, its rows to show,
  and the values of a branch; **`TreeTexts`**, **`defaultTreeTexts`**, **`TreeTextsKey`**, **`useTreeTexts`**: texts of trees.

## Development

```sh
pnpm install
pnpm test          # vitest
pnpm type-check
pnpm lint          # eslint: the rules that catch errors, none that prescribe the format
pnpm build         # dist/: ES and UMD bundles, type declarations, style.css
```

The linting is set up in `eslint.config.js`. It uses the flat config of ESLint 10 with `typescript-eslint` and
`eslint-plugin-vue`. Two rules are left out on purpose:

- `vue/require-default-prop`: a prop that is not given is not a prop with the value `undefined`, and the components
  tell the difference (a field list that is not given means all the fields of the model).
- `@typescript-eslint/no-explicit-any`: the model of a record is JSON of any shape, so the types of the models say
  `any` on purpose.

`dist/` is committed, because other projects install the package from GitHub without building it. Enable the
pre-commit hook once per clone; it rebuilds `dist/` and adds it to every commit that changes the sources:

```sh
git config core.hooksPath .githooks
```

CI fails when the committed `dist/` differs from a build of the sources.

[example-site](https://github.com/model-algebra/example-site) shows every component on example models; with a
checkout of vuetify-bridge next to it, `pnpm dev:local` runs it on the sources of the checkout.

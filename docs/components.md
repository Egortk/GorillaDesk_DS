# Components

Figma file **Components** `ZGgeVYWW1borOyeuljsfS4`. Mapping to code: `packages/ui/component-manifest.json`.

## The gate: Ready for dev

A component set marked **Ready for dev** in Figma is finished and may be implemented. Anything else is work in progress: do not implement it, do not copy from it.

When a ready component changes, Figma marks it **Changed**. Use Dev Mode → *Compare changes* to see the diff, update code and the manifest, then the designer marks it ready again.

Ready for dev today (2026-12-24): UserSelectButton, UserSelectMenu, ScheduleAndCrewSelectMenu, SchedulesSelectMenu, Button, IconButton, Spinner, Badge, DismissButton, Lozenge, Tag, Input, `_addon` (internal part of Input), CustomerAvatar, UserAvatar, BranchAvatar, AvatarGroup, `_avatarCounter` (internal part of AvatarGroup), ButtonGroup, `_button-group-item` (internal part of ButtonGroup), UserChip, Checkbox, `_checkbox-indicator`, `_checkbox-icon` (internal parts of Checkbox), CheckboxGroup, Radio, `_radio-indicator`, `_radio-dot` (internal parts of Radio), RadioGroup, Select, `_select-value`, `_more`, `_select-arrow` (internal parts of Select), ListBoxItem, `_list-label`, `_selection`, `_item-select-icon`, `_leading` (internal parts of ListBoxItem), List (code ListBox / Menu), MenuItem, ListHeader, ListSeparator, Popover, SearchField, Text Area (code TextArea), `_resize-handle` (internal, no code), Group Input (code InputGroup), Address (code AddressInput), Phone Number (code PhoneInput), Time (code TimeInput), `_timeSelect`, `_menuHours`, `_menuMinutes` (internal parts of TimeInput), TimeDuration (code DurationInput), `_durationMenuHours` (internal part of DurationInput), Calendar, CalendarPanel, `_dayButton`, `_columnLabel`, `_menuMonthSelect`, `_menuYearSelect` (internal parts of Calendar), Date Picker (code DatePicker), NumberField, Field and FieldInline (code Field), `_field-label`, `_required-marker`, `_field-helper` (internal parts of Field), Switch, `_switchControl` (internal part of Switch), SegmentedControl, `_segmentedItem` (code SegmentedControlItem), `_segmentedDivider` (code SegmentedControlDivider), Sidebar, SidebarSection, NavItem, Tooltip, FormActions, Tabs, `_tabItem` (code Tab).

All ready sets are implemented in `packages/ui/src/components` (status `draft` in the manifest until the definition of done passes; open items in `docs/known-issues.md`).

## Conventions

### Names
- Component sets: PascalCase, same name as the React component (`IconButton`).
- Internal building blocks start with `_` (`_addon`). They are not exported from the package.
- Layers: role-based kebab-case (`label`, `start-icon`, `icon-wrapper`, `dismiss-button`). No default names (`Frame 12`, `Rectangle 4`).

### Properties = props
- Property names are camelCase and equal the prop name: `variant`, `size`, `intent`, `emphasis`, `startIcon`.
- Variant values are the literal values used in code: `size="sm"`, `variant="danger-subtle"`.
- Boolean slot toggles are `has*` (`hasStartIcon`, `hasIcon`, `hasStartAddon`, `hasPlaceholder`). In code there is no such prop: the slot is shown when its prop is passed. The manifest records this as `enabledBy`.
- `label` / `count` text properties become `children` unless the manifest says otherwise.
- Every exception lives in the manifest. If a Figma property has no clear prop, it is a manifest decision, not a guess.

### Variant axes
- **Button, IconButton** use one `variant` axis (`default`, `default-subtle`, `primary`, `primary-subtle`, `secondary`, `secondary-subtle`, `subsidiary-subtle`, `accent`, `success`, `danger`, `danger-subtle`). The set is intentionally uneven: not every intent has every emphasis.
- **Badge, Lozenge, Tag** use `intent` × `emphasis` (`solid` | `subtle`) and cover the full matrix.

### States
| Figma `state` | In code |
|---|---|
| `default` | nothing |
| `hover`, `active`, `focused` | CSS only, from React Aria data attributes (`data-hovered`, `data-pressed`, `data-focus-visible`) |
| `selected` | `isSelected` (toggle-type components) |
| `disabled` | `isDisabled` |
| `loading` | `isPending` (Button, IconButton) |
| `readonly` | `isReadOnly` |
| `invalid` | `isInvalid` |
| `invalid-hover`, `invalid-focused` | `isInvalid` + the CSS state |

The focus state is named `focused` everywhere. Figma shows the focus ring with the effect style `shadow/interactive-focus` (or `shadow/interactive-focus-invalid` for invalid fields); in code use `data-focus-visible:shadow-interactive-focus`.

### Bindings
Everything visual is bound in Figma: fills and strokes to colour tokens, padding and gap to `space/*` (or a component token `{component}/padding-x` …), radius to `radius/*`, stroke width to `border-width/*`, sizes to `spacing/control/height/*`, `spacing/control/width/*` and `spacing/icon/*`, text to text styles, shadows to effect styles. A raw value in a ready component is a bug in Figma, not a value to copy.

Exception: an unused `gap` on a frame with a single child is set to 0 and ignored.

### Icons
- Icons are swapped with an INSTANCE_SWAP property (`icon`, `startIcon`, `endIcon`). In code they are React components passed as props, drawn with `currentColor` and sized by the parent (`size-icon-md`).
- The icon library currently binds its own stroke widths to variables from an old library (`stroke/stroke/*`). Ignore those values; see `docs/known-issues.md`.

### Groups
Button group and input group join items by overlapping borders, not by a coloured gap.

**ButtonGroup in Figma**
- `ButtonGroup` has one slot, `items` (min 2, only `_button-group-item` allowed), gap `space/overlap/md` (−1 px), no fill, no clip. The resting shadow `shadow/interactive-default` sits on the slot, once for the whole group.
- `_button-group-item` (internal, 6 variants: `kind` button | icon × `position` first | middle | last) wraps an exposed Button or IconButton instance. Only the corners are overridden (`radius/md` on the outer side) and the nested button's effects are switched off, so shadows do not overlap at the seams.
- Focus is not drawn in the group: nested `state=focused` shows no ring there. This is intentional.

**In code**
- There is no item component: `ButtonGroup` renders plain `Button` / `IconButton` children and tells them through `ButtonGroupContext` that they are items. An item drops its own corners and shadow and gets `first:rounded-s-md last:rounded-e-md`, `not-first:ms-(--space-overlap-md)`, `z-1` when hovered or pressed and `z-10` plus `shadow-interactive-focus` when focused. The group draws `shadow-interactive-default` once and is `isolate`, so the item z-indexes stay inside it. If any item is a borderless variant (`default-subtle`, `subsidiary-subtle`, `danger-subtle`, marked `data-borderless`), the group has no shadow.
- Items must be direct children of the group (`first:` / `last:` / `not-first:` are DOM positions). Wrappers that render no element, such as a tooltip trigger, are fine.
- A group that selects one option (Day / Week / Month) is a SegmentedControl, not ButtonGroup.

Input group follows the same overlap rule (items keep their own border; first and last carry the outer corners).

Solid (filled) groups use the buttons' own border as the divider. If a stronger divider is needed, add a 1 px divider element coloured by a component token `color/button-group/divider/{intent}` (fill scope). Not decided yet.

### Descriptions
The Components file has a **Read me** page (first page) with these conventions for designers and Dev Mode.

Every component set has a description in this format (Dev Mode shows it):

```
Purpose: one sentence.
Use for: concrete cases.
Do not use for: the case and which component to use instead.
Code: <Component prop="value">…</Component>
```

## Definition of done (per component)

- Figma properties match props (manifest check passes).
- Every Figma state exists in Storybook.
- axe reports no violations.
- `compare-component` (Figma ↔ React) shows no differences.
- Manifest entry status changed from `draft` to `ready`.
- A developer approved the PR.

## Component notes

| Component | Figma | Notes |
|---|---|---|
| **Button** | `22:2020`, 132 variants | Icons are 24 px (`spacing/icon/md`) in both sizes. `loading` variants contain a Spinner; check the Figma variant for what stays visible. |
| **IconButton** | `23:6385`, 132 variants | Same variants as Button. `aria-label` is required in code. |
| **Spinner** | `22:2139`, 6 variants | `variant`: `on-solid` (inside solid fills), `on-subtle`, `neutral`. The arc is a stroked ellipse inside a boolean shape: the stroke *is* the geometry, its colour comes from the boolean fill. In code: an SVG arc with `stroke="currentColor"`. |
| **Badge** | `35:8483`, 32 variants | `variant`: `count` or `dot`. `count` text → `children`. |
| **DismissButton** | `45:10314`, 20 variants | `shape`: `square` / `circle`. `aria-label` is required. Used inside Tag. |
| **Lozenge** | `44:8566`, 32 variants | Read-only status label. No states. |
| **Tag** | `50:10801`, 192 of 320 combinations | `interactive=false` has only `state=default` (intentional). `removable` → shows DismissButton; in code `onRemove`. Open: does `size=sm` support an icon (see known issues). |
| **Input** | `104:149`, 32 variants | `variant`: `box` (standalone) or `inline` (table cell, input-group item: no radius, no shadow). `filled` is a Figma-only axis: in code it follows the value. Addons come from `_addon`. |
| **ButtonGroup** | `199:18930` | Slot `items` of `_button-group-item` (`199:18797`). Shadow on the group, not on items. Focus drawn only in code. |
| `_addon` (internal) | `104:31`, 8 variants | `variant` `box`/`inline`, `position` `start`/`end`, `state` `default`/`invalid`. Has a border only on the side facing the field. |
| **CustomerAvatar** | `70:6001`, 5 sizes | Initials from `name` on `secondary` solid; size `xs` shows one letter. |
| **UserAvatar** | `70:6008`, 5 sizes | Photo `src`; without it, or when it fails, SystemAvatar `variant=default` (PNG exported from Figma, inlined in the bundle). |
| **BranchAvatar** | `70:6069`, 5 sizes | Logo `src` with `object-contain` on `surface/default`; without it, initials on `primary` solid. |
| **AvatarGroup** | `187:12378`, 5 sizes | Avatars overlap by `avatar-group/overlap/*` (start margin on every item but the first); every avatar takes the group size and gets the ring (`avatar/ring`, colour from `background`). `max` adds the counter (`_avatarCounter` `70:6166`, internal): `+N`, `N` in size xs. |
| **Checkbox** | `230:20309`, 27 variants | `value` → `isSelected` / `isIndeterminate`; `read-only` → `isReadOnly`. Box `_checkbox-indicator` (`230:20214`, internal, reused by multi-select ListBox items); glyphs `_checkbox-icon` (`230:20155`). Unchecked hover/press shows a faint check preview. Click area 24 px. |
| **CheckboxGroup** | `243:20790` | Slot of Checkboxes, `space/md` apart. Named by `label` or `aria-label`. One `errorMessage` for the group. |
| **Radio** | `328:26122`, 18 variants | Always inside a RadioGroup; `value` (checked) comes from the group. `isInvalid` / `isReadOnly` are set on the group. Circle `_radio-indicator` (`328:26067`, internal): checked keeps the input background, ring (`border-width/lg`) and dot `_radio-dot` (`328:26061`) take the accent colour. Unchecked hover/press shows a faint dot. Click area 24 px. |
| **RadioGroup** | `328:26595` | Slot of Radios, `space/md` apart, vertical. Named by `label` or `aria-label`. One `errorMessage` for the group. Arrow keys move the selection. |
| **Switch** | `433:127`, 160 variants | React Aria Switch: `isSelected` / `defaultSelected` + `onChange`; the change applies at once. `variant` default (primary) / success; `labelVariant="colored"` gives the label the track colour while on. `size` md (track 32×20) / sm (24×16), `shape` square / pill. Label and description sit to the left of the track, right-aligned. Track `_switchControl` (`432:1542`, internal): width `switch/track-width/{md,sm}`, knob `surface/default` with `shadow/interactive-*`, slides with `duration/normal` (none with reduced motion). No read-only or invalid state yet. |
| **SegmentedControl** | `472:2372`, 8 variants | React Aria ToggleButtonGroup with one selected item (`radiogroup` / `radio`): `value` / `defaultValue` + `onChange`. `size` md (32) / sm (24), `isFullWidth` = equal items. Items `_segmentedItem` (`471:2061`) = `SegmentedControlItem`: `leadIcon`, `badge` (a Badge), `variant="danger"` for the option that turns the setting off (red only while selected). `_segmentedDivider` (`472:2370`) = `SegmentedControlDivider`, placed by hand. The selected plate slides with `duration/normal` (none with reduced motion). Arrow keys move the focus, Space / Enter selects. |
| **Tabs** | `552:585`, 4 variants | Sections of content in one place, React Aria Tabs: `<Tabs><TabList aria-label="…"><Tab value="a">A</Tab>…</TabList><TabPanel value="a">…</TabPanel></Tabs>`. `value` / `defaultValue` + `onChange`. `size` md (32 + 2 px line) / sm (24 + 2), `isFullWidth` = equal tabs. Tab (`_tabItem`, `552:242`) = `leadIcon`, label, `badge`, content like `_segmentedItem` (`lib/segment.ts`), but the background fills the whole tab, without padding around it or rounded corners; without a label it needs `aria-label`. Tabs that do not fit scroll sideways. |
| **Sidebar** | `519:21849` | Side navigation: a `nav` landmark, `aria-label` required. Slot of SidebarSection and NavItem, `space/xs` apart. Fills its container (240 px only in Figma). |
| **SidebarSection** | `519:21496` | `title` names the group; `hasSectionDivider` (default on) draws the line below. Action buttons in the header come later. |
| **NavItem** | `519:20975`, 9 variants | Row of a Sidebar, React Aria Link: `href` (client routing through React Aria `RouterProvider`) or `onPress`. `isSelected` = the current page (`aria-current="page"`), one per Sidebar. `icon`, `info` ("?" with a tooltip, a button of its own next to the link), `trailing`, `badge`. `items` = nested NavItem rows: the row becomes a Disclosure button with a chevron and has no page of its own; nested rows get the arrow by themselves; a list opens when a row in it becomes the current page. The whole row is the click area. Not in code yet: drag handle, `dragging`, `placeholder`. |
| **UserChip** | `209:19449`, 4 variants | `kind`: `pill` (filled) / `plain` (no background); `size` `sm` / `xs`. Not interactive; `removable` → DismissButton circle, in code `onRemove`. Lozenge only in `sm`. Name truncates with an ellipsis. Separate from Tag. |
| **SearchField** | `283:24095`, 24 variants | `variant` `box` / `inline` / `embedded` (top of a Popover menu, with React Aria Autocomplete), `state` default/hover/focused/disabled (CSS + `isDisabled`), `filled` follows the value. Fixed search icon; clear = DismissButton circle xs, shown when filled and enabled. No invalid / readonly. Field styles shared with Input (`src/lib/input.ts`). |
| **NumberField** | `371:27618`, 16 variants | React Aria NumberField: `minValue`, `maxValue`, `step`, `formatOptions`. Field styles = Input (`color/input/*`, `src/lib/input.ts`). − / + = IconButton default md without corners or shadow, out of the tab order (React Aria labels them). Minus is off while empty. `filled` follows the value. Inline addons stay next to the centred value. |
| **TextArea** (Figma Text Area) | `299:25012`, 32 variants | Same states, `variant` and `input/*` tokens as Input. Height from `rows` (default 6). Resizable vertically in box while editable; `_resize-handle` is drawn by the browser. |
| **InputGroup** (Figma Group Input) | `317:25910` | Slot of inline fields. −1 px overlap (`space/overlap/md`), outer corners only, focused / invalid item raised. AddressInput, PhoneInput, TimeInput and DurationInput are built on the same rules. |
| **TimeInput** (Figma Time) | `480:5748`, 4 variants | 12-hour time: hours and minutes (`_timeSelect` `480:5702`, menus `480:6624` / `480:6625`) and SegmentedControl AM / PM, joined like InputGroup but as wide as its content. `value` / `onChange` = 24-hour string `"14:30"`, `null` = empty: looks like 00 00 AM and stays `null` until an hour is picked. `minuteStep` (5). Read-only shows AM / PM disabled. Trigger styles shared with Select (`src/lib/select.tsx`). Label and helper: the field label props. |
| **DurationInput** (Figma TimeDuration) | `489:9875`, 4 variants | Length of time: hours 00–23 (menu `489:10835`) and minutes, the same cells as TimeInput (`TimeInput/TimeSelect.tsx`), as wide as its content. `value` / `onChange` = number of minutes, `90` = 01 h 30 m; `null` = empty, looks like 00 00. The first choice in either menu sets the value, the other part counts as 00. `minuteStep` (5). 24 hours or more from outside is shown and added to the menu. Label and helper: the field label props. |
| **Calendar** | `501:13356`, 4 variants | One month, always six rows, React Aria Calendar / RangeCalendar. One date, or `range` for a start and an end (click twice or drag). `value` / `onChange` = `"2026-12-22"`, with `range` `{ start, end }`. `isFullWidth`: days grow with the container. `minValue`, `maxValue`, `isDateUnavailable`; `today` (dot) and `locale` (default `en-US`, week from Sunday) on all three date components. Month and year menus in the header: years are ten before and after the year shown, cut by the limits. |
| **CalendarPanel** | `502:15578` | Two months (`secondCalendar`) and ready-made ranges (`rangePresetList`: `true`, `false` or own `{ label, start, end }[]`). Both default to on with `range`; without it, one month and no list. Every arrow and menu turns both months together. The list is one Tab stop, arrow keys inside; a range past the limits is disabled. No background of its own. |
| **DatePicker** (Figma Date Picker) | `489:8496`, 32 variants | Field for one date or, with `range`, two. Typed as MM/DD/YYYY or chosen in the popover (CalendarPanel, takes its props). Field styles = Input, `variant` `box` / `inline`. `null` = empty or not finished. A date outside the limits or an end before the start makes the field invalid by itself and shows `errorMessage`. A choice closes the popover. Label and helper: the field label props. |
| **Select** | `169:7063`, 18 variants | `variant` `box` / `inline`. Field styles = Input (`color/input/*`). `open` = `isOpen`. Value slot: `_select-value` (placeholder / one value), several values → Tag (or UserChip via `renderValue`), inline adds `_more` "+N". Options are ListBoxItem children; Popover + ListBox are built in. |
| **ListBoxItem** | `250:21312`, 16 variants | `selectionMode` and `selected` come from the parent. `hasCheckbox={false}` hides the checkbox / check; then only the background shows the selection. Leading icon / avatar, label + description or a Tag / UserChip, trailing slot, badge. Tokens `color/list-item/bg/*`, `list-item/{gap,padding-x,padding-y,radius}`. |
| **UserSelectButton** | `561:27502`, 6 states | Button with the selected `users` as avatars (`max` 6, then `+N`); opens a user menu: `<DialogTrigger><UserSelectButton …/><UserSelectMenu …/></DialogTrigger>`. `unselect` = empty `users`. Colours of Button `default`, fully round. |
| **UserSelectMenu** | `561:27493`, 2 variants | List of users in a Popover. `selectionMode` `single` (no checkbox, a choice closes the menu) / `multiple`. `value` / `onChange` = user ids. `isPrimary` on a user shows the Primary Lozenge; it is separate from the selection. |
| **ScheduleAndCrewSelectMenu** | `561:27496`, 2 variants | `variant` `schedule` / `crew`, switched by a SegmentedControl. Each list has its own `users`, `value`, `onChange`. Schedule applies at once; Crew applies with Apply, closing the menu another way drops the choice. |
| **SchedulesSelectMenu** | `561:27490` | Users and `groups` in columns. A group row selects or clears all its users and shows a dash when only some are selected; the rows on the left and the cards on the right always agree. Applies with Update. The Work Pool switch applies at once. |
| **ListBox** / **Menu** | `265:344` (Figma name **List**) | One Figma container for ListBoxItem and MenuItem rows: code `ListBox` or `Menu` by row kind. Padding `space/xs`, gap `space/3xs`. Groups: `ListBoxSection` / `MenuSection`. Shared row parts in `src/components/ListBox/listItem.tsx`. Menus open with `MenuTrigger`, submenus with `SubmenuTrigger` (re-exported from React Aria). |
| **MenuItem** | `273:22246`, 8 variants | `intent` `neutral` / `danger`, `state` default/hover/active (CSS) / disabled (`isDisabled`). Same parts as ListBoxItem (leading, label + description or Tag / UserChip, trailing, badge), no selection. `hasSubmenu` is not a prop: wrap in `SubmenuTrigger`; the chevron stays neutral in both intents. |
| **ListHeader** | `273:23181` | React Aria `Header` inside a section; names the group for screen readers. `body/xs/normal`, upper case, one line. Top padding `space/lg`, 0 for the first section of a list. |
| **ListSeparator** | `273:23180` | React Aria `Separator`. 1 px `content/neutral/border/muted`, `space/xs` above and below, runs edge to edge of the Popover (`-mx-(--space-xs)`). |
| **Popover** | `261:22150` | Surface only: `surface/overlay`, `radius/lg`, `shadow/elevation`; no padding. Width ≥ trigger, height limited by the viewport. |
| **FormActions** | `542:22472` | Bottom row of a form: Cancel and Save at the end, Delete at the start when `onDelete` is set, `leading` slot after it. Own background, top line and padding: place it edge to edge. Save is `type="submit"`: use the form's `onSubmit` (`form` = form id when the row is outside the form, `onSave` when there is no form). `isPending` shows the spinner on Save and disables Cancel and Delete. No confirmation of its own. |
| **Tooltip** | `535:22400` | `<TooltipTrigger><IconButton …/><Tooltip>Text</Tooltip></TooltipTrigger>`. Shows on hover (after 500 ms) and at once on keyboard focus; Escape closes it. Above the control by default, `placement` changes it. Wraps at `tooltip/max-width`. Text only: links and buttons in it cannot be reached. The "?" next to a label is built in: `info` on every field and on NavItem. |
| **Field** (Figma Field / FieldInline) | `370:27482` / `370:27483` | **One field in the slot → no wrapper in code:** the field takes the props itself, `<Input label="Email" labelPosition="side" description="…" />`. Same props on Input, TextArea, Select, SearchField (no error), NumberField, PhoneInput, TimeInput, DurationInput, DatePicker, AddressInput, CheckboxGroup, RadioGroup: `label`, `labelPosition` (`top` = Field, `side` = FieldInline), `labelWidth` (`field/label-width/*`), `labelIcon`, `info` ("?" with a tooltip), `labelTrailing`, `description`, `errorMessage`; text fields also `counterLabel`, and `maxLength` shows the counter. Without them the field renders alone (tables, groups). **Several elements in the slot → `Field`:** several fields, field + button, only a Switch or a button. It is a `role="group"` named by the label; `isDisabled` / `isReadOnly` / `isInvalid` / `isRequired` set on it reach the fields, Checkbox and Switch inside (not buttons); give each field inside its own `aria-label` or `label`. Both render `FieldShell` (internal, `components/Field/FieldShell.tsx`); fields read it with `useFieldProps` (`src/lib/field.tsx`). Label row `_field-label` (`354:26855`): icon, label (no wrap), `*`, "?" (internal `InfoTip`), trailing slot; no states. Helper `_field-helper` (`377:30221`): counter, description, error (only while `isInvalid`). |

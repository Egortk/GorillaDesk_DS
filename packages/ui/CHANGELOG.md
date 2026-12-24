# @gorilladesk/ui

## 0.5.0

### Minor Changes

- 2aa2d90: Add UserSelectButton, UserSelectMenu, ScheduleAndCrewSelectMenu and SchedulesSelectMenu; re-export DialogTrigger. ListBoxItem: add `isIndeterminate` for rows that stand for a group; screen readers now read its badge.

## 0.4.0

### Minor Changes

- 7bb054b: Add FormActions: the bottom row of a form with Cancel, Save, optional Delete and a slot for extra elements.
- a0468c1: ListBoxItem: add `hasCheckbox`; `false` hides the checkbox or check of the row.
- 9a1d157: Add Menu, MenuItem (neutral / danger, submenu chevron), MenuSection, ListBoxSection, ListHeader and ListSeparator; re-export MenuTrigger and SubmenuTrigger. ListBox and Menu share one row layout; ListBoxItem looks the same as before.
- 8b2761d: Tab: the hover and focus background fills the whole tab, with square corners.
- a00f8f8: Add Tabs, TabList, Tab and TabPanel.
- b61448c: Add Tooltip and TooltipTrigger. Every field, Field and NavItem take `info`: a "?" after the label with a tooltip. New tokens `spacing/container/xs` and `tooltip/max-width`.

### Patch Changes

- Updated dependencies [b61448c]
  - @gorilladesk/tokens@0.4.0

## 0.3.0

### Minor Changes

- af2e46b: Add DatePicker (one date or `range`, typed or chosen in a calendar), Calendar and CalendarPanel (two months, ready-made ranges). Dates are strings such as `"2026-12-22"`.
- e926cc5: Add DurationInput (hours and minutes; value is a number of minutes, `minuteStep`, the same label props as every field). Long lists in Select and TimeInput now open at the selected option.
- 81a483a: Every field has its own label props: `label`, `labelPosition`, `labelWidth`, `labelIcon`, `labelTrailing`, `description`, `errorMessage` (and the counter with `maxLength` on Input and TextArea). `Field` is now for rows of several elements: it is a named group, and its state also reaches Checkbox and Switch. PhoneInput and AddressInput get `isRequired`.
- 0414157: Add SegmentedControl with SegmentedControlItem and SegmentedControlDivider (pick one of a few options: size md / sm, full width, lead icon, badge, danger option).
- 943e472: Add Sidebar, SidebarSection and NavItem: side navigation with sections, icons, badges and nested rows.
- f3daa2d: Add Switch (on/off setting: variant default / success, labelVariant colored, size md / sm, shape square / pill, label and description on the left).
- 516b96a: Add TimeInput (12-hour time: hours, minutes and AM / PM; value is a 24-hour string, `minuteStep`, the same label props as every field). An open Select in an input group shows its whole focus ring.

### Patch Changes

- Updated dependencies [f3daa2d]
  - @gorilladesk/tokens@0.3.0

## 0.2.0

### Minor Changes

- 72380af: Add Checkbox (checked / indeterminate, description, error, read-only) and CheckboxGroup.
- 76c6752: Add Field (label on top or on the side, required marker, label icon and trailing slot, description, error and character counter). Fields read the state set on Field. Tokens: `components/size` is grouped by component (`--button-padding-x-md`, `--list-item-radius`, `--field-label-width-md`; was `--space-button-…`, `--radius-list-item`), `spacing/control/{size}` is now `spacing/control/height/{size}` (`h-control-height-md`), new `spacing/control/width/*` and `color/field/helper/limit`.
- 0fd338d: Add TextArea (box / inline, vertical resize in box), InputGroup (inline fields with shared borders), AddressInput and PhoneInput. Input, SearchField and Select mark their visible box with `data-field-frame` so groups can round only the outer corners.
- 0f3a421: Add NumberField: number input with − / + buttons, start / end addons, all Input states; works inside Field.
- 4e47e13: Add Radio and RadioGroup (one error for the group, 24 px click area, faint dot preview on hover).
- 4968974: Add SearchField (box / inline / embedded, search icon, clear button). `embedded` sits at the top of a Popover menu and filters the list with React Aria Autocomplete. Input now takes its field styles from a shared module; its look is unchanged. Tokens: `space/search-field/embedded/padding-x`, `color/list-item/bg/danger/*`.
- 4968974: Add Select, ListBox, ListBoxItem and Popover. Tokens: `color/list-item/bg/*`, `space/list-item/*`, `radius/list-item`.
- ba850fd: Add UserChip: a person (avatar + name) as a non-interactive chip, `kind` pill/plain, `size` sm/xs, optional lozenge (sm) and dismiss button; long names truncate with an ellipsis.

### Patch Changes

- 7587097: Radio: the dot is drawn with CSS in the same box as the ring, so it stays centred at fractional positions on 1x screens.
- Updated dependencies [34c4f06]
- Updated dependencies [76c6752]
- Updated dependencies [4968974]
- Updated dependencies [4968974]
  - @gorilladesk/tokens@0.2.0

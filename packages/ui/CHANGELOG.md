# @gorilladesk/ui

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

# @gorilladesk/tokens

## 0.4.0

### Minor Changes

- b61448c: Add Tooltip and TooltipTrigger. Every field, Field and NavItem take `info`: a "?" after the label with a tooltip. New tokens `spacing/container/xs` and `tooltip/max-width`.

## 0.3.0

### Minor Changes

- f3daa2d: Add `spacing/control/width/2xs` (32 px) and `3xs` (24 px), and component tokens `switch/track-width/md` and `sm`.

## 0.2.0

### Minor Changes

- 34c4f06: Add `spacing/control/height/3xs` (12 px, `h-control-height-3xs`).
- 76c6752: Add Field (label on top or on the side, required marker, label icon and trailing slot, description, error and character counter). Fields read the state set on Field. Tokens: `components/size` is grouped by component (`--button-padding-x-md`, `--list-item-radius`, `--field-label-width-md`; was `--space-button-…`, `--radius-list-item`), `spacing/control/{size}` is now `spacing/control/height/{size}` (`h-control-height-md`), new `spacing/control/width/*` and `color/field/helper/limit`.
- 4968974: Add SearchField (box / inline / embedded, search icon, clear button). `embedded` sits at the top of a Popover menu and filters the list with React Aria Autocomplete. Input now takes its field styles from a shared module; its look is unchanged. Tokens: `space/search-field/embedded/padding-x`, `color/list-item/bg/danger/*`.
- 4968974: Add Select, ListBox, ListBoxItem and Popover. Tokens: `color/list-item/bg/*`, `space/list-item/*`, `radius/list-item`.

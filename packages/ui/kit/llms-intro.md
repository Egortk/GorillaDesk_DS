# GorillaDesk Design System {{version}}: prototype kit

React components and design tokens for GorillaDesk, a field-service business app (scheduling, jobs, customers, invoices).
Use this file to build GorillaDesk interfaces and interactive prototypes.

Base URL: https://egortk.github.io/GorillaDesk_DS/kit/
Storybook (every component and state, live): https://egortk.github.io/GorillaDesk_DS/

## Setup: a single HTML file

Load `ui.css` and the fonts. Use an import map for React, then import components from `ui.js`.
`htm` lets you write JSX-like markup without a build step. In a project with a bundler, write JSX and import the same names.

```html
<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://rsms.me/" />
  <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
  <link rel="stylesheet" href="https://egortk.github.io/GorillaDesk_DS/kit/ui.css" />
  <script type="importmap">
  {
    "imports": {
      "react": "https://esm.sh/react@19.3.1",
      "react/jsx-runtime": "https://esm.sh/react@19.3.1/jsx-runtime",
      "react-dom": "https://esm.sh/react-dom@19.3.1",
      "react-dom/client": "https://esm.sh/react-dom@19.3.1/client",
      "htm": "https://esm.sh/htm@3.1.1",
      "@gorilladesk/ui": "https://egortk.github.io/GorillaDesk_DS/kit/ui.js"
    }
  }
  </script>
</head>
<body class="bg-environment-surface-canvas font-ui text-content-neutral-text-default">
  <div id="root"></div>
  <script type="module">
    import { createElement, useState } from 'react';
    import { createRoot } from 'react-dom/client';
    import htm from 'htm';
    import { Button, Input } from '@gorilladesk/ui';
    const html = htm.bind(createElement);

    function App() {
      const [name, setName] = useState('');
      return html`
        <div class="mx-auto flex max-w-md flex-col gap-(--space-lg) p-(--space-xl)">
          <h1 class="font-ui text-heading-lg">New customer</h1>
          <${Input} label="Name" isRequired value=${name} onChange=${setName} placeholder="Jane Cooper" />
          <${Button} variant="primary" onPress=${() => alert(name)}>Save<//>
        </div>`;
    }
    createRoot(document.getElementById('root')).render(html`<${App} />`);
  </script>
</body>
</html>
```

## Rules

1. **Use the components first.** Build with the components below before writing your own markup. Their props are listed in the API section. Do not restyle components with `className`, except for layout (width, margin, grid placement).
2. **Use only tokens, never raw values.** Do not write hex colours, `px` sizes or Tailwind default colours (`bg-blue-500`, `p-4`). Use the utilities listed below, or the CSS variables in `var(--…)` form.
3. **Interaction props follow React Aria.**
   - `onPress` (not `onClick`), `onChange(value)` (it receives the value, not an event), `isDisabled`, `isInvalid`, `isReadOnly`, `isRequired`, `isPending`.
   - Hover, focus and pressed states are built in. Do not add them yourself.
4. **Forms:** every field has its own label props. Fields fill the width of their container.
   - `<Input label="Email" isRequired description="…" errorMessage="…" isInvalid={…} />`. The same props work on TextArea, Select, SearchField, NumberField, PhoneInput, TimeInput, DurationInput, DatePicker, AddressInput, CheckboxGroup and RadioGroup. SearchField has no error.
   - `labelPosition="side"` puts the label in a column on the left; `labelWidth` (`xs`…`xl`) sets the column width. Use one width per form.
   - `maxLength` on a labelled Input or TextArea shows a character counter.
   - Use `Field` only for a row that is not one field: several fields, a field and a button, only a Switch or a button. Give each field inside its own `aria-label` or `label`.
5. **Dark theme:** put `data-theme="dark"` on `<html>` or on any element, and `data-theme="light"` switches a subtree back. Do not use `prefers-color-scheme` or `dark:` classes. The tokens change by themselves.
6. **Icons:**
   - The system has no icon set yet. Pass inline 24×24 SVGs that use `currentColor`. Components size and colour them.
   - `lucide-react` from esm.sh is fine as a stand-in for prototypes.
7. **Font:** Inter (`font-ui`). Set text with the text-style classes below, not with `text-sm` or `font-bold` alone.

## Utilities in ui.css

`ui.css` is compiled ahead of time. Only the classes listed here exist. Anything else needs a `style` attribute with `var(--token)`.

**Layout:**
- display and flex: `flex`, `inline-flex`, `grid`, `hidden`, `flex-col`, `flex-wrap`, `flex-1`, `shrink-0`
- alignment: `items-*`, `justify-*` (`start`, `center`, `end`, `between`, `stretch`, `baseline`)
- grid: `grid-cols-1…12`, `col-span-1…12`
- sizes: `w-full`, `h-full`, `min-h-screen`, `w-fit`, `max-w-{xs…7xl}`, `mx-auto`
- position: `relative`, `absolute`, `fixed`, `sticky`, `inset-0`, `top-0`, `z-(--z-index-{raised,dropdown,sticky,overlay,modal,popover,toast,tooltip})`
- overflow and text: `overflow-auto`, `overflow-hidden`, `truncate`, `whitespace-nowrap`, `text-{left,center,right}`

**Space** (padding, gap, margin):
- `{p,px,py,pt,pr,pb,pl,m,mx,my,mt,mr,mb,ml,gap,gap-x,gap-y}-(--space-{none,3xs,2xs,xs,sm,md,lg,xl,2xl,3xl})`
- Scale: {{space}}.
- Page sections: `{p,px,py,pt,pb,gap}-(--space-section-{xs,sm,md,lg,xl})`.

**Element sizes:**
- control heights: `h-control-height-{3xs,2xs,xs,sm,md,lg,xl,2xl}` (md = 32 px, the default control)
- control widths: `w-control-width-{xs…xl}`

**Radius, border, shadow:**
- radius: `rounded-{none,xs,sm,md,lg,xl,2xl,3xl,full}`
- border: `border`, `border-{t,r,b,l}`, `border-(length:--border-width-{md,lg,xl})`, `divide-y`
- shadow: `shadow-container` for cards and panels, `shadow-elevation` for floating layers

**Text styles** (class lists):
{{textStyles}}

**Environment colours** (page structure):
- Surfaces:
  - `canvas`: the app background.
  - `default`: cards and panels.
  - `raised`: a surface on top of `default`.
  - `sunken`: wells.
  - `overlay`: popovers.
  - `inverse`: dark tooltips.
- Borders: `default`, `muted`, `strong`.
- Scrim: behind modals.

{{environment}}

**Content colours** (text, icons and tinted fills in content):
- Intents: `neutral` for normal text, `primary` for brand purple, `secondary`, `subsidiary`, `accent` (yellow), `success`, `warning`, `danger`, `inverse`.
- Each intent has `bg`, `border`, `text` and `icon`, in steps from `faint` to `strong`.
- Body text is `text-content-neutral-text-default`; secondary text is `text-content-neutral-text-muted`.

{{content}}

## Component API

The TypeScript declarations of every exported component. Props not listed are passed through to the React Aria component the type extends (for example `aria-label`, `autoFocus`, `name`).

{{api}}

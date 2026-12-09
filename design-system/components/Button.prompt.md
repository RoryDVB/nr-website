Brand action button — use for any primary, secondary, or tertiary action. Primary is teal-on-ink; use `inverse` (ink) on light hero sections and `secondary`/`ghost` for lower emphasis.

```jsx
<Button variant="primary" size="md" onClick={save}>Get started</Button>
<Button variant="secondary" leadingIcon={<i data-lucide="plus" />}>New round</Button>
<Button variant="ghost" size="sm">Cancel</Button>
```

Variants: `primary` (teal), `gold` (secondary amber accent), `inverse` (ink black), `secondary` (outline), `ghost` (transparent), `danger`. Sizes: `sm` `md` `lg`. Supports `leadingIcon`/`trailingIcon`, `fullWidth`, `disabled`.

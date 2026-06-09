**Button** — the primary call-to-action; verb-first, sentence-case labels. Use one `primary` per view; `whatsapp` only on the share action.

```jsx
<Button variant="primary" size="lg" block iconLeft={<i data-lucide="link" />}>
  Generar enlace
</Button>
<Button variant="whatsapp" iconLeft={<i data-lucide="share-2" />}>Compartir por WhatsApp</Button>
<Button variant="ghost" iconLeft={<i data-lucide="download" />}>Descargar como imagen</Button>
```

Variants: `primary` (flame coral), `secondary` (candle gold), `ghost` (outlined), `whatsapp` (green). Sizes `sm|md|lg`, plus `block` for full-width. Press gives a small spring scale; hover darkens the same hue.

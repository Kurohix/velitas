**TemplateCard** — selectable tile in the visual plantilla picker; shows a live mini-preview from the theme's own tokens. Lay out 2–3 across in a `role="radiogroup"` grid.

```jsx
<div role="radiogroup" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
  <TemplateCard theme="pirate" name="Aventura pirata" tagline="Mar y tesoros" selected={t==='pirate'} onSelect={() => setT('pirate')} />
  <TemplateCard theme="space"  name="Galáctico"       tagline="Estrellas y neón" selected={t==='space'}  onSelect={() => setT('space')} />
  <TemplateCard theme="floral" name="Floral pastel"   tagline="Suave y romántico" selected={t==='floral'} onSelect={() => setT('floral')} />
</div>
```

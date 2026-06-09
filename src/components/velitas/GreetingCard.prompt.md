**GreetingCard** — the final animated felicitación. Self-contained: it applies the theme, paints the themed background + decoration, animates the name in, and bursts confetti once. Use `fullBleed` for the full-screen greeting screen.

```jsx
<GreetingCard
  theme="pirate"
  name="Lucía"
  date="8 de junio"
  message="Que este nuevo año te traiga tesoros y aventuras. ¡A celebrar!"
  fromName="Mateo"
/>
```

All entrance motion degrades to the visible end-state under `prefers-reduced-motion`.

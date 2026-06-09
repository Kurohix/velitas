**Confetti** — one-shot festive burst using the active theme's confetti colors. Decorative; respects reduced-motion. Put it inside a `position: relative` container (e.g. the GreetingCard).

```jsx
<div style={{ position: 'relative' }}>
  <Confetti count={40} play={celebrate} seed={2} />
  {/* ...content... */}
</div>
```

Bump `seed` to re-trigger a fresh burst. Set `play={false}` for a static scatter.

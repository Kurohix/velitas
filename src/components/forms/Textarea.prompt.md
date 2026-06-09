**Textarea** — labeled multi-line field for the greeting message. Pass `maxLength` for a live counter.

```jsx
<Textarea
  label="Tu mensaje"
  helper="Escribe algo de corazón. Lo verá al abrir el enlace."
  maxLength={240}
  value={msg}
  onChange={(e) => setMsg(e.target.value)}
/>
```

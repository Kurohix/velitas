**Input** — labeled text field. Labels are sentence-case, often phrased as a friendly question.

```jsx
<Input label="¿Quién cumple años?" placeholder="Ej. Lucía" icon={<i data-lucide="cake" />} />
<Input label="Fecha" optional helper="Se mostrará como “8 de junio”." type="date" />
```

Props: `label`, `helper`, `error`, `optional`, `icon`, plus all native input attrs. Focus recolors the border to primary + soft ring.

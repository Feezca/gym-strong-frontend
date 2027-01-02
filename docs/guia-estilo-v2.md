# Guía de estilo v2: teal + cristal

Reemplaza la paleta, la tipografía y las reglas de "sin blur / sin gradientes" de `stitch/gymapp_design_system.md`.
Se mantienen: voseo, formatos ARS y dd/mm/yyyy, badges de cuota con texto, áreas táctiles de 48px.

## 1. Dos intensidades, un mismo sistema
| Zona | Fondo | Cards | Blur |
|---|---|---|---|
| Socio (y login) | Gradiente | Cristal | Sí |
| Admin / Staff / Profe | Menta muy claro, liso | Blancas, sin borde marcado | Solo header y nav flotante |

Las tablas y formularios largos no llevan blur: se leen peor.

## 2. Tokens (`app/globals.css`)
Valores aproximados, tomados a ojo de las referencias. Reemplazan a los de `:root`.

```css
:root {
  --radius: 1.25rem;
  --background: #f3f8f7;
  --foreground: #0b1f21;
  --card: #ffffff;
  --card-foreground: #0b1f21;
  --primary: #063235;
  --primary-foreground: #ffffff;
  --secondary: #d8edea;
  --secondary-foreground: #063235;
  --accent: #d8edea;
  --accent-foreground: #063235;
  --muted: #e8f1f0;
  --muted-foreground: #52696b;
  --border: #dce8e6;
  --input: #dce8e6;
  --ring: #2f7d7e;
}

/* Poner la clase en el layout del socio */
.theme-member {
  --foreground: #ffffff;
  --card: rgb(255 255 255 / 0.10);
  --card-foreground: #ffffff;
  --primary: #ffffff;
  --primary-foreground: #063235;
  --muted-foreground: rgb(255 255 255 / 0.75);
  --border: rgb(255 255 255 / 0.18);
  color: var(--foreground);
  background: linear-gradient(180deg, #0f2b33 0%, #35697a 30%, #5f97a0 48%, #a8677a 66%, #17282a 100%) fixed;
}

@utility glass {
  background: rgb(255 255 255 / 0.10);
  border: 1px solid rgb(255 255 255 / 0.18);
  backdrop-filter: blur(20px) saturate(140%);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.12);
}

@media (prefers-reduced-transparency: reduce) {
  .glass { background: #1d4248; backdrop-filter: none; }
}
```

Eliminar el bloque `.dark` si la app queda con un solo tema.

## 3. Tipografía
Instrument Sans para todo; Doto (punteada) solo para una cifra grande por pantalla (volumen, peso, racha).
Alternativa más redondeada para el texto: Poppins.

```tsx
// app/layout.tsx
import { Instrument_Sans, Doto } from 'next/font/google'

const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument' })
const dots = Doto({ subsets: ['latin'], variable: '--font-doto' })

<html lang="es" className={`${sans.variable} ${dots.variable}`} suppressHydrationWarning>
  <body className="font-sans antialiased">
```

```css
/* dentro de @theme inline, reemplaza las fuentes actuales */
--font-sans: var(--font-instrument), system-ui, sans-serif;
--font-display: var(--font-doto), monospace;
```

## 4. Componentes (`components/shared/`)
- `GlassCard`: `glass rounded-3xl p-4`.
- `StatTile`: número 2xl semibold + etiqueta chica. Grilla de 2 columnas.
- `BigMetric`: `font-display text-7xl font-black tabular-nums` + unidad chica.
- `PillButton`: `h-12 rounded-full`. Una sola acción principal por pantalla.
- `ScreenHeader`: botón circular atrás o cerrar + título.
- `FloatingNav`: píldora flotante; el ítem activo muestra ícono y texto, el resto solo ícono (con `aria-label`).
- `TrendChart`: recharts, línea `monotone` blanca, sin grilla ni ejes, un punto destacado.

## 5. Reglas de limpieza
- Espaciado: 4, 8, 16, 24, 32. Margen de pantalla: 20px en mobile.
- Máximo 3 tamaños de texto por card.
- Como mucho 6 superficies con blur visibles; no anidar cristal dentro de cristal.
- Texto blanco solo sobre zonas oscuras del gradiente (contraste mínimo 4.5:1).
- Un solo set de íconos (lucide), trazo 1.5.
- En el layout del socio: "Inicio" y "Rutina" apuntan a la misma ruta; dejar uno.
- Borrar componentes sin uso (sección 9 de la auditoría).

## 6. Orden de trabajo
1. Actualizar `stitch/gymapp_design_system.md` con esta guía.
2. Tokens y fuentes.
3. Componentes compartidos.
4. Piloto: "Sesión completada" o perfil del socio (con datos de ejemplo si el backend no los da). Probar en un celular real.
5. Login.
6. Admin: dashboard, socios, pagos.

## 7. Prompt para Stitch
> App móvil de gimnasio en español argentino (voseo). Estilo calmo y limpio: fondo con gradiente vertical de teal oscuro a celeste y rosado atardecer, cards de vidrio esmerilado con borde blanco sutil y radio 24px, botones píldora, tipografía Instrument Sans, una cifra protagonista en fuente punteada, mucho aire. Pantalla: [nombre y datos]. Incluí estados de carga, vacío y error.

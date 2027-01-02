---
name: "GymApp"
description: "Guía de estilo v2 (Teal + Cristal) para GymApp en Argentina: dos intensidades visuales, Instrument Sans + Doto, voseo, ARS y dd/mm/yyyy."
---

## Overview — Dos intensidades, un mismo sistema

GymApp v2 unifica la experiencia bajo una identidad **Teal + Cristal** adaptada al contexto de uso:

| Zona | Fondo | Cards | Blur |
|---|---|---|---|
| **Socio (y Login)** | Gradiente vertical (`#0f2b33` → `#35697a` → `#5f97a0` → `#a8677a` → `#17282a`) | Cristal (`rgb(255 255 255 / 0.10)`, borde `rgb(255 255 255 / 0.18)`, radio `24px`) | Sí (`blur(20px) saturate(140%)`) |
| **Admin / Staff / Profe** | Menta muy claro, liso (`#f3f8f7`) | Blancas (`#ffffff`), sin borde marcado | Solo header y nav flotante |

### Reglas de limpieza
- **Do:** Mantener español argentino con voseo (`Ingresá`, `Buscá`, `Registrá`), moneda en ARS (`$45.000`), fechas `dd/mm/yyyy`, badges de cuota siempre con texto (`Al día`, `Por vencer`, `Deudor`) y áreas táctiles mínimas de `48px`.
- **Do:** Respetar el espaciado `4, 8, 16, 24, 32` y margen lateral de `20px` en mobile.
- **Do:** Usar como máximo 3 tamaños de texto por card y como máximo 6 superficies con blur visibles.
- **Don't:** Nunca anidar cristal dentro de cristal, ni aplicar blur en tablas o formularios largos.
- **Don't:** Nunca usar texto blanco sobre zonas claras del gradiente (mantener contraste mínimo 4.5:1).

## Colors

```yaml
colors:
  primary: "#063235"
  on-primary: "#FFFFFF"
  primary-hover: "#0A464A"
  primary-container: "#D8EDEA"
  on-primary-container: "#063235"
  background: "#F3F8F7"
  on-background: "#0B1F21"
  surface: "#FFFFFF"
  on-surface: "#0B1F21"
  surface-variant: "#E8F1F0"
  on-surface-variant: "#52696B"
  muted: "#52696B"
  outline: "#DCE8E6"
  ring: "#2F7D7E"
  glass-surface: "rgba(255, 255, 255, 0.10)"
  glass-border: "rgba(255, 255, 255, 0.18)"
  glass-muted: "rgba(255, 255, 255, 0.75)"
  success: "#059669"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  warning: "#D97706"
  warning-container: "#FFFBEB"
  on-warning-container: "#92400E"
  error: "#DC2626"
  error-container: "#FEF2F2"
  on-error-container: "#991B1B"
```

## Typography

**Instrument Sans** para toda la interfaz y **Doto** (fuente punteada) reservada exclusivamente para una cifra protagonista por pantalla (`big-metric`, por ejemplo volumen, peso, racha o asistencia). Todos los valores numéricos llevan `tabular-nums`.

```yaml
typography:
  big-metric:
    fontFamily: "Doto"
    fontSize: 72px
    fontWeight: 900
    lineHeight: 76px
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 36px
    fontWeight: 700
  headline-lg:
    fontFamily: "Instrument Sans"
    fontSize: 24px
    fontWeight: 700
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
```

## Componentes compartidos v2

- **GlassCard**: `glass rounded-3xl p-4` (blur `20px`, `saturate(140%)`, borde blanco `18%`).
- **StatTile**: número `2xl` semibold + etiqueta chica, en grilla de 2 columnas.
- **BigMetric**: `font-display text-big-metric tabular-nums` + unidad chica.
- **PillButton**: `h-12 rounded-full`. Una sola acción principal por pantalla.
- **ScreenHeader**: botón circular atrás/cerrar + título.
- **FloatingNav**: píldora flotante; el ítem activo muestra ícono y texto, el resto solo ícono con `aria-label`.
- **TrendChart**: línea `monotone` blanca sin grilla ni ejes, con un punto destacado.

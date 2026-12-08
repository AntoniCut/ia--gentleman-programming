# Paso 10 — Design canvas

> **Lo que dice el tour**
>
> Ask for a screen, mockup or landing page and get HTML artboards on a local canvas to compare, comment and hand off.
> Try: `/gentle:design`

## Qué es

Pedís una pantalla, un mockup o una landing, y lo que sale no es una descripción ni un wireframe de texto: son **artboards en HTML** puestos en un canvas local que se abre en tu navegador. Los comparás, los comentás y después los pasás a implementación.

Ese es el punto: el diseño se discute sobre algo que existe y se puede mirar, no sobre prosa.

## Dónde vive

```text
design/<slug>/
├── 01-<variante>.html
├── 02-<variante>.html
├── comments.json
└── ...
```

Un directorio por diseño, un HTML por artboard. `comments.json` guarda los comentarios que hacés sobre el canvas; `design/system.md` guarda el sistema de diseño del proyecto cuando existe.

## El ciclo

```text
1. /gentle:design          → lista los diseños y el estado del sistema
2. se piden 2-3 variantes  → artboards en el canvas, para comparar
3. comentás sobre la pieza → quedan en comments.json
4. se aplican los cambios  → el canvas se refresca
5. implement <artboard>    → handoff: esa pieza pasa a ser la referencia
```

## Las decisiones que se toman ahí

| Pieza | Qué resuelve |
|---|---|
| **Varias variantes** | Comparar direcciones visuales en paralelo, no de a una |
| **Comentarios en el canvas** | Señalar sobre la pieza concreta, no en el chat |
| **Sistema de diseño** | Si el proyecto tiene fuentes de diseño y no tiene `design/system.md`, primero se sincroniza |
| **Handoff** | Elegir un artboard como referencia de implementación, y reportar avance con URL del preview |

## El handoff no es "ya está hecho"

Cuando se elige un artboard, el estado pasa a `in_progress`, y recién a `implemented` cuando el trabajo está hecho, con la URL del preview del app corriendo. La distinción importa: elegir la referencia visual no es lo mismo que haberla construido.

## Cuándo usarlo y cuándo no

- **Sí**: diseño de pantallas, mockups, landing pages, direcciones visuales, "probemos otro enfoque".
- **No**: si querés un diagrama de arquitectura, un modelo de datos o un flujo. Para eso hay otras vistas, y meter un diseño HTML ahí solo agrega ruido.

## Nota sobre este repo

`gentleman-programming` no tiene carpeta `design/`. Si querés probar el canvas acá, el primer pedido la crea. No hay nada que preparar antes.

## Los comandos

```text
/gentle:design
```

Desde la conversación se puede listar, abrir el canvas, pararlo, pedir el handoff de un artboard y reportar avance.

---

Anterior: `paso-09-changes.md` · Siguiente: paso 11 — Voice (pendiente de documentar)

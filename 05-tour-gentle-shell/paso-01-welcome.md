# Paso 1 — Welcome to Gentle Shell

> **Lo que dice el tour**
>
> el Gentleman is a coding agent harness: it explores before it writes, tracks larger work, delegates to subagents and checks its own changes. This tour shows where everything lives.

Este paso no es una función de la app: es el marco conceptual. No te señala un botón, te dice qué estás mirando antes de mostrarte dónde está cada cosa.

## Es un harness, no un chatbot

El modelo solo no sabe cuándo parar, ni cuándo leer antes de escribir, ni cuándo pedir permiso. Gentle Shell es la capa que lo obliga.

La diferencia se ve en el primer pedido. Si le decís "arreglá el login":

- Un chatbot te escupe código.
- Este primero lee el módulo de auth, los tests, ve quién más consume esa función, y recién ahí propone.

## Las cinco afirmaciones del paso

| # | Afirmación | Dónde se ve |
|---|---|---|
| 1 | Es un harness, no un chatbot | Todo el comportamiento |
| 2 | Explora antes de escribir | Paso 2, el prompt |
| 3 | Trackea el trabajo grande | Paso 7, la lista de tareas |
| 4 | Delega a subagentes | Paso 6 |
| 5 | Se chequea a sí mismo | Verificadores y tests |

## El mapa del tour

Los 18 pasos no son todos conceptos. Los primeros son el marco y después viene el mapa de la interfaz.

| Rango | Qué cubre |
|---|---|
| 1 | El marco: qué es esto |
| 2–5 | Cómo le hablás: prompt, paleta, keymaps, modelos |
| 6–9 | Cómo trabaja: subagentes, tareas, jobs, cambios |
| 10–12 | Herramientas: canvas de diseño, voz, música |
| 13–17 | Configuración y estado: customización, permisos, memoria, uso, diagnóstico |
| 18 | Cierre |

## Cómo volver a este paso

```text
/gentle:guide
```

El tour se maneja con `start`, `next`, `previous`, `show <paso>` y `end`. Si el popover se cierra, `start` lo vuelve a abrir en el paso 1; desde ahí podés saltar con `show`.

Los identificadores de los pasos son: `welcome`, `prompt`, `palette`, `keymaps`, `models`, `agents`, `todos`, `jobs`, `changes`, `design`, `voice`, `music`, `customize`, `permissions`, `memory`, `usage`, `diagnostics`, `end`.

---

Siguiente: `paso-02-el-prompt.md`

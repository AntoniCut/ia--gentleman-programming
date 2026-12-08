# Paso 7 — Task list

> **Lo que dice el tour**
>
> For larger work the agent keeps a visible task list and updates it as each task starts and finishes.
> Try: `ctrl+shift+t`

Este es el paso que te permite auditar si el agente realmente hizo lo que dijo que hizo.

## Cuándo aparece y cuándo no

Si aparece una lista por todo, la lista deja de significar nada. Por eso la distinción:

| Tamaño | Qué pasa |
|---|---|
| **Chica** — entendida, riesgo contenido, resumible desde el diff | No hay lista. Se hace y se reporta |
| **Grande** | Lista visible + documento de feature en disco |

El criterio de "chica" no es la cantidad de archivos ni de tests. Es: si alguien pudiera terminar el trabajo con tu pedido original y el `git diff`, es chica.

## Qué se crea antes de la primera línea de código

Para trabajo grande, tres cosas y en ese orden:

1. **`odd/tasks/<feature>.md`** — el documento que leen los subagentes.
2. **El espejo en memoria** (`odd/<feature>/tasks` en Engram), para que sobreviva a la sesión.
3. **La lista visible** en la UI, proyectada desde ese documento.

Nada de esto se hace después. Se hace antes de tocar el código. Si te aparece una lista a mitad del trabajo, algo se hizo mal.

## El documento

```text
encabezado de 2-3 líneas
## Specs    → requisitos numerados S1, S2, S3... con tus palabras textuales
## Tasks    → una línea por tarea: ID, S# que cubre, ruta, commit
## Log      → L1 = tu pedido original, literal. Después, las correcciones
```

Dos reglas que no son cosméticas:

- **Los `S#` citan tus palabras textuales.** No se parafrasean ni se agregan requisitos que no pediste. Un subagente que lee el documento lee tu pedido, no la interpretación de otro.
- **El `## Log` es append-only.** Si cambiás un requisito, se agrega tu frase literal, se reescriben solo los `S#` afectados y se reabre solo la tarea que corresponde.

## Cómo se mantiene la lista

Estas reglas son lo que la vuelve confiable:

- Una tarea se marca **en curso antes** de empezar y **terminada justo después**. Nunca dos en curso a la vez.
- Cuando el plan cambia, se reescribe la lista completa. No se parchea.
- Una tarea **bloqueada** espera algo fuera de la lista: una persona, un permiso, otra autorización. Una dependencia dentro de la lista no es bloqueo, es orden.
- Una tarea que el plan volvió obsoleta se marca **descartada**, no terminada. Descartada no cuenta como abierta y no ensucia el conteo.
- **No se marca terminado con tests en rojo.** Ese es el punto entero.

## Para qué te sirve a vos

1. **Ver el avance sin leer el diff.** La lista se actualiza en vivo.
2. **Cortar a tiempo.** Si va para el lado equivocado en la tarea 2, lo frenás antes de la 6.
3. **Pedir cuentas.** Cada tarea terminada tiene que tener un commit que la contenga como evidencia. Si dice `done` y no hay commit, no está hecha.

## El atajo

El tour sugiere `ctrl+shift+t`. Si no responde, verificá en `Customize → Keymaps` (paso 4). El texto del tour ya fue impreciso con `alt+k`.

---

Anterior: `paso-06-subagentes.md` · Siguiente: `paso-08-background-jobs.md`

# Paso 6 — Subagents

> **Lo que dice el tour**
>
> The agent hands exploration, writing or verification to subagents. They appear as they run; open them to read what they are doing.
> Try: `/gentle:agents` · `alt+a`

Este es el paso que más cambia la forma de trabajar. El mapa completo, con el diagrama y las tablas de roles y riesgos, está en `09-subagentes.md`. Acá queda el resumen.

## Qué es un subagente

No es el mismo agente pensando más fuerte. Es un **proceso separado** con cuatro cosas propias:

| Propiedad | Qué significa |
|---|---|
| **Contexto** | Ventana propia. No ve esta conversación: todo lo que necesita le llega en el encargo |
| **Modelo** | El del rol, definido en el profile (paso 5) |
| **Superficie de edición** | Las rutas que puede tocar. Lo hace cumplir el runtime, no el modelo |
| **Verificación** | Sus propias vueltas de chequeo; no hereda las tuyas |

## Para qué sirve

Para que el hilo principal no se llene de basura. Un explorador puede leer treinta archivos y devolver dos mil tokens con evidencia; lo que queda en tu sesión es la conclusión, no los treinta archivos.

## Cuándo se dispara

No es por cantidad de archivos ni porque la tarea sea grande. Son tres condiciones:

1. **Presupuesto de exploración agotado** → si entender requiere más de un lote de lectura, va un explorador.
2. **Dos o más unidades independientes de trabajo pesado** → van en paralelo, cada una con su contexto.
3. **Riesgo alto** → va un verificador independiente, porque juzgar tu propio trabajo no es juzgar.

Y lo que **no** dispara: muchos archivos, un `todo` largo, o "esto suena grande".

## El límite duro

Dos writers en paralelo solo con superficies de edición disjuntas —impuesto por el runtime— o en worktrees separados. Dos procesos escribiendo el mismo archivo se pisan y el resultado se pierde sin error visible.

## Cómo mirarlos

Aparecen en pantalla mientras trabajan; podés abrirlos y leer qué están haciendo.

```text
/gentle:agents
```

El tour dice `alt+a`; igual que con la paleta, en Linux la combinación real puede diferir. Se verifica en `Customize → Keymaps` (paso 4).

---

Anterior: `paso-05-modelos-y-perfiles.md` · Profundización: `09-subagentes.md`

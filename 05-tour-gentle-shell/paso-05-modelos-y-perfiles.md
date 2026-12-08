# Paso 5 — Models and profiles

> **Lo que dice el tour**
>
> Pick the model for the main agent and for each kind of subagent, and save the mix as a profile.
> Try: `/gentle:profiles`

## Dos niveles, no uno

| Nivel | Quién | Qué necesita |
|---|---|---|
| **Agente principal** | El orquestador del hilo | Contexto largo y criterio. Sostiene toda la conversación, decide tamaños y rutea |
| **Cada tipo de subagente** | Explorador, worker, verificador | Un perfil distinto según lo que hace |

Elegir un solo modelo para todo es la omisión más común, y se paga.

## Qué modelo conviene a cada rol

| Rol | Perfil de uso | Modelo razonable |
|---|---|---|
| **Explorador** | Lee mucho, devuelve poco (unos dos mil tokens con evidencia `path:line`) | Rápido y barato |
| **Worker** | Escribe código de verdad, en volumen | Bueno en código |
| **Verificador** | Juzga si el trabajo cumple | Fuerte. Acá no se escatima |

El motivo del verificador: un verificador flojo te da un "está bien" falso, y te enterás en producción, no en la review.

## Qué es un profile

La mezcla guardada con nombre. Guardás "orquestador fuerte + explorador barato + worker bueno + verificador fuerte" y lo reusás sin volver a configurarlo cada vez.

```text
/gentle:profiles
```

## La trampa

Poner el modelo más barato en el agente principal para ahorrar. Lo pagás en ruteo mal hecho: delegaciones que no hacían falta, tareas grandes tratadas como chicas, verificación salteada. Eso cuesta más que el ahorro.

## Cuándo importa de verdad

Solo cuando **hay delegación real**. No se delega por cantidad de archivos ni porque la tarea sea "grande": se delega cuando se cumple una condición concreta. Si no se cumple, el trabajo se hace inline y el profile de subagentes ni se toca.

Las condiciones están en `paso-06-subagentes.md` y, en detalle, en `09-subagentes.md`.

---

Anterior: `paso-04-keymaps.md` · Siguiente: `paso-06-subagentes.md`

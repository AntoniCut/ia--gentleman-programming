# Paso 9 — Changes

> **Lo que dice el tour**
>
> Every uncommitted change of the session and its subagents' worktrees, with its diff. Press o to open a file in your editor.
> Try: `/gentle:changes` · `alt+g`

## Qué agrega

Todo lo que está sin commitear, en un solo lugar. Pero lo importante no es "un diff", es **de dónde lo junta**:

| Origen | Por qué aparece |
|---|---|
| El worktree donde estás trabajando | Es el caso obvio |
| Los worktrees de los subagentes | Cada worker en worktree aislado escribe en otro directorio |
| Un worktree del mismo clon que registraste a mano | Para no tener que cambiar de ventana |

Sin esto, un worker en un worktree separado escribe código que no ves en ningún lado. Te enterás cuando el reporte dice "listo" y el diff estaba a tres directorios de distancia.

## Para qué sirve en serio

**1. Ver el trabajo de los subagentes.** Es la única forma cómoda de revisar qué escribió cada uno cuando corren en paralelo.

**2. Detectar el cruce de superficies.** Si dos workers debían tener superficies disjuntas (paso 6) y acá ves el mismo archivo tocado por los dos, el paralelismo salió mal. Esto se ve en treinta segundos; sin esta vista, se ve en el merge.

**3. Ver lo que NO está commiteado antes de pedir un review.** Un review nativo corre sobre un rango commiteado o sobre un candidato del workspace. Si hay cambios sueltos afuera, no son parte de lo que se revisó. Ese malentendido es caro: "el review aprobó" y había tres archivos sin incluir.

## La tecla `o`

Abre el archivo en tu editor. Es el detalle que hace la diferencia: la app te da el mapa de qué cambió, pero **la lectura fina la hacés en la herramienta que ya usás**. El panel no pretende reemplazar a tu editor.

## Cómo se conecta con el resto

```text
subagentes escriben       →  Changes lo junta
Changes                   →  lo mirás vos (lectura)
commit (bounded slice)    →  el candidato que el review puede evaluar
review                    →  juicio sobre ese candidato
```

El orden importa. `Changes` es visibilidad, no es review ni es aprobación. Ninguna cantidad de lectura en este panel equivale a un test corrido o a un review hecho.

## El atajo

El tour dice `alt+g`. Con `alt+k` ya vimos que el texto del tour no refleja el binding de Linux, así que lo probable es que acá pase lo mismo. Verificá en `Customize → Keymaps` (paso 4).

## Registro manual de worktrees

Si abriste un worktree del mismo clon y querés que aparezca acá, se registra para la sesión. A partir de ahí, `Changes` también lista sus cambios sin commitear.

---

Anterior: `paso-08-background-jobs.md` · Siguiente: paso 10 — Design canvas (pendiente de documentar)

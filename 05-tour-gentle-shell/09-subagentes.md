# 09 — Subagentes: quién hace qué y con qué permisos

Este capítulo es el mapa de la delegación. Responde tres preguntas que suelen quedar mezcladas: **qué es** un subagente, **cuándo** se dispara uno, y **qué puede tocar** mientras corre.

Si todavía no leíste `../04-guia/03-como-funciona-el-agente.md`, empezá por ahí: ese capítulo cuenta los dos niveles (primario y subagentes); este muestra el flujo entre ellos.

## El mapa

```mermaid
flowchart TB
    subgraph principal["Hilo principal — un solo contexto"]
        U["Vos"]
        O["Orquestador<br/>agente primario"]
    end

    subgraph aislado["Subagentes — contexto propio, modelo propio"]
        E["Explorador<br/>lee mucho, devuelve poco"]
        W1["Worker A"]
        W2["Worker B"]
        V["Verificador<br/>juzga, no escribe"]
    end

    U -->|"pide trabajo"| O
    O -->|"explora: más de un lote de lectura"| E
    O -->|"escribe: 2+ unidades independientes"| W1
    O -->|"escribe: 2+ unidades independientes"| W2
    O -->|"verifica: hay riesgo alto"| V
    E -->|"evidencia path:line"| O
    W1 -->|"diff en su superficie"| O
    W2 -->|"diff en su superficie disjunta"| O
    V -->|"veredicto por requisito"| O
    O -->|"sintetiza y responde"| U
```

Lo que hay que leer en ese diagrama: **las flechas no vuelven a vos**. Todo lo que un subagente produce aterriza en el orquestador, que lo sintetiza y te responde. Vos nunca hablás con un subagente en el medio.

## Qué es exactamente un subagente

No es el mismo agente pensando con más esfuerzo. Es un proceso aparte con cuatro cosas propias:

| Propiedad | Qué significa en la práctica |
|---|---|
| **Contexto** | Ventana propia. No ve esta conversación, ni tus mensajes, ni lo que ya se decidió. Todo lo que necesita saberle llega en el encargo |
| **Modelo** | El que definiste para ese rol en el profile. Un explorador puede ir en un modelo barato y rápido; el verificador no debería |
| **Superficie de edición** | Las rutas que tiene permitido tocar. Lo hace cumplir el runtime, no la buena voluntad del modelo |
| **Verificación** | Sus propias vueltas de chequeo. No hereda los tests que corriste vos |

La consecuencia más importante es la del contexto: el hilo principal se mantiene limpio. Un explorador puede leer treinta archivos y devolver dos mil tokens con evidencia; lo que queda en tu sesión es la conclusión, no los treinta archivos.

## Los tres roles

Los nombres cambian según el entorno (en OpenCode son `explore`, `worker`, `verify`; en Pi llevan prefijo `gentle-ai-`), pero los roles son los mismos:

| Rol | Se le pide | Devuelve | Modelo razonable |
|---|---|---|---|
| **Explorador** | Entender código existente | Evidencia `archivo:línea` y una síntesis corta | Rápido y barato |
| **Worker** | Escribir una unidad de trabajo | El diff, más qué `S#` cubrió | Bueno en código |
| **Verificador** | Juzgar si cumple | Veredicto por requisito, con lo que falló incluido | Fuerte: juzgar mal es peor que no juzgar |

Un detalle que no conviene saltear: el verificador es independiente **a propósito**. Revisar tu propio trabajo tiene un sesgo conocido: uno valida lo que quiso hacer, no lo que efectivamente hizo. Por eso la verificación de un cambio de riesgo alto no la hace el mismo proceso que lo escribió.

## Cuándo se dispara la delegación

Estas son las condiciones reales. Ninguna es "la tarea es grande" ni "hay muchos archivos":

1. **Presupuesto de exploración agotado.** Si entender el asunto requiere más de un lote de lectura —o más de unas pocas consultas— va un explorador. El criterio es cuánto contexto cuesta entender, no cuántos archivos hay.
2. **Dos o más unidades de trabajo independientes.** Si hay dos comportamientos que se pueden resolver por separado y cada uno es trabajo pesado, van juntos en paralelo. Los tests, la documentación y el código de un mismo comportamiento son **una sola unidad**: no se parten.
3. **Riesgo alto declarado.** Cuando el cambio toca algo de esta lista, va un verificador independiente:

| # | Riesgo | Ejemplo |
|---|---|---|
| 1 | Datos irreversibles | Una migración, un borrado, un cambio de formato |
| 2 | Seguridad | Auth, permisos, credenciales, guardas |
| 3 | Contratos que otros consumen | API pública, flags de CLI, formatos de config |
| 4 | Concurrencia | Estado compartido, locks |
| 5 | Entrega y entorno | Instaladores, release, CI, dependencias |
| 6 | Sin test que lo cubra | Un cambio donde ningún test detectaría la regresión |

## Cuándo no se delega

- **Pocos archivos, cambio entendido.** Se hace inline. Delegar acá solo suma latencia y una capa de comunicación.
- **La tarea es grande pero indivisible.** Tamaño no es sinónimo de paralelismo.
- **El worker ya falló varias veces.** No se relanza el mismo intento para esquivar un límite. Se diagnostica el motivo y, si hay una hipótesis nueva, se relanza con otro alcance.
- **Para evitar enfrentar un fallo.** Si algo se rompió, lo resuelve el padre. Delegarlo es trasladar el problema, no resolverlo.

## El límite duro: dos writers a la vez

Dos writers en paralelo **solo** si sus superficies de edición no se solapan, o si cada uno trabaja en un worktree aislado. Esto lo impone el runtime.

El motivo es simple: dos procesos escribiendo el mismo archivo se pisan y el resultado se pierde sin error visible. Si las superficies se solapan, se serializa.

## Cómo mirarlos mientras corren

Aparecen en pantalla a medida que trabajan y podés abrirlos para leer qué están haciendo. No son una caja negra que devuelve un resultado después de veinte minutos.

- `/gentle:agents`
- `alt+a` (en Linux la combinación real suele ser otras; el paso 4 de `/gentle:guide` te muestra la tabla de atajos y te deja reasignarla)

## Para seguir

- El qué hacen los subagentes en cada paso del método: `../04-guia/04-odd.md`
- El detalle por entorno: `../04-guia/06-opencode.md` y `../04-guia/07-cursor.md`
- La app de escritorio: `08-gentle-shell-desktop.md`

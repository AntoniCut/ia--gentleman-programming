# Paso 8 — Background jobs

> **Lo que dice el tour**
>
> Long commands such as builds or test suites run in the background while you keep talking to the agent.
> Try: `/gentle:jobs` · `ctrl+shift+j`

## El problema que resuelve

Un `npm run build` tarda tres minutos. Una suite completa, seis. Una migración con tests de integración, lo que tarde. Si el agente se queda esperando de forma síncrona, la sesión se congela: no podés preguntar nada, no podés corregir el rumbo, no podés frenarlo a mitad.

Un job en background desacopla esas dos cosas. El comando corre en su proceso, el agente recupera el control, y **el resultado llega solo cuando termina**.

## Cuándo va en background y cuándo no

La división no es de gusto:

| Tipo de comando | Dónde corre |
|---|---|
| Local, finito, determinístico, probable que termine en segundos (`git status`, un test puntual, un `grep`) | Síncrono, con timeout explícito |
| Largo o de duración desconocida (builds, suites completas, CI) | Background |
| Esperas externas (una API que levanta, un deploy, un servidor) | Background |
| Servidores de desarrollo | Background |

Un timeout síncrono **no se reintenta igual**. Se diagnostica la causa: si es duración, el mismo comando va a background; si es otra cosa, se arregla y se vuelve a correr.

## Cómo funciona el ciclo

```text
1. Se lanza el comando y vuelve un id al instante
2. La sesión sigue libre: podés hablar, pedir otra cosa, revisar
3. Al terminar, llega un aviso automático con el código de salida y el final del log
```

Ese aviso es lo importante: **no hay que preguntar si terminó**. No se hace polling ni se duerme esperando. El aviso despierta el turno y el trabajo sigue solo.

Por eso la regla que vas a ver en el uso real: si el agente promete un reporte, es porque ya hay trabajo corriendo que lo va a despertar. Si no, es una promesa al aire.

## Job listo para terminar vs monitor

Hay dos maneras de seguir un job, y sirven para cosas distintas:

| Necesidad | Forma |
|---|---|
| Querés **un resultado** cuando termine | Job con aviso de salida |
| Querés **reaccionar a cada línea** mientras corre (un log de errores, un CI que va reportando checks) | Monitor en streaming |

El monitor emite cada línea como evento mientras el proceso vive, así que se usa filtrando la salida — un `grep` en el pipe — o te inunda.

## Los límites

- Hay un tope de jobs simultáneos (25). Si se llena, algo quedó colgado.
- Un job se puede **frenar**, y eso mata todo el árbol de procesos, no solo el padre.
- La salida larga se trunca en pantalla pero queda en un archivo, y se lee de ahí. Nada de `cat` completo en el hilo.
- Un job frenado no emite aviso de salida. Si frenás algo, no esperes notificación: ya sabés que no va a llegar.

## Por qué te importa a vos

Porque te devuelve el control. La diferencia práctica es esta:

- **Sin background:** pedís un cambio, corren los tests, la app se queda pensando, y volvés cuando termina.
- **Con background:** pedís el cambio, los tests arrancan, y mientras tanto podés leer otro archivo, pedir la documentación o simplemente decidir que no, que vaya para otro lado.

## Los comandos

```text
/gentle:jobs
ctrl+shift+j
```

Como con los atajos anteriores: si `ctrl+shift+j` no responde, la fuente de verdad es `Customize → Keymaps` (paso 4).

---

Anterior: `paso-07-task-list.md` · Siguiente: paso 9 — Changes (pendiente de documentar)

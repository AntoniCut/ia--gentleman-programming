# Paso 11 — Voice

> **Lo que dice el tour**
>
> Dictate prompts with push-to-talk; the transcription runs locally.
> Try: `/gentle:voice`

## Qué promete

Dos cosas concretas y una consecuencia:

- **Push-to-talk**: mantenés una tecla, hablás, soltás, y el texto aparece en el prompt. Sin modo de grabación permanente.
- **Transcripción local**: el audio no se manda a ningún servidor. Se procesa en tu máquina.
- **Consecuencia**: no hay costo por minuto, y funciona sin conexión.

La parte local no es un detalle de implementación, es la decisión que hace que la función sea usable: dictar código en voz alta implica decir nombres de archivos, identificadores y rutas. Si eso se sube a un servicio, estás mandando pedazos de tu proyecto y de tu arquitectura a un tercero.

## Qué encontré en el binario 0.1.35

Antes de explicarte cómo se usa, verifiqué qué hay realmente en esta versión:

```text
session.soon.voice   "Local voice dictation"
Speech.StartDictate  "Start dictation"
Speech.Stop          "Stop dictation"
Speech.Unavailable   "Dictation unavailable"
```

Dos lecturas, y conviene no mezclarlas:

**El nombre está bien.** La etiqueta es literalmente "Local voice dictation", así que la promesa de transcripción local está en el producto, no solo en el tour.

**Pero está anunciada como próxima, no como disponible.** La clave `session.soon.voice` usa el prefijo `soon` que la app reserva para funciones que todavía no salieron, y existe un estado explícito `Dictation unavailable`. En 0.1.35 no pude confirmar que el dictado funcione de verdad.

**Conclusión honesta**: escribí este capítulo sobre lo que la función *es*, porque no pude probarla. Probala vos y si la app dice "no disponible", es el estado esperado de esta versión, no algo que esté mal configurado.

## Cómo se probaría

```text
/gentle:voice
```

Si arranca, el flujo es: invocás, mantenés la tecla de push-to-talk, hablás, soltás, y el texto transcrito entra al prompt para que lo revises antes de mandarlo. Nunca se envía solo: la transcripción es un borrador, no un envío.

## Por qué el push-to-talk y no el dictado continuo

Un dictado siempre encendido en una herramienta de desarrollo es una mala idea: el micrófono captura tus conversaciones, tu música y las reuniones. El push-to-talk acota la ventana de grabación a un acto deliberado.

Si algún día hay modo continuo, conviene pensarlo dos veces antes de activarlo.

## La tercera imprecisión del tour

Ya van tres pasos donde el texto del tour no coincide con la app:

| Paso | El tour dice | La app dice |
|---|---|---|
| 3 | `alt+k` | `ctrl+alt+k` en Linux |
| 6 | `alt+a` | `Ctrl+Shift+A` |
| 11 | presentado como función disponible | marcada como próximamente |

Las dos primeras eran atajos mal traducidos. Esta es distinta: **anuncia como disponible algo que puede no estar operativo**. No es un defecto de tu instalación.

## Para seguir

- El dictado local, cuando salga, se apoya en las mismas preferencias que el resto: `Customize` (paso 13).
- Si el micrófono no responde, el problema está en el sistema operativo antes que en la app: permisos de audio y dispositivo de entrada.

---

Anterior: `paso-10-design-canvas.md` · Siguiente: `paso-12-music.md`

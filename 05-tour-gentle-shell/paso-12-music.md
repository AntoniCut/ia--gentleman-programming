# Paso 12 — Music

> **Lo que dice el tour**
>
> Background music while you work, controlled from the prompt.
> Try: `/gentle:music`

## Qué promete

Tres ideas en una línea:

- **Música de fondo**: algo que suena mientras trabajás, no un reproductor que tenés que atender.
- **Controlada desde el prompt**: se maneja con un comando, sin salir de la sesión ni abrir otra app.
- **Implícito en "background"**: no interrumpe. Suena y vos seguís escribiendo.

La tercera es la que hay que revisar, porque el mecanismo real no es exactamente ese.

## Qué hay realmente en la 5.1.0

El comando existe y está registrado:

```text
extensions/gentle-music.ts:24   MUSIC_COMMAND_NAME = "gentle:music"
extensions/gentle-music.ts:329  pi.registerCommand(MUSIC_COMMAND_NAME, { ... })
```

Pero la música no viene con Pi. No hay ni una pista de audio en el paquete: los únicos sonidos propios son `assets/sounds/{attention,error,success}.wav`, que son avisos de la interfaz, no música.

Lo que hace la extensión es **cederle la terminal a otro programa**: `gentle-stream`, un reproductor en Python que compone la música en vivo. La app le pasa el control (`spawn` con `stdio: inherit`) y recuperás la sesión con una tecla.

La resolución del reproductor tiene cuatro intentos, en este orden:

1. `gentle-stream` en el `PATH`.
2. El reproductor que trae la instalación gestionada.
3. `uvx --from <spec>`.
4. `uv tool run --from <spec>`.

Si la instalación está gestionada (`GENTLE_SHELL_PREFIX` definido), la primera vez descarga uv, Python 3.13 y el reproductor en `<prefix>/music`. Son unos 150 MB.

## Cómo se controla desde el prompt

El comando acepta **una sola palabra** con significado propio:

```text
/gentle:music next      → siguiente pieza, mismo ánimo
/gentle:music pause     → pausa
/gentle:music play      → reanuda
/gentle:music stop      → corta
/gentle:music status    → qué está sonando
```

Cualquier otra cosa **no es un error**: se interpreta como *mood* y se le pasa al reproductor como `--mood`.

```text
/gentle:music lluvia en una librería vieja, piano lento
```

El ánimo se escribe en cualquier idioma, porque lo lee el modelo de la sesión (de ahí que el mensaje de la app diga "Any language; Gentle Shell's model reads it"). La extensión también le pasa al reproductor cuál es el modelo activo (`--model provider/id`), así la composición usa lo que ya tenés configurado.

Dentro del reproductor, dos teclas:

| Tecla | Qué hace |
|---|---|
| `b` | Volver a Pi y dejar la música sonando |
| `q` | Volver a Pi y cortar la música |

El estado que guarda Pi es mínimo: un flag en memoria. Cuando la sesión se cierra con `quit`, ejecuta `ctl stop` para no dejar música huérfana. **No** hay claves de configuración, ni atajo por defecto, ni control de volumen del lado de Pi: eso vive en el reproductor.

## Qué necesita tu máquina

Acá está la parte que el tour no cuenta. Verificado en esta máquina:

| Requisito | Estado acá | Por qué importa |
|---|---|---|
| Salida de audio vía PortAudio (`sounddevice`) | **No hay `libportaudio*` en el sistema** | El reproductor abre el dispositivo por PortAudio. Los wheels de `sounddevice` suelen traer PortAudio adentro, así que puede andar igual; no lo confirmé |
| Servidor de audio | Sí: PipeWire activo (`pw-play` presente) | Sin servidor de audio no hay salida, por más que el reproductor arranque |
| `uv` / `uvx` | Sí: `~/.local/bin/uv` y `uvx` | Es el camino de arranque cuando el reproductor no está instalado |
| `gentle-stream` | **No instalado** | El primer `/gentle:music` lo baja por uvx, o usa el incluido si la instalación es gestionada |
| FluidSynth + soundfont (opcional) | No instalado | Sólo para instrumentos muestreados (FluidR3_GM). Sin eso, síntesis |
| Terminal interactiva | Sí, en la TUI | En subagentes el comando no se registra (`isChildSession`), sin UI no hace nada, y en Windows no está soportado |

Traducción práctica: **no es una función que ya tenés, es una que se instala la primera vez**. Y el costo no es el comando, es la descarga.

## La app GPUI lo tiene más completo

En el binario 0.1.35 la música aparece como función disponible, no como "próximamente". El botón ♪ en la barra de título, el panel `Music` con:

```text
music.subtitle          "Composed live by gentle-stream"
music.mood.hint         "Any language; Gentle Shell's model reads it."
music.mood.placeholder  "Describe a mood…"
music.next_tip          "Next piece, same mood"
music.volume_label      "Music volume"
music.job.composing.prefix  "Composing"
settings.integrations.music.ready      "Ready: ♪ is in the title bar"
settings.integrations.music.too_old    "Found, but too old for the app (no ctl --json)…"
```

Dos cosas que dicen más que el texto del tour:

- **"Composed live"** confirma que no hay pistas de fondo, hay composición en el momento.
- **`too_old`** existe porque la app habla con el reproductor por `ctl --json`: si tenés un `gentle-stream` viejo, la app lo detecta y te avisa. Es un detalle de ingeniería honesto, y también un modo de falla que conviene conocer.

La app tampoco reproduce audio: orquesta al mismo reproductor. La diferencia es que te da la interfaz que en la TUI es un comando con argumentos.

## La cuarta imprecisión del tour

Ya van cuatro pasos donde el texto del tour y lo que hay no coinciden:

| Paso | El tour dice | La realidad |
|---|---|---|
| 3 | `alt+k` | `ctrl+alt+k` en Linux |
| 6 | `alt+a` | `Ctrl+Shift+A` |
| 11 | Voice, como función disponible | marcada como próximamente (`session.soon.voice`) |
| 12 | "Background music" | música compuesta en vivo por un reproductor externo que hay que instalar |

La de este paso no es un atajo mal traducido ni una función fantasma: es una **imprecisión de costo**. "Background music" suena a algo que viene puesto. En realidad hay una descarga de ~150 MB, un runtime de Python y una dependencia de audio que puede faltar.

## El detalle que explica los números

El tour filtra sus pasos según lo que exista en la sesión:

```text
lib/gentle-guide.ts:69-71  step.requires && !available.has(step.requires) → se omite
```

El conjunto de disponibles sale de los comandos y herramientas registrados. El paso de música tiene `requires: "gentle:music"`, así que:

- En una **sesión hija** (un subagente), el comando no se registra y el paso desaparece.
- En una instalación sin el paquete de música, también.
- Resultado: el tour puede tener menos de 18 pasos, y **"paso 12" no es el mismo paso en todas las máquinas**.

Si en algún momento contás 17 pasos, no se rompió nada: se filtró uno.

## Para seguir

- El tema visual y de preferencias es el paso siguiente: `Customize` (paso 13).
- Si el reproductor no arranca, el orden de diagnóstico es: ¿existe la salida de audio? ¿está PipeWire? ¿`uvx` funciona? ¿la versión de `gentle-stream` es lo bastante nueva?
- Si la app dice `too_old`, actualizá el reproductor antes de tocar la app.

---

Anterior: `paso-11-voice.md` · Siguiente: `paso-13-customize.md`

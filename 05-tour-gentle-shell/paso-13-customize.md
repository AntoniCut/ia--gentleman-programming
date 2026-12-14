# Paso 13 — Customize

> **Lo que dice el tour**
>
> Themes, layout, banner, cards, animations, audio notifications, Vim editing and prompt history, previewed before they apply.
> Try: `/gentle:customize`

## Qué promete

Es la lista más larga de todo el tour: ocho áreas de personalización en una línea.

- **Qué se puede cambiar**: temas, layout, banner, tarjetas, animaciones, notificaciones de audio, edición Vim e historial de prompts.
- **Cómo**: "previewed before they apply" — ves el efecto antes de que rija.

Las dos partes son verificables por separado, y la segunda es la que tiene matices.

## Qué hay realmente

El comando existe y tiene una descripción más larga que la del tour:

```text
extensions/gentle-shell.ts:3303  pi.registerCommand("gentle:customize", {
  description: "Configure appearance, task summary publishing, TPS usage notification,
    audio notifications, Vim editing, RDD, session permissions and global Auto/YOLO
    defaults, and prompt history capture." })
```

O sea: además de las ocho áreas del tour, también configura publicación de resúmenes de tareas, aviso de TPS (tokens por segundo), RDD, permisos de sesión y defaults globales de Auto/YOLO.

**Dónde corre**: sólo en la TUI interactiva (`ctx.mode === "tui" && ctx.hasUI`). Sin UI avisa `"Customization requires an interactive terminal."`. En una sesión hija (subagente) el comando no se registra, y con eso el paso 13 también desaparece del tour.

El panel tiene doce categorías (`lib/visual-customize-view.ts:98`):

```text
Animations · Banner · Themes · Editor · History · Notifications
Layout · Cards · Sections · Keymaps · Profiles · Reset
```

La interacción es una línea por opción: `●` marca lo actual, `›` lo resaltado, y `←/→` cambia. El pie indica si `←/→` aplica en vivo o previsualiza primero.

## Los ocho ítems del tour, uno por uno

| Ítem | Dónde vive | Qué hace | Veredicto |
|---|---|---|---|
| **Themes** | TUI: `Theme: <nombre>` vía la API de temas de Pi; Enter aplica. App: Appearance → Theme | Si la API no está, la fila dice `Themes unavailable; use Pi /settings` | Real en los dos lados |
| **Layout** | TUI: `Task summary`, `Preset`, `Status placement`, `Header placement`, `Density`, `Surface` (`visual-customization.json`). App: Appearance → Workspace layout | Presets con preview que se actualiza al cambiar | Real |
| **Banner** | Sólo TUI: `Banner rose logo: on\|off`, `Banner color: pink\|cyan\|yellow\|green` (`banner.json`) | `explicitChoice`: requiere Enter y **aplica en el próximo arranque** | Real, pero no tiene equivalente en la app |
| **Cards** | TUI: `Card style`, `Card content` (`card-style.json`, `card-content.json`). App: task list y composer | Cambia cómo se ven las tarjetas de tareas y contenido | Real |
| **Animations** | `quality \| performance \| potato` (`animations.json`, default `quality`). App: `animateWhenUnfocused`, `composerParticles` | Tres niveles, incluido `potato` explícito para máquinas lentas | Real |
| **Audio notifications** | `Audio notifications: on\|off`, `Audio: muted\|unmuted`, grupos `Success`/`Error`/`Attention`, `Advanced` (`notifications.json`) | Apagado por defecto. En Linux necesita PulseAudio/PipeWire-Pulse o cae a `paplay`/`pw-play`/`aplay` | Real, con backend |
| **Vim editing** | `Vim: enable\|disable` (`vim.json`). App: `settings.keyboard.vim_keys` / `vimKeys` | Preferencia global; los editores que no soportan Vim siguen con edición normal | Real |
| **Prompt history** | Sólo TUI: `Prompt history capture: enable\|disable` (`history-capture.json`) | **Apagado por defecto**; aplica al próximo prompt y acepta override por variable de entorno | Real, pero no tiene equivalente en la app |

Dos de los ocho (banner e historial de prompts) **son sólo de la terminal**. La app tiene su propia Appearance, Keyboard y Notifications, pero no esos dos.

## "Previewed before they apply": verdad a medias

El preview es real y es de sólo lectura: un bloque que describe la opción resaltada y nunca la aplica (`visual-customize-view.ts:110-111`). Pero si `←/→` la aplica o la previsualiza depende de la fila:

| Aplican después de confirmar (`applyOnMove: false`) | Aplican al mover `←/→` |
|---|---|
| Themes, Banner, Vim, History, Audio, Permisos, Secciones | Layout, Cards, Animaciones, Presets, Surface, Density |

La regla está en el código: `visual-customize-view.ts:565` y `gentle-shell.ts:3515`. Traducción: **lo que se ve mal en el preview no se aplica; lo que se aplica al mover ya rige**, y no hay un "cancelar" global. Para volver atrás están `Reset` (escribe los defaults de visual, banner y animaciones) o el archivo de preferencia de ese tema.

Es una imprecisión más leve que las anteriores del tour, pero es la misma familia: una frase que suena a garantía uniforme y en realidad depende de la opción.

## Dónde viven las preferencias

Ésta es la parte que más confunde en la práctica, porque **terminal y app guardan cosas distintas en lugares distintos**:

**Terminal (gentle-pi)** — un archivo por tema, dentro de su config home:

```text
animations.json          banner.json           vim.json
history-capture.json     notifications.json    tps.json
visual-customization.json  card-style.json     card-content.json
visual-profiles.json
```

En una instalación gestionada como la tuya, el config home es `~/.gentle-shell/agent/config/gentle-ai/`; fuera de ese modo es `~/.pi/gentle-ai`, y se puede mover con `GENTLE_PI_CONFIG_HOME`. En tu máquina **hoy no existe ninguno de esos archivos**: no personalizaste nada todavía, así que todo corre con los defaults.

**App (GPUI)** — `~/.local/share/gentle-shell-gpui/settings.json`, con sus propios temas en `themes/` (`GUIDE.md` y veinte ejemplos en `themes/examples/`: aurora, koi-pond, petals, rosefall, snow-cabin, star-voyage…).

**Lo único compartido** es `notifications.json`. El binario lo dice con todas las letras:

```text
"settings.notifications.note": "Same file as /gentle:customize in the terminal.
  Gentle Shell plays nothing for app tabs (RPC), so the app plays the same tones
  itself; other events (failures, subagents) keep their terminal settings."
```

**Cuándo hace falta reiniciar**: el banner, en el próximo arranque. El tema de la app se toma en unos dos segundos. El resto aplica al momento o en el prompt siguiente.

## Lo que se puede romper

- **Archivos malformados**: fallan seguros (historial apagado, animaciones en `quality`, contenido de tarjetas mínimo) y la TUI **se niega a sobreescribirlos** hasta que los repares: hay que editar el JSON a mano.
- **Tema inválido o inexistente**: `setTheme` lo rechaza, no queda un estado roto.
- **No mezclar temas**: los de la app van en `themes/` de la app; los de Pi, en la carpeta de temas de Pi. `themes/GUIDE.md` lo advierte explícitamente.
- **`potato` existe por algo**: las animaciones cuestan CPU/GPU. Si algún día notás una máquina lenta, es la primera palanca que mirar.
- **Vim es global**: activarlo cambia la edición de todos los editores que lo soportan, no sólo la del editor activo.

## La app 0.1.35: Configuration

En el binario la entrada es:

```text
session.builtins.gentle_customize   "Open Desktop Configuration"
```

Sin prefijo `soon`: **está disponible**. La app la llama Configuration y la organiza así: General, Appearance (Workspace layout, Composer, Task list, Fonts, Theme), Keyboard, Agents, Models, Devices, Integrations, Remote access, Notifications, Updates, Extensions, About. Además de los veinte temas de ejemplo, trae embebidos `Gentleman-Cute`, `Gentleman-Sexy`, `Gentle`, `Studio`, `Studio Light`, `Clay` y `Clay Light`.

La app y la terminal son dos paneles para dos configuraciones que se tocan en las notificaciones, y nada más. Si un cambio no aparece donde lo esperás, ésa es la primera pregunta: ¿lo guardaste del lado de la terminal o del lado de la app?

## Para seguir

- La categoría **Editor** de este mismo panel ya expone `YOLO: ON|OFF · session only`, `Session permissions: NORMAL|AUTO (beta)|YOLO|SUPER-YOLO` y `Default permissions`. Ese es exactamente el tema del próximo paso: `Permissions` (paso 14).
- El recorrido entero está en `/gentle:guide`.

---

Anterior: `paso-12-music.md` · Siguiente: `paso-14-permissions.md`

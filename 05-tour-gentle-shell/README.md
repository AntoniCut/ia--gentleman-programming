# 05 — Tour de Gentle Shell

El recorrido guiado de la app de escritorio, paso por paso, más los dos capítulos que salieron de ahí.

El tour se abre con `/gentle:guide` y tiene 18 pasos. Estos archivos cubren los primeros trece: el marco, cómo le hablás al agente, cómo trabaja por dentro y cómo se configura.

## Los pasos

| Paso | Archivo | De qué trata |
|---|---|---|
| 1 | `paso-01-welcome.md` | El marco: qué es un harness y qué no |
| 2 | `paso-02-el-prompt.md` | Lenguaje natural, comandos con `/`, `Esc` como límite |
| 3 | `paso-03-paleta-de-comandos.md` | El overlay de comandos y su atajo real en Linux |
| 4 | `paso-04-keymaps.md` | Reasignar atajos y usarlos como diagnóstico |
| 5 | `paso-05-modelos-y-perfiles.md` | Modelo del orquestador y de cada rol de subagente |
| 6 | `paso-06-subagentes.md` | Procesos aparte, cuándo se disparan y su límite duro |
| 7 | `paso-07-task-list.md` | La lista visible, el documento de feature y sus reglas |
| 8 | `paso-08-background-jobs.md` | Comandos largos sin congelar la sesión |
| 9 | `paso-09-changes.md` | Todo lo sin commitear, incluidos los worktrees de subagentes |
| 10 | `paso-10-design-canvas.md` | Artboards HTML en un canvas local, comentarios y handoff |
| 11 | `paso-11-voice.md` | Dictado local con push-to-talk |
| 12 | `paso-12-music.md` | Música compuesta en vivo por `gentle-stream` y controlada desde el prompt |
| 13 | `paso-13-customize.md` | Temas, layout, banner, tarjetas, animaciones, audio, Vim e historial de prompts |

## Los capítulos

| Archivo | Origen | De qué trata |
|---|---|---|
| `08-gentle-shell-desktop.md` | Movido de `04-guia/` | La app GPUI: arquitectura, instalación en Linux y acceso remoto |
| `09-subagentes.md` | Movido de `04-guia/` | El mapa completo de la delegación, con diagrama y tabla de riesgos |

Conservan el nombre original para que cualquier nota o enlace que ya apunte a `08-gentle-shell-desktop.md` o `09-subagentes.md` siga siendo reconocible. El prefijo `paso-NN` distingue los pasos del tour de esos capítulos.

## Cómo leer esta carpeta

Si es tu primera vez con la app: `paso-01` a `paso-13` en orden. Son cortos.

Si querés el detalle técnico de la delegación: `09-subagentes.md`.
Si querés instalar o configurar la app: `08-gentle-shell-desktop.md`.

## Lo verificado y lo que no

Dos datos de esta carpeta salieron de inspeccionar el binario, no de la documentación:

- El atajo de la paleta en Linux es `ctrl+alt+k`. El texto del tour dice `alt+k`, que es una abreviación.
- `ctrl+k` está ocupado por otra acción, y por eso la paleta no usa la combinación obvia.
- La música no trae pistas: el paquete no tiene audio de fondo, y el reproductor `gentle-stream` compone en vivo. Sin `libportaudio` en el sistema, la salida depende de lo que traiga el wheel de `sounddevice`.

En cambio `alt+a` para el panel de subagentes aparece solo en el texto del tour y **no fue verificado contra la tabla de keymaps**. Se comprueba en `Customize → Keymaps`.

## Pendiente

Los pasos 14 a 18 del tour todavía no están documentados:

```text
14 permissions
15 memory · 16 usage · 17 diagnostics · 18 end
```

Ojo con la numeración: el tour omite los pasos cuyo comando o herramienta no existe en la sesión (`gentle-guide.ts:69-71`). En una sesión hija, por ejemplo, el paso de música desaparece y el tour queda más corto. El número depende de la máquina.

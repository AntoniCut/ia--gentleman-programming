# 08 — Gentle Shell Desktop (la app GPUI)

> **Ojo con el nombre.** Hay dos cosas distintas que se llaman "desktop":
>
> | Nombre | Qué es | Cómo se instala |
> |---|---|---|
> | **Gentle Shell Desktop** | Herdr app + los mods `gentle-*` y el layout de Gentle Shell. Es la que documenta el repo `gentle-shell` | `gentle-shell desktop` |
> | **Gentle Shell app (GPUI)** | App nativa aparte, en Rust + GPUI, con server propio y acceso remoto. **Es la del video** | Release de `gentle-shell-gpui` |
>
> El video "Gentle Shell Desktop — te explico su arquitectura y cómo puedes usarlo remoto" habla de la **segunda**. Si corrés `gentle-shell desktop` esperando la app del video, vas a instalar Herdr. No es un error: son dos productos distintos con nombres parecidos.

## Qué es la app GPUI

Una app de escritorio nativa (Rust + GPUI) que envuelve a Gentle Shell. No reimplementa el agente: cada tab arranca `gentle-shell --mode rpc` y le habla por el protocolo RPC de Pi. Por eso el Gentleman, ODD, los subagentes, los permisos, Engram, el review y las skills funcionan igual que en la TUI.

La diferencia es lo que agrega alrededor:

- Workspaces y panes con terminales reales.
- Chat con tool calls como tarjetas, thinking colapsable y composer.
- Files, Git (diffs, branches, worktrees) y navegador interno.
- UI generativa: diagramas, tablas, formularios, checklists y canvases que el agente dibuja en la conversación.
- Panel de agentes, jobs, review y estadísticas de uso/costo.
- Temas, fondos animados y música.
- Un **server** que corre las sesiones aunque cierres la ventana.
- **Acceso remoto** desde otra máquina o el teléfono.

## La arquitectura en una imagen

```
┌──────────────────────────────┐
│ App GPUI (Rust)              │  la ventana
│  workspace, tabs, panes      │
└──────────────┬───────────────┘
               │ RPC
┌──────────────▼───────────────┐
│ gentle-shell --mode rpc      │  el agente de cada sesión
└──────────────┬───────────────┘
               │
┌──────────────▼───────────────┐
│ gentle-shell-server          │  dueño de las sesiones
│  (sin ventana, sigue vivo)   │
└───────┬──────────────┬───────┘
        │              │
   esta máquina    otras máquinas
                   (SSH / Tailscale / pairing)
```

Tres ideas que explican todo lo demás:

1. **El core sigue en Go.** La app es la capa Rust/GPUI. No hay dos cerebros: hay un core y un cliente.
2. **El server es el dueño de las sesiones.** Cerrar la app no mata agentes, workers ni background jobs. La app se reengancha al volver.
3. **La app es un cliente.** Puede correr local, contra un server en otra máquina, o dejar que el teléfono entre por la web.

## Requisitos en tu máquina

Verificado el 2026-12-08 en Ubuntu 24.04.5 (x86_64):

| Requisito | Estado |
|---|---|
| Gentle Shell (TUI) | ✅ 5.1.0, home aislado en `~/.gentle-shell/agent`, `setup --check` ok |
| Node.js ≥ 22.19 | ✅ v24.22.3 |
| WebKitGTK 4.1 (navegador interno) | ✅ `libwebkit2gtk-4.1.so.0` presente |
| Git | ✅ |
| Tailscale | ❌ no instalado (solo hace falta para acceso remoto) |

Para chequearlo de nuevo:

```bash
gentle-shell --version --json
gentle-shell setup --check
node -v
ldconfig -p | grep webkit2gtk-4.1
```

Opcional: `gentle-shell upgrade` para pasar de 5.1.0 a la última estable (5.2.1 al escribir esto). No es requisito para la app.

## Instalar la app en Linux

### 1. Descargar el release

Andá a <https://github.com/Gentleman-Programming/gentle-shell-gpui/releases/latest> y bajá el asset de Linux. Al 2026-12-08 el último es `0.1.35`.

```bash
cd ~/Descargas
base=https://github.com/Gentleman-Programming/gentle-shell-gpui/releases/download/v0.1.35
curl -LO "$base/gentle-shell-gpui-0.1.35-linux-x86_64.tar.gz"
curl -LO "$base/SHA256SUMS"
sha256sum -c SHA256SUMS --ignore-missing
```

La línea del tarball tiene que decir `OK` o `La suma coincide` (según el idioma del sistema). Si no, no sigas: volvé a bajar el archivo.

### 2. Extraer y ejecutar

```bash
tar -xzf gentle-shell-gpui-0.1.35-linux-x86_64.tar.gz
./gentle-shell-gpui-0.1.35/gentle-shell-gpui
```

El tarball trae el binario de la app y también `gentle-shell-server` al lado. Si la vas a dejar instalada, mové la carpeta a un lugar estable (por ejemplo `~/.local/opt/`) antes de crear el acceso del menú, así no depende de `~/Descargas`.

La primera vez abre una pantalla de setup que revisa Node, Gentle Shell, su setup, un proveedor logueado, Git y (opcional) Engram. Lo que se puede instalar sin contraseña lo instala; lo que necesita `sudo` lo abre en una tab de terminal con el comando escrito. No toca tu Node del sistema ni tu shell profile.

### 3. Dejarla en el launcher

Con la app abierta: `Ctrl+K` → **Install desktop entry**. Eso agrega la app y el icono al menú de aplicaciones. Para sacarlo: **Remove desktop entry**.

### 4. Actualizar

La app chequea releases cada 6 horas y muestra un pill de **Update** en la barra de título. También está en Configuration → App. La descarga se verifica contra `SHA256SUMS` y no instala nada sin tu click. En Linux reemplaza el binario en el lugar, conservando permisos.

Una build desde source (`cargo run --release`) no se auto-actualiza.

### Si algo falla

| Síntoma | Qué hacer |
|---|---|
| No abre o falla el navegador interno | `sudo apt install libwebkit2gtk-4.1-0` |
| No hay video en los fondos animados | `sudo apt install gstreamer1.0-plugins-good gstreamer1.0-libav` |
| Querés compilar desde source | Necesitás Rust 1.88+, Node y las libs de GPUI/WebKitGTK/GStreamer. Ver el install guide oficial |

## Acceso remoto y teléfono (opcional)

El video muestra esto en vivo. La idea: **una máquina es el host** y el teléfono habla solo con ella; el host llega a las demás. El teléfono es una web app (PWA) servida por el host dentro de tu tailnet.

Resumen del camino corto:

1. **Tailscale en todos lados.** Instalalo en el host, en cada máquina con agentes y en el teléfono, con la misma cuenta. En la consola de Tailscale activá MagicDNS y HTTPS certificates.
2. **El server en el host** (con Gentle Shell instalado y logueado ahí):

   ```bash
   curl -fsSL https://raw.githubusercontent.com/Gentleman-Programming/gentle-shell-gpui/main/packaging/server/install.sh | sh
   gentle-shell-server install --tailnet --web
   sudo loginctl enable-linger $USER   # Linux: que siga vivo sin sesión abierta
   ```

3. **Las demás máquinas alcanzables**: en la app, Configuration → Remote access → **Reachable from the tailnet**; o `gentle-shell-server install --tailnet` en una máquina sin la app.
4. **Hacer host**: Configuration → Remote access → Machines → **Add a machine** (`tailscale://<host>`) → **Make host** → activar **Phone access**.
5. **HTTPS**: corré en el host el comando que muestra la página:

   ```bash
   tailscale serve --bg http://127.0.0.1:47472/<secret>
   ```

   El `<secret>` es el prefijo que está en `~/.local/state/gentle-shell-server/web-prefix`. Si Tailscale dice *Access denied*: `sudo tailscale set --operator=$USER` y reintentá.
6. **En el teléfono**: abrí `https://<host>.<tailnet>.ts.net`, agregalo a la pantalla de inicio y activá Settings → Notifications → **Notify this phone**.

El server también se puede manejar sin la app:

```bash
gentle-shell-server list
gentle-shell-server list --json
gentle-shell-server status
```

Documentación oficial: <https://github.com/Gentleman-Programming/gentle-shell-gpui/blob/main/docs/remote.md>

## Qué mirar del video (si no querés las 2 horas)

| Minuto | Tema |
|---|---|
| 18:32 | Qué es: "una app de escritorio acelerada por GPU", terminal + manager de agentes + multiplexor |
| 24:51 | Arquitectura: server detrás y conexión de máquinas por Tailscale |
| 36:37 | El server corre las sesiones: cerrar la app no las mata |
| 41:57 | La web app/PWA en el teléfono |
| 47:56 | Instalación y quick start |
| 1:03:04 | El core en Go, la app en Rust/GPUI |
| 1:25:47 | Demo del teléfono manejando sesiones |

## Límites y letra chica

- El video muestra la versión de `main`; lo estable es el release `0.1.35` (8 dic 2026).
- La TUI **no muere**: sigue mantenida. La app es otra puerta de entrada, no un reemplazo del core.
- La app es un cliente: necesita Gentle Shell instalado y su `setup` hecho. Una Gentle Shell anterior a 4.8 no tiene el Desktop channel.
- En macOS la app no está notarizada y en Windows puede saltar SmartScreen. En Linux es un tarball y no hay ese problema.
- El acceso remoto no es magia: necesita Tailscale y, para el teléfono, un host siempre encendido (una mini PC, un VPS o una Mac que no duerme).
- En Windows el server corre solo con la sesión iniciada; por eso Windows no puede ser host. Como máquina reachable funciona.

## Checklist para esta máquina

Estado al 2026-12-08: instalada en `~/.local/opt/gentle-shell-gpui-0.1.35`, abierta y con el server corriendo. Setup inicial 4/4 (Node 24.22.3, Gentle Shell 5.1.0, companion Gentle AI 5.1.0, provider `opencode-go`). Falta el entry del menú.

- [x] TUI 5.1.0 instalada y `setup --check` ok
- [x] Node v24.22.3
- [x] WebKitGTK 4.1
- [x] Descargar `gentle-shell-gpui-0.1.35-linux-x86_64.tar.gz` y verificar SHA-256
- [x] Extraer en `~/.local/opt/gentle-shell-gpui-0.1.35` y abrir la app
- [x] Completar el setup inicial en la ventana
- [ ] `Ctrl+K` → **Install desktop entry**
- [ ] (Opcional) Tailscale + `gentle-shell-server` + teléfono

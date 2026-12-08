# Paso 4 — Keymaps

> **Lo que dice el tour**
>
> Customize → Keymaps lists every shortcut: press Enter on one and then the new key. Changes apply after `/reload`.
> Try: `/gentle:customize`

## Qué hay ahí

Un editor de atajos completo. Lista **todos** los shortcuts que existen, no solo los que la documentación menciona. Es la fuente de verdad: si querés saber qué tecla hace algo, se mira acá y no en un archivo.

## Cómo se reasigna

1. Abrí `Customize → Keymaps`.
2. Te parás en un comando y apretás `Enter`. Queda esperando una tecla.
3. Apretás la combinación nueva.
4. Corrés `/reload`. **Sin esto, el cambio no toma efecto.**

```text
/gentle:customize
```

## Usarlo como diagnóstico

El editor sirve también para averiguar si un atajo que no funciona es culpa de la app o del sistema:

1. Elegí cualquier comando que no uses y apretá `Enter`.
2. Apretá la combinación que no te responde.

| Resultado | Significa |
|---|---|
| La app muestra la tecla | El binding interno está pisado o mal. Reasigná y `/reload` |
| No pasa nada | La tecla no está llegando a la ventana. Es la capa de entrada, y ningún keymap lo arregla |

Si es el segundo caso, probá `Alt` con una letra bien distinta. Si tampoco entra, se confirma que es la capa de entrada (en Ubuntu con Wayland, IBus puede interceptar antes del compositor) y no esa tecla puntual.

## El formato de las teclas

Los modificadores son `cmd`, `ctrl`, `alt`, `shift`, `fn`, y se unen a la tecla con `-`:

```text
ctrl-alt-k        paleta de comandos (Linux)
cmd-k             paleta de comandos (macOS)
ctrl-alt-shift-e  combinación de cuatro teclas
```

`cmd` es el modificador de macOS; en Linux/Windows el equivalente práctico es `ctrl`, pero no es una traducción automática: los atajos tienen valor propio por plataforma. En la tabla de keys de la app vas a ver las dos variantes listadas juntas justamente por eso.

## Nota

`alt+k` (lo que dice el paso 3 del tour) no es el binding de Linux. El atajo real de la paleta en Linux es `ctrl+alt+k`. Está explicado en `paso-03-paleta-de-comandos.md`.

---

Anterior: `paso-03-paleta-de-comandos.md` · Siguiente: `paso-05-modelos-y-perfiles.md`

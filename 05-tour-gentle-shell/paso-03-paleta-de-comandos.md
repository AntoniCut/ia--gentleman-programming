# Paso 3 — Command palette

> **Lo que dice el tour**
>
> Every Gentle command, grouped and searchable. Tab on a row gives that command a key of its own.
> Try: `/gentle:commands` · `alt+k`

## No está en ningún panel

La paleta **no es un panel fijo**. Es un overlay que aparece encima de la pantalla cuando la invocás y desaparece al elegir algo o al apretar `Esc`. Por eso no hay ningún botón ni ítem de sidebar que diga "palette".

## Dos formas de abrirla

| Vía | Cuándo |
|---|---|
| `/gentle:commands` | Desde el prompt. No depende del teclado ni del sistema de ventanas: es la que no falla |
| Atajo | Desde cualquier lugar de la app, sin importar dónde tengas el cursor |

### El atajo real en Linux

En macOS el atajo es `cmd-k`. En Linux/Windows es **`ctrl+alt+k`**, no `alt+k`.

El texto del tour (`alt+k`) es una abreviación que no refleja el binding de todas las plataformas. Verificado en la tabla de keymaps del binario:

```text
cmd-k       Command palette
cmd-o       Open folder
ctrl-cmd-k
ctrl-alt-k
```

Y hay una razón para que en Linux no sea `ctrl+k` a secas: esa combinación ya está ocupada por otra acción. Por eso la paleta cae en `ctrl+alt+k`.

## `Tab` le da tecla propia a un comando

Encontrás un comando en la lista, apretás `Tab` sobre esa fila y le asignás un atajo. No es que la paleta guarde favoritos: le creás un keymap real a ese comando. El detalle está en `paso-04-keymaps.md`.

## Para qué sirve, más allá del atajo

- **Descubrimiento.** Los comandos con `/` tienen un problema: hay que saber que existen. La paleta no. Escribís lo que querés hacer en lenguaje normal y filtra.
- **Exploración.** Están agrupados, así que también sirve para ver qué hay.

## Nota práctica

En Ubuntu con GNOME, `alt+k` suele no llegar a la ventana: lo intercepta la capa de entrada (Wayland/IBus) antes del compositor. Si un atajo con `Alt` no responde, no es la app: probá otra combinación para confirmarlo.

---

Anterior: `paso-02-el-prompt.md` · Siguiente: `paso-04-keymaps.md`

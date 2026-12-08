# Paso 2 — The prompt

> **Lo que dice el tour**
>
> Ask for what you want in plain language. Slash commands start with /, and Esc stops the agent's current turn.

## Lenguaje natural

No hay sintaxis que aprender para pedir trabajo. "Arreglá el bug del login", "explicame cómo funciona el router", "escribí tests para el parser".

Pero el harness reacciona distinto según **cómo** lo pedís, y conviene saberlo de entrada:

| Lo que pedís | Cómo responde |
|---|---|
| **Un cambio** ("arreglá", "agregá", "refactorizá") | Entra en ODD: explora, clasifica tamaño y, si es grande, crea tareas antes de escribir |
| **Investigación o explicación** ("¿cómo funciona X?", "¿qué opciones hay?") | Modo read-only. Lee y reporta, no toca nada |
| **Algo ambiguo** | Pregunta una vez y espera. No adivina ni empieza a escribir a ciegas |

## Comandos con `/`

Atajos para lo que no es trabajo de código:

```text
/gentle:guide       tour de la app
/gentle:commands    la paleta de comandos
/gentle:profiles    modelos y perfiles
/gentle:agents      subagentes
/gentle:customize   configuración, incluidos los keymaps
/gentle:changes     cambios pendientes en las worktrees de la sesión
/btw                conversación paralela sin cortar el trabajo en curso
```

## `Esc` corta el turno

Y esto no es un consejo: es un **límite**.

Si cortás al agente en el medio de algo, ese trabajo queda detenido. No lo retoma por su cuenta, no lo reintenta "por las dudas". Espera que vos digas qué hacer.

Lo mismo vale para cualquier instrucción de alcance: "solo diagnóstico", "no reintentes", "una sola corrida". Se respeta al pie de la letra, no se negocia y no se amplía sola.

## El idioma

La respuesta va en el idioma de tu **último mensaje**. Español entra, español sale; inglés entra, inglés sale. No se arrastra de mensajes anteriores ni de resúmenes de contexto.

Eso aplica a la conversación. Los artefactos técnicos del repo —código, identificadores, mensajes de commit— van en el idioma que el proyecto ya usa.

---

Anterior: `paso-01-welcome.md` · Siguiente: `paso-03-paleta-de-comandos.md`

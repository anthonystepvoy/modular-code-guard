<div align="center">

<img src="assets/modular-code-guard-banner.svg" alt="modular-code-guard" width="100%" />

# modular-code-guard

### Guardrails livianos de arquitectura para agentes de código con IA

[![GitHub stars](https://img.shields.io/github/stars/anthonystepvoy/modular-code-guard?style=social)](https://github.com/anthonystepvoy/modular-code-guard/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/anthonystepvoy/modular-code-guard?style=social)](https://github.com/anthonystepvoy/modular-code-guard/fork)
[![MIT License](https://img.shields.io/github/license/anthonystepvoy/modular-code-guard)](LICENSE)
[![Issues](https://img.shields.io/github/issues/anthonystepvoy/modular-code-guard)](https://github.com/anthonystepvoy/modular-code-guard/issues)

**Evita archivos enormes. Mantiene proyectos modulares. No se mete en el camino.**

Skills solo de instrucciones para **Claude Code** y **Codex** que ayudan a los agentes a planear la estructura de archivos antes de escribir o refactorizar código.

[English](README.md) · [Español](README.es.md)

[Instalación](#instalación) · [Uso](#uso) · [Ejemplos](#prompts-de-ejemplo) · [Filosofía](#filosofía)

</div>

---

Los agentes de código con IA son muy buenos para entregar código rápido, pero suelen crear archivos enormes y difíciles de mantener. modular-code-guard es una skill liviana para Claude Code y Codex que empuja a los agentes a planear la estructura de archivos, separar responsabilidades y mantener los proyectos mantenibles.

Si esto ayuda tu workflow con agentes de IA, marca el repo con una estrella para que otros desarrolladores lo encuentren.

```txt
github.com/anthonystepvoy/modular-code-guard
```

## Qué es modular-code-guard?

modular-code-guard es un guardrail de arquitectura, solo de instrucciones, para agentes de código con IA. Ayuda a los agentes a decidir dónde debe vivir cada parte del código antes de escribirlo o refactorizarlo.

Promueve una separación práctica entre componentes, hooks, servicios, módulos, tipos, schemas, utils, herramientas MCP y carpetas de features sin imponer un workflow pesado ni una arquitectura fija.

Está pensado para equipos y desarrolladores individuales que quieren que los agentes mantengan velocidad sin convertir cada feature en un archivo gigante de página, ruta, pantalla o servicio.

## Por qué existe

Los agentes de IA muchas veces terminan una tarea poniendo todo en un solo archivo: UI, estado, llamadas API, validación, helpers, lógica de negocio, tooling MCP y renderizado. Eso puede funcionar para una demo, pero rápidamente crea archivos difíciles de revisar, testear y modificar con seguridad.

Esta skill agrega un checkpoint chico antes de escribir código: planear la estructura de archivos, seguir las convenciones existentes del proyecto y evitar que rutas, páginas, pantallas o servicios se vuelvan archivos que contienen todo.

## Qué previene

- Archivos de 1000 a 3000 líneas creados durante trabajo de features.
- Páginas o rutas que contienen toda la lógica de una feature.
- Llamadas API dentro de componentes cargados de JSX.
- Schemas de validación escondidos dentro de archivos de UI.
- Lógica de negocio enterrada dentro de event handlers.
- Tipos e interfaces duplicadas.
- Lógica de servidores, clientes y tools MCP mezclada directamente con componentes de UI.
- Refactors que reescriben archivos grandes desde cero y cambian comportamiento por accidente.

## Qué no hace

- No es Superpowers.
- No es una metodología completa de desarrollo.
- No es un framework empresarial.
- No es una estructura de carpetas obligatoria.
- No es un motor automático de refactoring.
- No garantiza arquitectura perfecta.

Es un guardrail práctico que ayuda a los agentes a evitar problemas obvios de mantenibilidad.

## Agentes soportados

- Codex Agent Skills
- Claude Code Skills

Ambos archivos de skill tienen la misma guía principal, con texto específico para cada agente donde aporta claridad.

## Instalación

Clona o copia los archivos desde este repositorio:

```bash
git clone https://github.com/anthonystepvoy/modular-code-guard.git
```

Para Codex:

```txt
Copia .agents/skills/modular-code-guard/SKILL.md en tu repo en:
.agents/skills/modular-code-guard/SKILL.md
```

Para Claude Code:

```txt
Copia .claude/skills/modular-code-guard/SKILL.md en tu repo en:
.claude/skills/modular-code-guard/SKILL.md
```

También puedes copiar estos templates a tus proyectos si quieres que las reglas apliquen como guía persistente del proyecto:

```txt
templates/AGENTS.md
templates/CLAUDE.md
```

## Inicio rápido

1. Copia el archivo de skill para tu agente dentro de tu proyecto.
2. Pide al agente que use `modular-code-guard` antes de features o refactors no triviales.
3. Deja que el agente proponga un plan corto de estructura.
4. Revisa los archivos propuestos antes de que escriba código.
5. Ejecuta el comando de validación del proyecto después del cambio.

## Uso

Pide a tu agente que use la skill cuando cree, modifique o refactorice código no trivial. El agente debería inspeccionar la estructura existente del proyecto, producir un plan corto cuando haga falta y luego hacer cambios enfocados.

Para typos, cambios de texto o bugs mínimos, la skill debería quedarse fuera del camino.

## Prompts de ejemplo

```txt
Use modular-code-guard while building this feature.
```

```txt
Before coding, apply modular-code-guard and propose the file structure.
```

```txt
Refactor this 2000-line file using modular-code-guard. Preserve behavior.
```

```txt
Audit this repo for files that violate modular-code-guard principles.
```

## Organización recomendada de archivos

modular-code-guard primero se adapta a la estructura existente del proyecto. Cuando no hay una estructura clara, estos conceptos ayudan a decidir dónde va cada cosa.

Component:
Una pieza de UI. Normalmente responde: qué aparece en pantalla?

Module:
Una carpeta de feature o dominio que agrupa código relacionado. Normalmente responde: a qué parte del sistema pertenece esto?

Hook:
Lógica reusable de estado o comportamiento de React.

Service:
Lógica de comunicación externa o integración, como llamadas API, acceso a base de datos, SDKs, clientes de auth o requests al backend.

Utility:
Funciones helper puras y reusables, sin UI y sin efectos secundarios.

Schema:
Contratos de validación, normalmente con Zod, Yup, Valibot o similares.

Type:
Interfaces, types, DTOs, enums y contratos compartidos de TypeScript.

MCP tool:
Una tool expuesta a, o usada por, un servidor o cliente Model Context Protocol. El código MCP no debería mezclarse directamente con componentes de UI.

Para proyectos frontend:

```txt
src/
  app/ or pages/
  components/
  features/
    feature-name/
      components/
      hooks/
      services/
      schemas/
      types/
      utils/
      constants/
      index.ts
  lib/
  types/
```

Para proyectos más chicos:

```txt
src/
  components/
  hooks/
  services/
  utils/
  types/
  schemas/
```

## Refactorizar archivos grandes

Para archivos de más de 800 líneas, no agregues más código sin cuidado. Propone un plan corto de refactor, preserva comportamiento y extrae una responsabilidad a la vez.

Orden práctico:

1. Types, constants y utilities puras.
2. Services y llamadas externas.
3. Hooks y comportamiento reusable.
4. Componentes presentacionales.
5. Una ruta, página, pantalla o container delgado que compone las piezas.

Ejecuta typecheck, lint, tests o build cuando esten disponibles.

## Organizacion MCP

El código de servidor MCP, cliente MCP, schemas y ejecución de tools debería estar aislado de la UI. Preferí un área MCP dedicada:

```txt
src/
  mcp/
    servers/
    clients/
    tools/
    schemas/
    types/
    utils/
```

También está bien usar MCP por feature:

```txt
src/
  features/
    assistant/
      mcp/
        tools/
        clients/
        schemas/
        types/
```

Evita poner setup de cliente MCP, definiciones de tools, validación de schemas, ejecución de tools y renderizado de UI en un solo componente.

## Filosofía

Esta skill es intencionalmente chica. Le pide a los agentes que piensen la estructura antes de escribir código, pero no intenta reemplazar convenciones locales, criterio humano, tests o code review.

El objetivo es tener mejores defaults: menos archivos gigantes, responsabilidades más claras, refactors más seguros y menos limpieza después de código generado por agentes.

## Roadmap

- Más ejemplos reales para stacks comunes.
- Checklist opcional para auditar archivos grandes.
- Más ejemplos de organización MCP.
- Notas especificas para Next.js, Remix, Expo, Node y monorepos.
- Scripts opcionales y livianos solo si siguen siendo no invasivos.

## Contribuir

Las contribuciones deberían mantener modular-code-guard liviano y práctico. Preferí docs y ejemplos claros antes de agregar complejidad. Mira [CONTRIBUTING.md](CONTRIBUTING.md).

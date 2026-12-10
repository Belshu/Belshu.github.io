---
title: "Soccer Team Manager | Gestor de un club de fútbol"
date: 2026-12-03 00:00:00 +0100
description: "Mi primer proyecto de desarrollo de una aplicación de escritorio en Java, orientada a la gestión deportiva, administrativa y económica de un club de fútbol."
categories: [Proyectos, Académicos]
tags: [java, swing, poo, uml, netbeans]
toc: true
comments: false
mermaid: true
media_subpath: /assets/img/projects/academic/soccer-team-manager/
image:
  path: menu_principal_01.png
  alt: Interfaz principal de Soccer Team Manager
---

> **Código fuente del proyecto**
>
> [Consultar repositorio en GitHub](https://github.com/Belshu/Soccer-team-manager)

**Soccer Team Manager** es una aplicación de escritorio desarrollada en Java que permite centralizar diferentes tareas relacionadas con la gestión de un club de fútbol, desde la administración de sus empleados hasta el registro de partidos y la gestión económica.

Fue realizada entre abril y junio de 2025 como trabajo final de la asignatura de Programación Orientada a Objetos del Grado en Ingeniería Informática.

Este proyecto constituye uno de mis primeros acercamientos al desarrollo de una aplicación completa con interfaz gráfica.

| Característica | Información |
|---|---|
| Tipo de proyecto | Académico |
| Año de desarrollo | 2025 |
| Lenguaje | Java 17 |
| Interfaz gráfica | Swing y AWT |
| Entorno de desarrollo | Apache NetBeans |
| Bibliotecas adicionales | iText |
| Estado | Desarrollo finalizado |

> **Contexto académico y autoría**
>
> El proyecto formó parte de un trabajo universitario grupal. Mi responsabilidad fue el desarrollo e implementación del programa en su totalidad, mientras que mis compañeros se encargaron de la memoria explicativa y del diagrama UML.

## Objetivo del proyecto

El propósito de esta práctica era trasladar los conocimientos adquiridos durante la asignatura de Programación Orientada a Objetos al desarrollo de una aplicación funcional.

Para ello, debíamos analizar un problema, identificar las entidades que intervenían en él, establecer sus relaciones e implementar una interfaz gráfica que permitiera gestionar la información.

El resultado fue una aplicación compuesta por tres módulos principales: empleados, partidos y gestión financiera.

## Demostración de la aplicación

### Menú inicial

![Menú inicial](menu_inicial.png){: .shadow w="595" h="497" }
_Ventana de acceso a los diferentes módulos de gestión._

La aplicación comienza con un menú desde el que el usuario puede acceder directamente a cualquiera de los tres módulos principales.

También se incorporó la posibilidad de inicializar el programa con datos ficticios, facilitando las pruebas y permitiendo explorar sus funcionalidades sin necesidad de introducir manualmente todos los registros.

![Inicialización de datos](listas_iniciales.png){: .shadow w="597" h="494" }
_Selección de la inicialización de datos de prueba._

### Gestión de empleados

El módulo de empleados permite registrar, consultar, modificar y dar de baja a los diferentes trabajadores del club, clasificándolos en jugadores, técnicos y directivos.

Una de las características de su implementación es la utilización de formularios dinámicos, cuyos campos se adaptan al tipo de empleado seleccionado.

![Formulario de creación](formulario_add_empleados.png){: .shadow w="619" h="588" }
_Formulario de registro de un nuevo jugador._

![Formulario de modificación](formulario_modify_empleados.png){: .shadow w="615" h="567" }
_Modificación de los datos de un miembro del personal técnico._

También se implementó un sistema de eliminación lógica, que permite conservar la información de los empleados que han causado baja sin mostrarlos entre los trabajadores activos.

### Gestión de partidos

![Gestión de partidos](menu_principal_02.png){: .shadow w="1194" h="597" }
_Interfaz de gestión de los encuentros deportivos._

Este módulo permite registrar los partidos disputados por el club, incluyendo el equipo rival, el resultado, la condición de local o visitante y los jugadores participantes.

Su implementación requiere una comunicación directa con el módulo de empleados, del que obtiene la información de los jugadores.

### Gestión financiera

![Gestión de facturas](menu_principal_03.png){: .shadow w="1199" h="600" }
_Interfaz de administración de facturas._

El apartado financiero reúne las funcionalidades relacionadas con la creación de facturas y la administración de las nóminas de los empleados.

Cada nómina está compuesta por diferentes conceptos salariales, como el salario base, las primas por victoria o las pagas extraordinarias.

![Gestión de nóminas](menu_principal_03-2.png){: .shadow w="1196" h="602" }
_Interfaz de gestión de nóminas y acceso a sus conceptos salariales._

La aplicación permite crear nóminas, modificar sus conceptos económicos y generar facturas asociadas.

### Exportación de documentos

![Documento PDF generado](result_pdf.png){: .shadow w="1672" h="709" }
_Ejemplo de un documento PDF generado a partir de los datos de prueba._

Además de la gestión interna de la información, la aplicación permite exportar los registros de empleados, partidos y nóminas mediante archivos TXT y PDF.

Para la generación de documentos PDF se incorporó la biblioteca externa iText, ampliando las posibilidades ofrecidas por las herramientas estándar de Java.

## Más allá de los requisitos básicos

El enunciado de la práctica proponía tres ampliaciones opcionales, que decidí incorporar durante el desarrollo:

- **Generación masiva de nóminas:** selección de varios empleados para asignarles nóminas mediante una misma operación.
- **Gestión de conceptos salariales:** creación, modificación y eliminación de los elementos económicos de una nómina.
- **Exportación a PDF:** generación de documentos mediante una biblioteca externa.

Estas ampliaciones permitieron enriquecer las funcionalidades de la aplicación y explorar herramientas y problemas que iban más allá de los requisitos mínimos de la práctica.

## Fundamentos técnicos

La aplicación fue construida siguiendo los principios de la programación orientada a objetos, organizando el código en diferentes paquetes según sus responsabilidades.

| Paquete | Responsabilidad |
|---|---|
| `Empleados` | Entidades relacionadas con los trabajadores. |
| `Partidos` | Representación de los encuentros deportivos. |
| `Contables` | Facturas, clientes, nóminas y conceptos. |
| `Menus` | Interfaces principales. |
| `Menus.Submenus` | Formularios y ventanas auxiliares. |

Uno de los ejemplos más representativos de la aplicación de estos conocimientos es la jerarquía de empleados y las relaciones establecidas entre las diferentes entidades.

```mermaid
classDiagram
    direction TB

    Empleado <|-- Jugador
    Empleado <|-- Tecnico
    Empleado <|-- Directivo

    Empleado --> "0..*" Nomina
    Nomina --> "0..*" Concepto
    Partido --> "0..*" Jugador
    Factura --> Cliente
```

_Diagrama simplificado de las principales relaciones entre entidades._

La herencia permite reutilizar las características comunes de los empleados, mientras que las colecciones de objetos permiten establecer relaciones entre trabajadores, partidos y nóminas.

Por otra parte, el desarrollo de la interfaz gráfica mediante Swing introdujo la programación orientada a eventos, utilizando las acciones del usuario para desencadenar las distintas operaciones del programa.

La comunicación entre módulos y la sincronización de los datos con sus representaciones gráficas constituyeron algunos de los principales retos de la implementación.

## Mi contribución y aprendizajes

Durante este proyecto asumí la responsabilidad de implementar la aplicación, desde sus estructuras de datos y clases hasta las interfaces gráficas y la integración de sus funcionalidades.

Al tratarse de uno de mis primeros trabajos de este alcance, supuso un cambio importante respecto a los ejercicios de programación realizados hasta entonces.

Entre los principales conocimientos adquiridos destacan:

- Aplicación práctica de la herencia, encapsulación y polimorfismo.
- Desarrollo de interfaces gráficas mediante Java Swing.
- Programación orientada a eventos.
- Organización del código en paquetes y clases.
- Comunicación y sincronización entre módulos.
- Validación de datos y control de errores.
- Integración de bibliotecas externas.
- Generación de archivos y documentos.
- Documentación del código mediante Javadoc.

También fue una primera experiencia en la organización de un proyecto colaborativo.

En aquel momento, el equipo optó por repartir el trabajo según los distintos entregables: programa, documentación y diagrama UML. Aunque esta organización permitió completar la práctica, actualmente considero que repartir la implementación por funcionalidades y realizar revisiones conjuntas habría sido una alternativa más enriquecedora.

## Reflexión y posibles mejoras

Desde una perspectiva actual, existen diferentes aspectos técnicos que abordaría de otra manera.

Entre ellos, incorporaría un sistema de persistencia mediante una base de datos, separaría la lógica de negocio de la interfaz gráfica, mejoraría determinadas validaciones e introduciría pruebas automatizadas.

Sin embargo, considero que el resultado alcanzado fue satisfactorio teniendo en cuenta que se trataba de uno de mis primeros proyectos de desarrollo de software con una interfaz gráfica completa.

Soccer Team Manager representa el momento en el que comencé a comprender la diferencia entre resolver un ejercicio de programación y construir una aplicación formada por múltiples componentes que deben funcionar de manera coordinada.

Más allá de su resultado, este proyecto constituye un punto de partida desde el que observar mi evolución como desarrolladora.

---

## Código fuente

El código fuente y el historial de desarrollo se encuentran disponibles en GitHub.

[Consultar repositorio de Soccer Team Manager](https://github.com/Belshu/Soccer-team-manager)
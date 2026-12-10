---
title: "Academic Web Portal | Desarrollo web con Java y MVC"
date: 2026-12-03 00:00:00 +0100
description: "Aplicación web de gestión universitaria desarrollada mediante Jakarta Servlets, JSP y Apache Tomcat, aplicando patrones de diseño, autenticación y control de acceso."
categories: [Proyectos, Académicos]
tags: [java, tomcat, mvc, servlets, jsp, http, backend, patrones-de-diseño]
toc: true
comments: false
mermaid: true
media_subpath: /assets/img/projects/academic/academic-web-portal/
image:
  path: menu_principal.png
  alt: Interfaz principal de Academic Web Portal
---

> **Código fuente del proyecto**
>
> [Consultar repositorio en GitHub](https://github.com/Belshu/Practica-DAD2/)

**Academic Web Portal** es una aplicación web desarrollada en Java para la gestión de información universitaria, utilizando Apache Tomcat como servidor y aplicando el patrón de arquitectura Modelo-Vista-Controlador (MVC).

El proyecto fue realizado durante el curso académico 2025/2026 como parte de la asignatura de Desarrollo de Aplicaciones Distribuidas II del Grado en Ingeniería Informática.

Este proyecto supuso mi introducción al desarrollo web desde la perspectiva del servidor, explorando la gestión de peticiones HTTP, las sesiones de usuario y la generación dinámica de contenido.

| Característica | Información |
|---|---|
| Tipo de proyecto | Académico |
| Curso académico | 2025/2026 |
| Lenguaje | Java 21 |
| Servidor | Apache Tomcat 11 |
| Backend | Jakarta Servlets |
| Frontend | JSP y HTML |
| Arquitectura | Modelo-Vista-Controlador |
| Comunicación | HTTP |
| Entorno de desarrollo | Eclipse |

> **Contexto académico y autoría**
>
> Este proyecto fue desarrollado de manera colaborativa junto a un compañero, participando ambos activamente en la implementación.
>
> Mi contribución se centró principalmente en los mecanismos de autenticación y registro, el controlador principal de la arquitectura MVC y sus correspondientes interfaces de acceso. Las operaciones específicas del controlador fueron implementadas principalmente por mi compañero, mientras que el desarrollo del resto de las vistas se realizó de manera compartida.

## Objetivo del proyecto

El propósito de la práctica consistía en desarrollar una aplicación web dinámica capaz de gestionar información universitaria desde un navegador, aplicando una arquitectura que permitiera separar los datos, su presentación y la lógica de control.

La versión presentada en este artículo contempla las siguientes funcionalidades:

- Autenticación y registro de usuarios.
- Gestión de sesiones HTTP.
- Control de acceso mediante roles.
- Creación, consulta, modificación y eliminación de titulaciones.
- Administración de cuentas de usuario.
- Generación dinámica de contenido mediante JSP.

Más allá de estas funcionalidades, el principal objetivo académico era comprender el funcionamiento interno de una aplicación web y la comunicación entre el navegador y el servidor.

## Demostración de la aplicación

### Autenticación

![Inicio de sesión](menu_login.png){: .shadow w="939" h="640" }
_Interfaz de inicio de sesión de la aplicación._

El acceso al sistema comienza mediante un formulario de autenticación.

Las credenciales introducidas por el usuario se envían a un servlet encargado de comprobar su validez y establecer la sesión correspondiente.

Esta funcionalidad permite identificar al usuario durante las sucesivas peticiones realizadas al servidor y determinar los recursos a los que puede acceder.

### Registro de usuarios

![Registro de usuarios](menu_registro.png){: .shadow w="510" h="273" }
_Formulario de creación de una cuenta de usuario._

El sistema incorpora un formulario de registro conectado a un servlet especializado en la creación de usuarios.

Durante esta operación se comprueba la existencia de la cuenta y se construye el objeto correspondiente antes de incorporarlo a la colección de usuarios de la aplicación.

Tanto el registro como la autenticación formaron parte de mis principales responsabilidades durante el desarrollo.

### Gestión de titulaciones

![Gestión de titulaciones](menu_principal.png){: .shadow w="847" h="684" }
_Interfaz principal de consulta y administración de titulaciones._

Una vez iniciada la sesión, el usuario puede acceder al módulo de gestión de titulaciones.

La página combina un formulario de creación con un listado dinámico de los registros almacenados en el servidor.

Las operaciones disponibles siguen el modelo CRUD:

| Operación | Funcionalidad |
|---|---|
| Create | Registrar una nueva titulación. |
| Read | Consultar las titulaciones existentes. |
| Update | Modificar los datos de una titulación. |
| Delete | Eliminar una titulación. |

![Modificación de titulaciones](menu_modificacion.png){: .shadow w="845" h="312" }
_Formulario de modificación de una titulación existente._

Las operaciones se procesan mediante el controlador principal de la aplicación, que delega su ejecución en las clases especializadas correspondientes.

### Administración de usuarios

![Panel de administración](menu_admin.png){: .shadow w="850" h="678" }
_Área de administración de cuentas de usuario._

La aplicación distingue entre dos perfiles de usuario: administradores y alumnos.

El área de administración dispone de funcionalidades específicas para consultar, crear, modificar y eliminar cuentas.

![Modificación de usuarios](menu_modificacion_usuario.png){: .shadow w="508" h="322" }
_Formulario de modificación de una cuenta de usuario._

Para restringir el acceso a las páginas administrativas se utilizan filtros de servlets, que comprueban la autenticación y el rol asociado a la sesión.

## Arquitectura Modelo-Vista-Controlador

Uno de los elementos fundamentales del proyecto es la aplicación del patrón MVC.

Esta arquitectura permite distribuir las responsabilidades del sistema entre tres componentes principales:

| Componente | Responsabilidad |
|---|---|
| Modelo | Representación y gestión de los datos. |
| Vista | Presentación de la información mediante JSP. |
| Controlador | Recepción de peticiones y coordinación de operaciones. |

```mermaid
flowchart TD
    U["Navegador web"]
    T["Apache Tomcat"]

    U -->|"Petición HTTP"| T

    subgraph Controlador
        C["Control.java"]
        A["Clases Action"]
        C --> A
    end

    subgraph Modelo
        M["Entidades del dominio"]
        H["Colecciones de datos"]
        M --- H
    end

    subgraph Vista
        V["Páginas JSP"]
        E["Etiquetas personalizadas"]
        V --- E
    end

    T --> C
    A -->|"Operaciones CRUD"| H
    A -->|"RequestDispatcher"| V
    E -->|"Consulta de datos"| H
    V -->|"Respuesta HTML"| U
```

_Representación simplificada del flujo MVC de las operaciones CRUD._

Esta organización permite que las páginas web se centren principalmente en la presentación de información, mientras que las operaciones se procesan mediante componentes Java especializados.

## El controlador principal

Una de mis principales aportaciones al proyecto fue la implementación del servlet `Control.java`, responsable de recibir las peticiones relacionadas con las operaciones CRUD y determinar qué acción debe ejecutarse.

En lugar de concentrar toda la lógica dentro de un único controlador, se utilizaron clases especializadas que heredan de una clase abstracta común.

```mermaid
classDiagram
    direction TB

    Control --> Action : selecciona y ejecuta
    Action <|-- DatasAdd
    Action <|-- DatasModify
    Action <|-- DatasRemove

    class Control {
        init()
        doGet()
        doPost()
    }

    class Action {
        <<abstract>>
        execute()
    }
```

_Organización simplificada del controlador y las acciones._

El controlador mantiene una colección de acciones identificadas mediante claves. Cuando recibe una petición HTTP, obtiene el identificador de la operación solicitada y delega su ejecución en la clase correspondiente.

Este planteamiento combina dos patrones de diseño:

- **Front Controller:** centralización de las peticiones CRUD en un controlador común.
- **Command:** encapsulación de las operaciones en objetos especializados.

La implementación de esta estructura permitió establecer una base común sobre la que desarrollar las diferentes funcionalidades del sistema de manera colaborativa.

Mientras que mi responsabilidad se centró en el controlador y el mecanismo de selección de acciones, mi compañero se encargó principalmente de implementar las operaciones específicas.

## Comunicación HTTP

Esta aplicación utiliza HTTP como protocolo de comunicación entre el navegador y el servidor. Por ejemplo, cuando el usuario registra una nueva titulación, el formulario envía una petición al controlador, que selecciona la acción correspondiente y actualiza la información almacenada.

```mermaid
sequenceDiagram
    participant N as Navegador
    participant T as Tomcat
    participant C as Control
    participant A as DatasAdd
    participant M as Modelo
    participant V as JSP

    N->>T: POST - Crear titulación
    T->>C: Procesar petición
    C->>A: Ejecutar acción
    A->>M: Comprobar y registrar datos
    A->>V: Forward
    V->>M: Consultar información
    V-->>N: Página HTML actualizada
```

_Flujo de una petición HTTP para crear una titulación._

Apache Tomcat se encarga de gestionar las peticiones y ejecutar los servlets y las páginas JSP.

Aunque la aplicación no constituye una API REST propiamente dicha, su desarrollo me permitió comprender muchos de los fundamentos utilizados posteriormente en la construcción de servicios web y API.

## Autenticación, sesiones y autorización

Otro de los aspectos centrales del proyecto fue comprender cómo identificar a un usuario a través de diferentes peticiones HTTP.

Para ello se utilizaron sesiones de usuario mediante `HttpSession`.

Una vez validadas las credenciales, la aplicación almacena la información del usuario autenticado en su sesión, permitiendo recuperarla durante posteriores peticiones.

El sistema también incorpora filtros de servlets para controlar el acceso a las páginas protegidas.

```mermaid
flowchart TD
    A["Petición a una página protegida"] --> B{"¿Sesión autenticada?"}

    B -->|No| C["Inicio de sesión"]
    B -->|Sí| D{"¿Área administrativa?"}

    D -->|No| E["Área de gestión"]
    D -->|Sí| F{"¿Es administrador?"}

    F -->|Sí| G["Panel de administración"]
    F -->|No| H["Acceso restringido"]
```

_Esquema del control de acceso a las páginas protegidas._

Esta parte del desarrollo permitió diferenciar dos conceptos fundamentales del desarrollo backend:

- **Autenticación:** comprobar la identidad de un usuario.
- **Autorización:** determinar los recursos y operaciones a los que puede acceder.

## Organización y gestión de los datos

El código se encuentra distribuido en diferentes paquetes según la responsabilidad de sus componentes.

| Paquete | Responsabilidad |
|---|---|
| `actions` | Ejecución de operaciones. |
| `config` | Constantes y parámetros. |
| `domain` | Entidades del sistema. |
| `filters` | Control de acceso. |
| `listeners` | Inicialización de la aplicación. |
| `servlets` | Procesamiento de peticiones HTTP. |
| `tags` | Etiquetas JSP personalizadas. |

Los datos se almacenan mediante colecciones `Hashtable` compartidas a través del contexto de la aplicación.

Durante el desarrollo también se trabajó con tres ámbitos diferentes de almacenamiento de información:

| Ámbito | Utilidad |
|---|---|
| `ServletContext` | Información compartida por toda la aplicación. |
| `HttpSession` | Información asociada a cada sesión de usuario. |
| `HttpServletRequest` | Información correspondiente a una petición concreta. |

La aplicación incorpora etiquetas JSP personalizadas para generar determinados listados HTML, permitiendo reutilizar la lógica de presentación de las entidades.

## Mi contribución al proyecto

Mi participación estuvo especialmente orientada al desarrollo de los componentes encargados de recibir, interpretar y coordinar las peticiones del usuario.

Entre mis principales responsabilidades se encuentran:

- Implementación del servlet de autenticación.
- Implementación del servlet de registro.
- Gestión de la información del usuario durante la autenticación.
- Desarrollo del controlador principal de la arquitectura MVC.
- Implementación del mecanismo de selección y ejecución de acciones.
- Preparación de las páginas JSP de inicio de sesión y registro.
- Colaboración en la implementación e integración de las demás vistas.

Las operaciones específicas de creación, modificación y eliminación fueron desarrolladas principalmente por mi compañero, mientras que la implementación de las distintas interfaces se distribuyó entre ambos según las necesidades del proyecto.

## Aprendizajes adquiridos

Este proyecto fue uno de los que más disfruté durante mi formación, especialmente por la oportunidad de comprender el funcionamiento interno de las aplicaciones web y trabajar sobre una arquitectura compartida.

Entre los principales conocimientos adquiridos destacan:

- Desarrollo backend mediante Java y Jakarta Servlets.
- Funcionamiento del protocolo HTTP.
- Implementación y comprensión de la arquitectura MVC.
- Aplicación de los patrones Front Controller y Command.
- Autenticación y gestión de sesiones.
- Control de acceso mediante filtros.
- Generación dinámica de contenido mediante JSP.
- Despliegue de aplicaciones sobre Apache Tomcat.
- Separación de responsabilidades e integración de componentes.
- Desarrollo colaborativo de software.

Respecto a mis proyectos anteriores, esta experiencia también supuso una evolución en la forma de trabajar en equipo.

En lugar de dividir exclusivamente los entregables entre programación y documentación, ambos participamos en la implementación de la aplicación, desarrollando componentes que debían integrarse entre sí.

Esto permitió trabajar no solamente en la resolución de problemas técnicos, sino también en la coordinación entre desarrolladores.

## Reflexión y posibles mejoras

Desde una perspectiva actual, existen diferentes aspectos que podrían ampliar y mejorar el proyecto:

- Incorporar una base de datos para garantizar la persistencia de la información.
- Mejorar la seguridad de las credenciales mediante funciones de hash específicas para contraseñas.
- Extender la autorización a todas las operaciones del servidor.
- Separar completamente la lógica de negocio de las vistas.
- Desarrollar una API REST independiente.
- Modernizar la interfaz de usuario.
- Incorporar pruebas automatizadas.

El interés principal de este proyecto no reside en su apariencia visual, sino en los mecanismos que permiten que una aplicación web funcione correctamente desde el servidor.

Academic Web Portal representa una etapa especialmente significativa de mi formación, en la que comencé a comprender la importancia de los patrones de diseño, la arquitectura del software y la colaboración durante el desarrollo de aplicaciones.

Tras haber trabajado con aplicaciones de escritorio y sistemas cliente-servidor, este proyecto me permitió dar el siguiente paso hacia el desarrollo backend y comprender los fundamentos sobre los que se construyen las aplicaciones web actuales.
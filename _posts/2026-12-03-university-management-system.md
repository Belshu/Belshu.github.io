---
title: "University Management System | Arquitectura cliente-servidor"
date: 2026-12-03 00:00:00 +0100
description: "Sistema distribuido de gestión universitaria desarrollado en Java mediante sockets TCP, concurrencia, serialización de objetos y repositorios genéricos."
categories: [Proyectos, Académicos]
tags: [java, sockets, tcp, concurrencia, sistemas-distribuidos, swing, eclipse]
toc: true
comments: false
mermaid: true
media_subpath: /assets/img/projects/academic/university-management-system/
image:
  path: server_cliente.png
  alt: Representación del sistema cliente-servidor
---

> **Código fuente del proyecto**
>
> [Consultar repositorio en GitHub](https://github.com/Belshu/Cliente-Servidor)

**University Management System** es una aplicación distribuida desarrollada en Java para la gestión centralizada de información universitaria mediante una arquitectura cliente-servidor.

El proyecto fue realizado durante el curso académico 2025/2026, como parte de la asignatura de Desarrollo de Aplicaciones Distribuidas I del Grado en Ingeniería Informática.

Supuso mi introducción al desarrollo de aplicaciones capaces de comunicarse entre sí a través de una red, explorando conceptos como los sockets TCP, los protocolos de comunicación, la concurrencia y la transferencia de objetos entre procesos independientes.

| Característica | Información |
|---|---|
| Tipo de proyecto | Académico |
| Curso académico | 2025/2026 |
| Lenguaje | Java 21 |
| Interfaz gráfica | Java Swing |
| Entorno de desarrollo | Eclipse |
| Arquitectura | Cliente-servidor |
| Comunicación | Sockets TCP |
| Persistencia | Serialización de objetos |
| Versión final | 1.6 |

> **Contexto académico y autoría**
>
> Este proyecto formó parte de un trabajo universitario colaborativo. Mi participación se centró principalmente en el desarrollo e implementación de las aplicaciones cliente y servidor, mientras que mi compañero asumió principalmente la elaboración de la documentación.

## Objetivo del proyecto

El objetivo de la práctica consistía en implementar un sistema distribuido que permitiese a diferentes clientes acceder a la información almacenada en un servidor central.

Para ello, debíamos desarrollar dos aplicaciones independientes capaces de comunicarse siguiendo un protocolo previamente establecido.

El contexto elegido fue la gestión universitaria, abarcando tres entidades principales:

- Titulaciones universitarias.
- Asignaturas.
- Matrículas.

El propósito principal del proyecto era comprender cómo se establece una conexión entre aplicaciones, cómo se intercambia información y cómo pueden atenderse las peticiones de diferentes clientes de forma concurrente.

## Demostración de la aplicación

> Las imágenes de este apartado son reconstrucciones visuales a partir del código fuente original. Utilizan datos ficticios y tienen una finalidad ilustrativa, por lo que algunos detalles gráficos y mensajes pueden diferir de una ejecución real.

### Autenticación

![Ventana de autenticación](menu_login.png){: .shadow w="1448" h="1086" }
_Reconstrucción de la interfaz de autenticación del cliente._

El cliente comienza estableciendo una conexión con el servidor y enviando las credenciales introducidas por el usuario.

Una vez completada la autenticación, el usuario puede acceder a la interfaz principal y realizar las operaciones contempladas por el protocolo.

### Interfaz principal

![Interfaz principal](menu_principal.png){: .shadow w="1536" h="1024" }
_Representación de la interfaz principal y del intercambio de comandos._

La interfaz combina una ventana gráfica desarrollada mediante Swing con un sistema de interacción basado en comandos.

El usuario introduce una instrucción y la aplicación se encarga de gestionar la comunicación con el servidor, interpretar su respuesta y mostrar el resultado.

### Gestión de asignaturas

![Creación de asignaturas](crear_asignatura.png){: .shadow w="1536" h="1024" }
_Reconstrucción del formulario de creación de una asignatura._

Las asignaturas pueden registrarse, consultarse, modificarse, eliminarse y listarse mediante los comandos correspondientes.

Para crear una asignatura, el cliente solicita los datos necesarios, construye el objeto Java y lo transfiere al servidor mediante un canal de datos independiente.

### Gestión de matrículas

![Creación de matrículas](seleccionar_asignaturas.png){: .shadow w="1536" h="1024" }
_Representación del proceso de introducción de datos y selección de asignaturas._

La creación de matrículas requiere recuperar previamente las asignaturas disponibles en el servidor.

Para facilitar esta operación, desarrollé un componente gráfico reutilizable que permite seleccionar varios elementos de una colección.

De esta forma, una misma operación del usuario puede desencadenar diferentes peticiones al servidor antes de construir el objeto definitivo.

### Gestión de titulaciones

![Creación de titulaciones](seleccionar_matriculas.png){: .shadow w="1536" h="1024" }
_Composición ilustrativa de los pasos necesarios para crear una titulación._

Una titulación puede contener tanto asignaturas como matrículas.

El cliente recupera las colecciones correspondientes, permite seleccionar los elementos mediante ventanas auxiliares y construye el objeto que posteriormente será enviado al servidor.

Este proceso permite trabajar con entidades relacionadas cuya información se encuentra centralizada en otra aplicación.

## Arquitectura del sistema

El proyecto se encuentra dividido en dos programas independientes, cada uno con responsabilidades diferentes.

- **Cliente:** interfaz de usuario, interpretación de instrucciones y comunicación con el servidor.
- **Servidor:** procesamiento de peticiones, administración de datos, gestión de conexiones y persistencia.

```mermaid
flowchart TD
    subgraph Cliente
        A["Interfaz gráfica"] --> B["ClienteERP"]
        B --> C["Repositorios remotos"]
        C --> D["Servicios de comunicación"]
    end

    D <-->|"TCP · Comandos y respuestas"| E
    D <-->|"TCP · Objetos serializados"| F

    subgraph Servidor
        E["Canal de comandos"] --> G["Gestores de comandos"]
        E --> F["Canal de datos"]
        G --> H["Repositorios locales"]
        H --> I["ERPDataManager"]
        I <--> J["Persistencia en archivos"]
    end
```

_Representación simplificada de la arquitectura cliente-servidor._

Esta separación permite que diferentes clientes trabajen sobre un mismo conjunto de datos sin necesidad de mantener una copia permanente e independiente de toda la información.

## Comunicación mediante sockets TCP

Una de las características más representativas del proyecto es la utilización de dos canales de comunicación con responsabilidades diferenciadas.

| Canal | Función |
|---|---|
| Canal de comandos | Intercambio de instrucciones y respuestas de texto. |
| Canal de datos | Transferencia de objetos Java serializados. |

El canal principal establece una conexión TCP a través del puerto 5000.

Cuando una operación necesita transferir un objeto, el servidor abre un segundo socket temporal cuyo puerto es asignado dinámicamente por el sistema operativo.

El cliente recibe la información necesaria para establecer esa conexión y realizar la transferencia.

```mermaid
sequenceDiagram
    participant C as Cliente
    participant S as Servidor
    participant D as Canal de datos

    C->>S: Solicitud de creación
    S->>D: Abrir puerto temporal
    S-->>C: PREOK · IP y puerto
    C->>D: Establecer conexión TCP
    C->>D: Enviar objeto serializado
    D-->>S: Recibir objeto
    S->>S: Procesar y almacenar
    Note over C,D: Cierre del canal temporal
    S-->>C: OK · Confirmación
```

_Flujo simplificado de una operación de envío de objetos._

La transferencia se realiza mediante `ObjectOutputStream` y `ObjectInputStream`, permitiendo enviar y reconstruir objetos Java a través de la conexión.

El protocolo se implementa directamente sobre TCP, sin utilizar HTTP ni una API REST.

## Concurrencia y gestión de clientes

El servidor fue diseñado para atender a diferentes clientes simultáneamente.

Cada nueva conexión es gestionada mediante un hilo independiente, mientras que los repositorios y el gestor de datos se comparten entre las conexiones.

```mermaid
flowchart TD
    A["Cliente 1"] <--> D["Hilo 1"]
    B["Cliente 2"] <--> E["Hilo 2"]
    C["Cliente 3"] <--> F["Hilo 3"]

    subgraph Servidor
        D --> G["Gestor de datos"]
        E --> G
        F --> G
        G --> H["Repositorios compartidos"]
    end
```

_Modelo de gestión concurrente de conexiones._

Esta arquitectura introdujo la necesidad de trabajar con recursos compartidos y mecanismos de sincronización.

Para ello, se utilizaron hilos de Java y métodos `synchronized` en determinadas operaciones de los repositorios.

## Diseño y organización del código

En esta aplicación comencé a aplicar una separación de responsabilidades más elaborada, donde el código se organizó mediante interfaces, servicios, repositorios y gestores especializados.

| Componente | Responsabilidad |
|---|---|
| `CommunicationSocket` | Comunicación principal mediante TCP. |
| `ChannelData` | Transferencia de objetos serializados. |
| `ResponseParser` | Interpretación de las respuestas del protocolo. |
| `BaseRepository<T>` | Reutilización de las operaciones remotas comunes. |
| `ClientChannel` | Gestión de una conexión individual en el servidor. |
| `ICommandHandler` | Contrato para los gestores de comandos. |
| `ERPDataManager` | Administración y persistencia de los datos. |

### Repositorios genéricos

Una de las decisiones más destacables fue centralizar las operaciones comunes mediante una clase abstracta genérica; las titulaciones, asignaturas y matrículas requieren operaciones similares de creación, consulta, modificación y eliminación, por lo que en lugar de repetir la lógica de comunicación para cada entidad, implementé una clase `BaseRepository<T>` de la que derivan los repositorios especializados.

```mermaid
classDiagram
    direction TB

    IRepository <|.. BaseRepository
    BaseRepository <|-- SubjectRepository
    BaseRepository <|-- TituRepository
    BaseRepository <|-- MatRepository
```

_Estructura simplificada de los repositorios del cliente._

Esta organización permitió aplicar conjuntamente los conceptos de abstracción, herencia, programación genérica y reutilización de código.

## Persistencia de datos

Este proyecto incorpora un mecanismo para recuperar la información entre diferentes ejecuciones del programa, donde el servidor serializa su estado en un archivo denominado `server_state.dat`, que permite conservar las entidades registradas.

Para reducir el riesgo de pérdida de información durante la escritura, el sistema genera primero un archivo temporal y posteriormente intenta reemplazar el archivo definitivo mediante una operación atómica.

Aunque no se utiliza una base de datos, esta implementación constituye una primera aproximación a la persistencia centralizada de información.

## Contribución y aprendizajes

Durante este proyecto asumí la mayor parte del desarrollo de las aplicaciones cliente y servidor, incluyendo la implementación de la comunicación TCP, la organización de los componentes, la interfaz gráfica y los mecanismos de gestión de datos.

Este trabajo me permitió adquirir y consolidar conocimientos en diferentes áreas, como:

- Programación de redes mediante sockets TCP.
- Desarrollo de aplicaciones distribuidas.
- Implementación de protocolos de comunicación.
- Transferencia de objetos mediante serialización.
- Programación concurrente y sincronización.
- Utilización de interfaces y clases abstractas.
- Programación genérica y reutilización de código.
- Separación de responsabilidades mediante servicios y repositorios.
- Persistencia y recuperación de información.
- Integración de interfaces gráficas con operaciones remotas.

Uno de los aprendizajes más importantes fue comprender que la comunicación entre aplicaciones requiere prestar atención tanto a los datos que se intercambian como al orden de las operaciones, el estado de las conexiones y la gestión de los posibles errores.

## Reflexión y posibles mejoras

Este proyecto representa un avance donde, partiendo de que antes trabajaba con entidades y funcionalidades dentro de un mismo programa, en esta ocasión tuve que abordar la comunicación entre procesos independientes, la gestión concurrente de conexiones y la centralización de información.

Desde una perspectiva actual, existen diferentes aspectos que mejoraría:

- Incorporar una base de datos para la persistencia.
- Separar completamente la interfaz gráfica de los repositorios.
- Mejorar la seguridad de la autenticación y cifrar las comunicaciones.
- Ampliar los mecanismos de sincronización.
- Ejecutar las operaciones de red en segundo plano para evitar bloquear la interfaz.
- Incorporar pruebas automatizadas de comunicación y concurrencia.

Más allá de las funcionalidades implementadas, el valor de este proyecto reside en comprender los fundamentos sobre los que se construyen muchas de las aplicaciones distribuidas actuales y para mi caso particular, fue un aprendizaje pasar de construir aplicaciones independientes a comprender cómo diferentes programas pueden colaborar para formar un mismo sistema.
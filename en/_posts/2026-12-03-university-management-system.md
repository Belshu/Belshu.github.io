---
title: "University Management System | Client-Server Architecture"
date: 2026-12-03 00:00:00 +0100
lang: en
description: "A distributed university management system developed in Java using TCP sockets, concurrency, object serialisation, and generic repositories."
categories: [Projects, Academic]
tags: [java, sockets, tcp, concurrency, distributed-systems, swing, eclipse]
toc: true
comments: false
mermaid: true
media_subpath: /assets/img/projects/academic/university-management-system/
image:
  path: server_cliente.png
  alt: Representation of the client-server system
---

**University Management System** is a distributed application developed in Java to centrally manage university information through a client-server architecture.

The project was completed during the 2025/2026 academic year as part of the Distributed Application Development I course of my Computer Engineering degree.

It introduced me to developing applications capable of communicating over a network, exploring concepts such as TCP sockets, communication protocols, concurrency, and object transfer between independent processes.

> **Project Source Code**
>
> [View repository on GitHub](https://github.com/Belshu/Cliente-Servidor)
{: .prompt-info }

| Feature | Details |
|---|---|
| Project type | Academic |
| Academic year | 2025/2026 |
| Language | Java 21 |
| Graphical interface | Java Swing |
| Development environment | Eclipse |
| Architecture | Client-server |
| Communication | TCP sockets |
| Persistence | Object serialisation |
| Final version | 1.6 |

> **Academic Context and Authorship**
>
> This project was part of a collaborative university assignment. My contribution focused primarily on developing and implementing the client and server applications, while my teammate was mainly responsible for preparing the documentation.

## Project Objective

The objective of the assignment was to implement a distributed system that would allow different clients to access information stored on a central server.

To achieve this, we had to develop two independent applications capable of communicating according to a predefined protocol.

The chosen context was university management, encompassing three main entities:

- Degree programmes.
- Courses.
- Enrolments.

The main purpose was to understand how connections between applications are established, how information is exchanged, and how requests from different clients can be handled concurrently.

## Application Demonstration

> The images in this section are visual reconstructions based on the original source code. They use fictional data for illustrative purposes, so some graphical details and messages may differ from an actual execution of the application.

### Authentication

![Authentication window](menu_login.png){: .shadow w="1448" h="1086" }
_Reconstruction of the client's authentication interface._

The client starts by establishing a connection with the server and sending the credentials entered by the user.

Once authentication is complete, the user can access the main interface and perform the operations supported by the protocol.

### Main Interface

![Main interface](menu_principal.png){: .shadow w="1536" h="1024" }
_Representation of the main interface and command exchange._

The interface combines a graphical window developed with Swing and a command-based interaction system.

The user enters an instruction, and the application manages communication with the server, interprets its response, and displays the result.

### Course Management

![Course creation](crear_asignatura.png){: .shadow w="1536" h="1024" }
_Reconstruction of the course creation form._

Courses can be registered, viewed, updated, deleted, and listed using the corresponding commands.

To create a course, the client requests the necessary information, constructs the Java object, and transfers it to the server through an independent data channel.

### Enrolment Management

![Enrolment creation](seleccionar_asignaturas.png){: .shadow w="1536" h="1024" }
_Representation of the data entry and course selection process._

Creating enrolments requires first retrieving the available courses from the server.

To facilitate this operation, I developed a reusable graphical component that allows multiple elements to be selected from a collection.

In this way, a single user operation can trigger several server requests before constructing the final object.

### Degree Programme Management

![Degree programme creation](seleccionar_matriculas.png){: .shadow w="1536" h="1024" }
_Illustrative composition of the steps required to create a degree programme._

A degree programme can contain both courses and enrolments.

The client retrieves the corresponding collections, allows elements to be selected through auxiliary windows, and constructs the object that will subsequently be sent to the server.

This process makes it possible to work with related entities whose information is centralised in another application.

## System Architecture

The project is divided into two independent programs, each with different responsibilities.

- **Client:** user interface, instruction interpretation, and communication with the server.
- **Server:** request processing, data administration, connection management, and persistence.

```mermaid
flowchart TD
    subgraph Client
        A["Graphical interface"] --> B["ClienteERP"]
        B --> C["Remote repositories"]
        C --> D["Communication services"]
    end

    D <-->|"TCP · Commands and responses"| E
    D <-->|"TCP · Serialised objects"| F

    subgraph Server
        E["Command channel"] --> G["Command handlers"]
        E --> F["Data channel"]
        G --> H["Local repositories"]
        H --> I["ERPDataManager"]
        I <--> J["File-based persistence"]
    end
```

_Simplified representation of the client-server architecture._

This separation allows different clients to work with the same set of data without needing to maintain a permanent, independent copy of all the information.

## Communication Using TCP Sockets

One of the project's most representative features is the use of two communication channels with distinct responsibilities.

| Channel | Purpose |
|---|---|
| Command channel | Exchange of text instructions and responses. |
| Data channel | Transfer of serialised Java objects. |

The primary channel establishes a TCP connection through port 5000.

When an operation requires transferring an object, the server opens a second temporary socket whose port is dynamically assigned by the operating system.

The client receives the information necessary to establish that connection and perform the transfer.

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant D as Data channel

    C->>S: Creation request
    S->>D: Open temporary port
    S-->>C: PREOK · IP and port
    C->>D: Establish TCP connection
    C->>D: Send serialised object
    D-->>S: Receive object
    S->>S: Process and store
    Note over C,D: Close temporary channel
    S-->>C: OK · Confirmation
```

_Simplified flow of an object transfer operation._

The transfer is performed using `ObjectOutputStream` and `ObjectInputStream`, allowing Java objects to be sent and reconstructed through the connection.

The protocol is implemented directly over TCP, without using HTTP or a REST API.

## Concurrency and Client Management

The server was designed to handle different clients simultaneously.

Each new connection is managed by an independent thread, while the repositories and data manager are shared between connections.

```mermaid
flowchart TD
    A["Client 1"] <--> D["Thread 1"]
    B["Client 2"] <--> E["Thread 2"]
    C["Client 3"] <--> F["Thread 3"]

    subgraph Server
        D --> G["Data manager"]
        E --> G
        F --> G
        G --> H["Shared repositories"]
    end
```

_Model for concurrent connection management._

This architecture introduced the need to work with shared resources and synchronisation mechanisms.

Java threads and `synchronized` methods were used for this purpose in certain repository operations.

## Code Design and Organisation

In this application, I began to apply a more elaborate separation of responsibilities, organising the code through interfaces, services, repositories, and specialised handlers.

| Component | Responsibility |
|---|---|
| `CommunicationSocket` | Primary TCP communication. |
| `ChannelData` | Transfer of serialised objects. |
| `ResponseParser` | Interpretation of protocol responses. |
| `BaseRepository<T>` | Reuse of common remote operations. |
| `ClientChannel` | Management of an individual server connection. |
| `ICommandHandler` | Contract for command handlers. |
| `ERPDataManager` | Data administration and persistence. |

### Generic Repositories

One of the most noteworthy design decisions was to centralise common operations through a generic abstract class. Degree programmes, courses, and enrolments require similar creation, retrieval, update, and deletion operations. Rather than repeating the communication logic for each entity, I implemented a `BaseRepository<T>` class from which the specialised repositories inherit.

```mermaid
classDiagram
    direction TB

    IRepository <|.. BaseRepository
    BaseRepository <|-- SubjectRepository
    BaseRepository <|-- TituRepository
    BaseRepository <|-- MatRepository
```

_Simplified structure of the client repositories._

This organisation allowed abstraction, inheritance, generic programming, and code reuse to be applied together.

## Data Persistence

The project incorporates a mechanism for recovering information between different executions of the program. The server serialises its state into a file named `server_state.dat`, allowing the registered entities to be retained.

To reduce the risk of data loss during writing, the system first generates a temporary file and then attempts to replace the final file through an atomic operation.

Although no database is used, this implementation constitutes an initial approach to centralised data persistence.

## My Contribution and Lessons Learned

During this project, I carried out most of the development of the client and server applications, including TCP communication, component organisation, the graphical interface, and data management mechanisms.

This work allowed me to acquire and consolidate knowledge in several areas, including:

- Network programming with TCP sockets.
- Distributed application development.
- Implementation of communication protocols.
- Object transfer through serialisation.
- Concurrent programming and synchronisation.
- Use of interfaces and abstract classes.
- Generic programming and code reuse.
- Separation of responsibilities through services and repositories.
- Data persistence and recovery.
- Integration of graphical interfaces with remote operations.

One of the most important lessons was understanding that communication between applications requires attention not only to the data exchanged but also to the order of operations, the state of connections, and the handling of potential errors.

## Reflection and Potential Improvements

This project represents a step forward in my development experience. Whereas I had previously worked with entities and features within a single program, this time I had to address communication between independent processes, concurrent connection management, and the centralisation of information.

Looking back, there are several aspects I would improve:

- Introduce a database for persistence.
- Completely separate the graphical interface from the repositories.
- Improve authentication security and encrypt communications.
- Extend the synchronisation mechanisms.
- Run network operations in the background to avoid blocking the interface.
- Introduce automated communication and concurrency tests.

Beyond the features implemented, the value of this project lies in understanding the foundations on which many modern distributed applications are built. For me, it was a transition from building standalone applications to understanding how different programs can cooperate to form a single system.

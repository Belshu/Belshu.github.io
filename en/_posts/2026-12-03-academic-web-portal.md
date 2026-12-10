---
title: "Academic Web Portal | Web Development with Java and MVC"
date: 2026-12-03 00:00:00 +0100
lang: en
description: "A university management web application developed using Jakarta Servlets, JSP, and Apache Tomcat, applying design patterns, authentication, and access control."
categories: [Projects, Academic]
tags: [java, tomcat, mvc, servlets, jsp, http, backend, design-patterns]
toc: true
comments: false
mermaid: true
media_subpath: /assets/img/projects/academic/academic-web-portal/
image:
  path: menu_principal.png
  alt: Main interface of Academic Web Portal
---

**Academic Web Portal** is a Java web application designed to manage university information, using Apache Tomcat as its server and applying the Model-View-Controller (MVC) architectural pattern.

The project was completed during the 2025/2026 academic year as part of the Distributed Application Development II course of my Computer Engineering degree.

This project introduced me to server-side web development, exploring HTTP request handling, user sessions, and dynamic content generation.

> **Project Source Code**
>
> [View repository on GitHub](https://github.com/Belshu/Practica-DAD2/)
{: .prompt-info }

| Feature | Details |
|---|---|
| Project type | Academic |
| Academic year | 2025/2026 |
| Language | Java 21 |
| Server | Apache Tomcat 11 |
| Backend | Jakarta Servlets |
| Frontend | JSP and HTML |
| Architecture | Model-View-Controller |
| Communication | HTTP |
| Development environment | Eclipse |

> **Academic Context and Authorship**
>
> This project was developed collaboratively with a teammate, with both of us actively contributing to its implementation.
>
> My contribution focused primarily on the authentication and registration mechanisms, the main MVC controller, and the corresponding access interfaces. The controller's specific operations were implemented mainly by my teammate, while development of the remaining views was shared between us.

## Project Objective

The purpose of the assignment was to develop a dynamic web application capable of managing university information through a browser, applying an architecture that separates data, presentation, and control logic.

The version presented in this article includes the following features:

- User authentication and registration.
- HTTP session management.
- Role-based access control.
- Creation, retrieval, updating, and deletion of degree programmes.
- User account administration.
- Dynamic content generation using JSP.

Beyond these features, the main academic objective was to understand the internal workings of a web application and communication between the browser and the server.

## Application Demonstration

### Authentication

![Login](menu_login.png){: .shadow w="939" h="640" }
_Application login interface._

Access to the system begins with an authentication form.

The credentials entered by the user are sent to a servlet responsible for validating them and establishing the corresponding session.

This feature allows the application to identify the user across subsequent server requests and determine which resources they can access.

### User Registration

![User registration](menu_registro.png){: .shadow w="510" h="273" }
_User account creation form._

The system includes a registration form connected to a servlet specialised in user creation.

During this operation, the application checks whether the account already exists and constructs the corresponding object before adding it to its user collection.

Both registration and authentication were among my main responsibilities during development.

### Degree Programme Management

![Degree programme management](menu_principal.png){: .shadow w="847" h="684" }
_Main interface for viewing and administering degree programmes._

Once logged in, the user can access the degree programme management module.

The page combines a creation form with a dynamic list of the records stored on the server.

The available operations follow the CRUD model:

| Operation | Functionality |
|---|---|
| Create | Register a new degree programme. |
| Read | View existing degree programmes. |
| Update | Modify the details of a degree programme. |
| Delete | Delete a degree programme. |

![Editing degree programmes](menu_modificacion.png){: .shadow w="845" h="312" }
_Form for editing an existing degree programme._

The operations are processed through the main application controller, which delegates their execution to the corresponding specialised classes.

### User Administration

![Administration dashboard](menu_admin.png){: .shadow w="850" h="678" }
_User account administration area._

The application distinguishes between two user roles: administrators and students.

The administration area provides dedicated features for viewing, creating, updating, and deleting accounts.

![Editing user accounts](menu_modificacion_usuario.png){: .shadow w="508" h="322" }
_Form for editing a user account._

Servlet filters are used to restrict access to administrative pages by checking authentication and the role associated with the session.

## Model-View-Controller Architecture

One of the fundamental elements of this project is the application of the MVC pattern.

This architecture distributes the system's responsibilities across three main components:

| Component | Responsibility |
|---|---|
| Model | Representation and management of data. |
| View | Presentation of information using JSP. |
| Controller | Request handling and coordination of operations. |

```mermaid
flowchart TD
    U["Web browser"]
    T["Apache Tomcat"]

    U -->|"HTTP request"| T

    subgraph Controller
        C["Control.java"]
        A["Action classes"]
        C --> A
    end

    subgraph Model
        M["Domain entities"]
        H["Data collections"]
        M --- H
    end

    subgraph View
        V["JSP pages"]
        E["Custom tags"]
        V --- E
    end

    T --> C
    A -->|"CRUD operations"| H
    A -->|"RequestDispatcher"| V
    E -->|"Data retrieval"| H
    V -->|"HTML response"| U
```

_Simplified representation of the MVC flow for CRUD operations._

This organisation allows web pages to focus primarily on presenting information, while operations are processed by specialised Java components.

## The Main Controller

One of my main contributions to the project was implementing the `Control.java` servlet, responsible for receiving requests related to CRUD operations and determining which action should be executed.

Rather than concentrating all the logic within a single controller, specialised classes inheriting from a common abstract class were used.

```mermaid
classDiagram
    direction TB

    Control --> Action : selects and executes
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

_Simplified organisation of the controller and actions._

The controller maintains a collection of actions identified by keys. When it receives an HTTP request, it retrieves the identifier of the requested operation and delegates execution to the corresponding class.

This approach combines two design patterns:

- **Front Controller:** centralisation of CRUD requests in a common controller.
- **Command:** encapsulation of operations within specialised objects.

Implementing this structure established a common foundation on which the different system features could be developed collaboratively.

While my responsibility focused on the controller and the action selection mechanism, my teammate was mainly responsible for implementing the specific operations.

## HTTP Communication

This application uses HTTP as the communication protocol between the browser and the server. For example, when a user registers a new degree programme, the form sends a request to the controller, which selects the corresponding action and updates the stored information.

```mermaid
sequenceDiagram
    participant N as Browser
    participant T as Tomcat
    participant C as Control
    participant A as DatasAdd
    participant M as Model
    participant V as JSP

    N->>T: POST - Create degree programme
    T->>C: Process request
    C->>A: Execute action
    A->>M: Validate and register data
    A->>V: Forward
    V->>M: Retrieve information
    V-->>N: Updated HTML page
```

_Flow of an HTTP request to create a degree programme._

Apache Tomcat manages requests and executes the servlets and JSP pages.

Although the application is not strictly a REST API, its development allowed me to understand many of the foundations used in building web services and APIs.

## Authentication, Sessions, and Authorisation

Another central aspect of the project was understanding how to identify a user across different HTTP requests.

For this purpose, user sessions were implemented using `HttpSession`.

Once credentials have been validated, the application stores the authenticated user's information in their session, allowing it to be retrieved during subsequent requests.

The system also incorporates servlet filters to control access to protected pages.

```mermaid
flowchart TD
    A["Request to a protected page"] --> B{"Authenticated session?"}

    B -->|No| C["Login"]
    B -->|Yes| D{"Administration area?"}

    D -->|No| E["Management area"]
    D -->|Yes| F{"Administrator?"}

    F -->|Yes| G["Administration dashboard"]
    F -->|No| H["Access restricted"]
```

_Diagram of access control for protected pages._

This part of the development process helped distinguish two fundamental concepts of backend development:

- **Authentication:** verifying a user's identity.
- **Authorisation:** determining which resources and operations a user can access.

## Code Organisation and Data Management

The code is distributed across different packages according to the responsibilities of their components.

| Package | Responsibility |
|---|---|
| `actions` | Execution of operations. |
| `config` | Constants and parameters. |
| `domain` | System entities. |
| `filters` | Access control. |
| `listeners` | Application initialisation. |
| `servlets` | HTTP request processing. |
| `tags` | Custom JSP tags. |

Data is stored using `Hashtable` collections shared through the application context.

During development, we also worked with three different scopes for storing information:

| Scope | Purpose |
|---|---|
| `ServletContext` | Information shared across the entire application. |
| `HttpSession` | Information associated with each user session. |
| `HttpServletRequest` | Information associated with an individual request. |

The application incorporates custom JSP tags to generate certain HTML lists, allowing the presentation logic for entities to be reused.

## My Contribution to the Project

My participation focused particularly on developing the components responsible for receiving, interpreting, and coordinating user requests.

My main responsibilities included:

- Implementing the authentication servlet.
- Implementing the registration servlet.
- Managing user information during authentication.
- Developing the main controller of the MVC architecture.
- Implementing the mechanism for selecting and executing actions.
- Preparing the login and registration JSP pages.
- Collaborating on the implementation and integration of the remaining views.

The specific creation, update, and deletion operations were developed primarily by my teammate, while implementation of the different interfaces was shared between us according to the project's needs.

## Lessons Learned

This was one of the projects I enjoyed most during my university studies, particularly because of the opportunity to understand the internal workings of web applications and work within a shared architecture.

The main skills and concepts I acquired include:

- Backend development with Java and Jakarta Servlets.
- Understanding how the HTTP protocol works.
- Implementation and understanding of the MVC architecture.
- Application of the Front Controller and Command patterns.
- Authentication and session management.
- Access control using filters.
- Dynamic content generation using JSP.
- Application deployment on Apache Tomcat.
- Separation of responsibilities and component integration.
- Collaborative software development.

Compared with my previous projects, this experience also represented an evolution in the way I approached teamwork.

Rather than dividing the deliverables exclusively between programming and documentation, both of us contributed to implementing the application, developing components that needed to integrate with one another.

This allowed us to work not only on solving technical problems but also on coordination between developers.

## Reflection and Potential Improvements

Looking back, there are several aspects that could extend and improve the project:

- Introduce a database to ensure data persistence.
- Improve credential security using dedicated password hashing functions.
- Extend authorisation to all server operations.
- Completely separate business logic from the views.
- Develop an independent REST API.
- Modernise the user interface.
- Introduce automated tests.

The primary interest of this project lies not in its visual appearance, but in the mechanisms that allow a web application to function correctly on the server side.

Academic Web Portal represents a particularly significant stage of my education, during which I began to understand the importance of design patterns, software architecture, and collaboration in application development.

Having worked with desktop applications and client-server systems, this project allowed me to take the next step towards backend development and understand the foundations on which modern web applications are built.

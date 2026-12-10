---
title: "Soccer Team Manager | Football Club Management System"
date: 2026-12-03 00:00:00 +0100
lang: en
description: "My first Java desktop application development project, designed to manage the sporting, administrative, and financial operations of a football club."
categories: [Projects, Academic]
tags: [java, swing, oop, uml, netbeans]
toc: true
comments: false
mermaid: true
media_subpath: /assets/img/projects/academic/soccer-team-manager/
image:
  path: menu_principal_01.png
  alt: Main interface of Soccer Team Manager
---

**Soccer Team Manager** is a desktop application developed in Java that centralises various tasks related to football club management, from employee administration to match records and financial management.

It was developed between April and June 2025 as the final project for the Object-Oriented Programming course of my Computer Engineering degree.

This project was one of my first experiences developing a complete application with a graphical user interface.

> **Project Source Code**
>
> [View repository on GitHub](https://github.com/Belshu/Soccer-team-manager)
{: .prompt-info }

| Feature | Details |
|---|---|
| Project type | Academic |
| Year of development | 2025 |
| Language | Java 17 |
| Graphical interface | Swing and AWT |
| Development environment | Apache NetBeans |
| Additional libraries | iText |
| Status | Development completed |

> **Academic Context and Authorship**
>
> The project was part of a university group assignment. I was responsible for developing and implementing the entire application, while my teammates prepared the written report and UML diagram.

## Project Objective

The purpose of this assignment was to apply the knowledge acquired during the Object-Oriented Programming course to the development of a functional application.

To achieve this, we had to analyse a problem, identify the entities involved, establish their relationships, and implement a graphical interface for managing the information.

The result was an application consisting of three main modules: employees, matches, and financial management.

## Application Demonstration

### Initial Menu

![Initial menu](menu_inicial.png){: .shadow w="595" h="497" }
_Access window for the different management modules._

The application starts with a menu from which the user can directly access any of the three main modules.

An option to initialise the application with fictional data was also included, making testing easier and allowing users to explore its features without having to enter every record manually.

![Data initialisation](listas_iniciales.png){: .shadow w="597" h="494" }
_Selection of the test data initialisation option._

### Employee Management

The employee module allows users to register, view, update, and deactivate club employees, classifying them as players, coaching staff, and executives.

One feature of its implementation is the use of dynamic forms, whose fields adapt to the selected employee type.

![Employee creation form](formulario_add_empleados.png){: .shadow w="619" h="588" }
_Registration form for a new player._

![Employee editing form](formulario_modify_empleados.png){: .shadow w="615" h="567" }
_Editing the details of a coaching staff member._

A soft-delete mechanism was also implemented, allowing the information of former employees to be retained without displaying them among active staff members.

### Match Management

![Match management](menu_principal_02.png){: .shadow w="1194" h="597" }
_Interface for managing football matches._

This module allows users to record matches played by the club, including the opposing team, score, home or away status, and participating players.

Its implementation requires direct communication with the employee module, from which it retrieves player information.

### Financial Management

![Invoice management](menu_principal_03.png){: .shadow w="1199" h="600" }
_Invoice administration interface._

The financial module brings together the features related to invoice creation and employee payroll administration.

Each payslip consists of different salary components, such as base salary, victory bonuses, and additional salary payments.

![Payroll management](menu_principal_03-2.png){: .shadow w="1196" h="602" }
_Payroll management interface and access to salary components._

The application allows users to create payslips, modify their financial components, and generate associated invoices.

### Document Export

![Generated PDF document](result_pdf.png){: .shadow w="1672" h="709" }
_Example of a PDF document generated from test data._

In addition to managing information internally, the application allows employee, match, and payroll records to be exported as TXT and PDF files.

The external iText library was integrated to generate PDF documents, extending the capabilities of Java's standard tools.

## Beyond the Basic Requirements

The assignment specification proposed three optional extensions, which I decided to incorporate during development:

- **Bulk payslip generation:** selecting several employees and assigning payslips to them in a single operation.
- **Salary component management:** creating, editing, and deleting the financial components of a payslip.
- **PDF export:** generating documents using an external library.

These extensions enriched the application's functionality and allowed me to explore tools and challenges beyond the minimum requirements of the assignment.

## Technical Foundations

The application was built following object-oriented programming principles, with the code organised into packages according to their responsibilities.

| Package | Responsibility |
|---|---|
| `Empleados` | Employee-related entities. |
| `Partidos` | Representation of football matches. |
| `Contables` | Invoices, clients, payslips, and salary components. |
| `Menus` | Main interfaces. |
| `Menus.Submenus` | Forms and auxiliary windows. |

One of the most representative examples of applying these concepts is the employee hierarchy and the relationships established between the different entities.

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

_Simplified diagram of the main relationships between entities._

Inheritance allows common employee characteristics to be reused, while object collections establish relationships between employees, matches, and payslips.

Developing the graphical interface with Swing also introduced me to event-driven programming, using user actions to trigger the application's different operations.

Communication between modules and synchronisation of data with its graphical representations were among the main implementation challenges.

## My Contribution and Lessons Learned

During this project, I was responsible for implementing the application, from its data structures and classes to its graphical interfaces and the integration of its features.

As one of my first projects of this scale, it represented a significant change from the programming exercises I had completed up to that point.

The main skills and concepts I acquired include:

- Practical application of inheritance, encapsulation, and polymorphism.
- Graphical user interface development with Java Swing.
- Event-driven programming.
- Code organisation into packages and classes.
- Communication and synchronisation between modules.
- Data validation and error handling.
- Integration of external libraries.
- File and document generation.
- Code documentation with Javadoc.

It was also one of my first experiences organising a collaborative project.

At the time, the team chose to divide the work according to the deliverables: application, documentation, and UML diagram. Although this approach allowed us to complete the assignment, I now believe that dividing implementation by features and conducting joint reviews would have been a more rewarding alternative.

## Reflection and Potential Improvements

Looking back, there are several technical aspects I would approach differently.

I would introduce database-backed persistence, separate the business logic from the graphical interface, improve certain validation mechanisms, and introduce automated tests.

Nevertheless, I consider the result satisfactory given that this was one of my first software development projects with a complete graphical interface.

Soccer Team Manager represents the point at which I began to understand the difference between solving a programming exercise and building an application composed of multiple components that must work together.

Beyond its outcome, this project provides a starting point from which to reflect on my growth as a software developer.

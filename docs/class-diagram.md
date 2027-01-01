# UML Class Diagram

## 1. Task Class

Attributes:
- id
- title
- completed

Methods:
- markComplete()
- deleteTask()

## 2. TaskManager Class

Attributes:
- tasks

Methods:
- addTask()
- displayTasks()
- removeTask()

## 3. TaskValidator Class

Methods:
- validateTask()
- showError()

## Relationships

- TaskManager manages Task objects.
- TaskValidator validates user input.
- TaskManager uses TaskValidator.

# UML Class Diagram

```mermaid
classDiagram
    class Task {
        +int id
        +string title
        +boolean completed
        +markComplete()
    }

    class TaskManager {
        +list tasks
        +addTask()
        +displayTasks()
        +removeTask()
    }

    class TaskValidator {
        +validateTask()
        +showError()
    }

    TaskManager "1" --> "*" Task : manages
    TaskManager ..> TaskValidator : uses
```

Note: These are logical design classes. The current JavaScript app does not yet implement separate class definitions.

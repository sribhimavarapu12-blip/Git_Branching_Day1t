
# Database ER Diagram

```mermaid
erDiagram
    TASK_MANAGER ||--o{ TASK : manages

    TASK_MANAGER {
        int manager_id PK
        string manager_name
    }

    TASK {
        int task_id PK
        int manager_id FK
        string title
        boolean completed
        datetime created_at
    }
```

## Explanation

- TASK_MANAGER represents the task manager.
- TASK represents an individual task.
- manager_id is the primary key in TASK_MANAGER.
- manager_id is a foreign key in TASK.
- One Task Manager can manage multiple Tasks.

Note: This is a proposed logical database design. The current application does not yet connect to a database.

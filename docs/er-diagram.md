
# Database ER Diagram

## Entity: Task

Attributes:
- task_id (Primary Key)
- title
- completed
- created_at

## Relationship

One Task Manager manages multiple Tasks.

Relationship: One-to-Many (1:N)

## Explanation

- task_id uniquely identifies each task.
- title stores the task name.
- completed stores the task status.
- created_at stores the creation date.

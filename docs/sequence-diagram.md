
# UML Sequence Diagram – Add Task

```mermaid
sequenceDiagram
    actor User
    participant Input as Input Field
    participant HTML as HTML Page
    participant JS as JavaScript addTask()
    participant Error as Error Message
    participant List as Task List

    User->>Input: Enter task
    User->>HTML: Click Add Task
    HTML->>JS: Call addTask()
    JS->>Input: Read and trim input

    alt Input is empty
        JS->>Error: Display error message
        Error-->>User: Show Please enter a task!
    else Input is valid
        JS->>List: Create and append task
        JS->>Input: Clear input field
        List-->>User: Display updated task list
    end
```

## Explanation

This diagram shows how a user adds a task.
JavaScript validates the input.
If the input is empty, an error message is displayed.
If the input is valid, the task is added to the list.

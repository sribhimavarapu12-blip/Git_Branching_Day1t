
# UML Sequence Diagram

## Add Task Process

### Participants
1. User
2. HTML Page
3. JavaScript
4. Task Validator
5. Task List

### Sequence Flow

1. User enters a task in the input field.
2. User clicks the Add Task button.
3. HTML triggers the addTask() JavaScript function.
4. JavaScript reads the user input.
5. Task Validator checks the input.

### If Input Is Invalid
6. Display "Please enter a task!" error message.
7. Stop the process.

### If Input Is Valid
6. Create a new task list item.
7. Add the task text to the list.
8. Display the updated task list.
9. Clear the input field.

## Conclusion

The sequence diagram explains how the user
interacts with the Task Manager application
when adding a new task.

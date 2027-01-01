
export function addTask() {
    const input = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const errorMessage = document.getElementById("errorMessage");

    const task = input.value.trim();

    // Validate empty input
    if (task === "") {
        errorMessage.textContent = "Please enter a task!";
        errorMessage.style.color = "red";
        return;
    }

    // Clear previous error message
    errorMessage.textContent = "";

    // Create a new task
    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task;

    // Mark task as completed
    taskText.addEventListener("click", function () {
        taskText.classList.toggle("completed");
    });

    li.appendChild(taskText);
    taskList.appendChild(li);

    // Clear input after adding task
    input.value = "";
}

// Make the function available to the HTML page
window.addTask = addTask;

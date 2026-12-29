
function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task;

    // Mark task as completed
    taskText.addEventListener("click", function () {
        taskText.classList.toggle("completed");
    });

    li.appendChild(taskText);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

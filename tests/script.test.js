
/**
 * @vitest-environment jsdom
 */

import { describe, test, expect, beforeEach } from "vitest";
import { addTask } from "../script.js";

describe("Task Manager - Automated Tests", () => {

    beforeEach(() => {
        document.body.innerHTML = `
            <input id="taskInput" type="text">
            <p id="errorMessage"></p>
            <ul id="taskList"></ul>
        `;
    });

    test("Should reject empty task input", () => {
        document.getElementById("taskInput").value = "";

        addTask();

        expect(document.getElementById("errorMessage").textContent)
            .toBe("Please enter a task!");

        expect(document.getElementById("taskList").children.length)
            .toBe(0);
    });

    test("Should reject spaces-only task input", () => {
        document.getElementById("taskInput").value = "    ";

        addTask();

        expect(document.getElementById("errorMessage").textContent)
            .toBe("Please enter a task!");

        expect(document.getElementById("taskList").children.length)
            .toBe(0);
    });

    test("Should add a valid task successfully", () => {
        const input = document.getElementById("taskInput");

        input.value = "Complete Day 3 assignment";

        addTask();

        expect(document.getElementById("taskList").children.length)
            .toBe(1);

        expect(document.querySelector("#taskList span").textContent)
            .toBe("Complete Day 3 assignment");

        expect(input.value).toBe("");
    });

    test("Should clear previous error after valid input", () => {
        const input = document.getElementById("taskInput");
        const error = document.getElementById("errorMessage");

        input.value = "";
        addTask();

        input.value = "Learn OpenAPI";
        addTask();

        expect(error.textContent).toBe("");
        expect(document.getElementById("taskList").children.length)
            .toBe(1);
    });

    test("Should mark a task as completed when clicked", () => {
        document.getElementById("taskInput").value = "Test completed task";

        addTask();

        const taskText = document.querySelector("#taskList span");

        taskText.click();

        expect(taskText.classList.contains("completed")).toBe(true);
    });

    test("Should toggle task completion when clicked again", () => {
        document.getElementById("taskInput").value = "Test task";

        addTask();

        const taskText = document.querySelector("#taskList span");

        taskText.click();
        taskText.click();

        expect(taskText.classList.contains("completed")).toBe(false);
    });

});

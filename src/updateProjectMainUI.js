
export function updateProjectMainUI(project)
{
    const mainHeader = document.querySelector(".main-cur-proj-header");
    const mainContent = document.querySelector(".main-content");

    mainHeader.innerText = project.projectName;

    const todos = project.getTodos();

    todos.forEach((todo, index) => {
        const todoBox = document.createElement("input");
        const todoText = document.createElement("label");
        const todoDiv = document.createElement("div");

        const checkboxId = `todo-${index}`;

        todoBox.type = "checkbox";
        todoBox.id = checkboxId;
        todoBox.classList.add("todo-box");

        todoText.innerText = `${todo.title} - Due: ${todo.dueDate}`;
        todoText.classList.add("todo-text");
        todoText.htmlFor = checkboxId;
        
        todoDiv.appendChild(todoBox);
        todoDiv.appendChild(todoText);
        mainContent.appendChild(todoDiv);
    });
}

import { projectsList } from "./todo-lists.js"

export function updateProjectsSidebarUI(allProjects)
{
    const projects = document.querySelector(".projects");

    allProjects.forEach(project => {
        const projButton = document.createElement("button");
        projButton.classList.add("project-button");
        projButton.classList.add(`${project.projectName}`);
        projButton.innerText = project.projectName;
        projects.appendChild(projButton);
    });
}

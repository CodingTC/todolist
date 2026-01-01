import { Todo } from "./todo-item.js"
import { projectsList } from "./todo-lists.js"
import { createProject } from "./projects.js"
import { subscribe } from "./pubsub.js"
import { updateProjectsSidebarUI } from "./updateProjectsSidebarUI.js"
import { updateProjectMainUI } from "./updateProjectMainUI.js"
import "./styles.css"

const aTodo = new Todo({
    title: "A todo",
    description: "do stuff",
    dueDate: 22,
    priority: 0,

});

console.log(aTodo);
const allProjects = projectsList();

const project = createProject("Default");
const newProj = createProject("newProj");

allProjects.addProject(project);
allProjects.addProject(newProj);

const defaultProj = allProjects.getProject("Default");

subscribe("project:todoAdded", (obj) => {
    if(obj.projectName === "Default")
    {
        return;
    }

    defaultProj.addTodo(obj.todo);
});


defaultProj.addTodo(aTodo);

defaultProj.addTodo(aTodo);

console.log(defaultProj.getTodos());

console.log(allProjects.getAllProjects());

updateProjectsSidebarUI(allProjects.getAllProjects());

updateProjectMainUI(defaultProj);

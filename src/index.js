import { Todo } from "./todo-item.js"
import { projectsList } from "./todo-lists.js"
import { createProject } from "./projects.js"

console.log('hello world');

const aTodo = new Todo({
    title: "A todo",
    description: "do stuff",
    dueDate: 22,
    priority: 0,

});

console.log(aTodo);

const allProjects = projectsList();

const project = createProject("default");

allProjects.addProject(project);

const newProj = createProject("new");

allProjects.addProject(newProj);

const defaultProj = allProjects.getProject("default");

console.log(defaultProj.getTodos());

defaultProj.addTodo(aTodo);

defaultProj.addTodo(aTodo);

console.log(defaultProj.getTodos());

//maybe use a pub sub for when adding any todo to a project,
//you emit a signal to add that todo to the default project list

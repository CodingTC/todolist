import { publish } from "./pubsub.js"
import { subscribe } from "./pubsub.js"

export function createProject(name)
{
    const todos = [];
    const projectName = name;

    function addTodo(todo)
    {
        todos.push(todo);
        publish("project:todoAdded", { todo,
            projectName
        });
    }

    function getTodos()
    {
        return [...todos] 
    }

    return {
        projectName,
        addTodo,
        getTodos
    }
}

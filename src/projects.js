export function createProject(name)
{
    const todos = [];
    const projectName = name;

    function addTodo(todo)
    {
        todos.push(todo);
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

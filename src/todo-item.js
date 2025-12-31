//make todos as class and the actual todolist functionality(" todo list should have projects or separate lists of todos") as a factory

export class Todo
{
    constructor({title, description, dueDate, priority, notes = "", checklist = []})
    {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.checklist = checklist;
    }
}

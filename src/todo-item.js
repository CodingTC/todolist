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

    get title() {
        return this._title;
    }	

    set title(newTitle){
        this._title = newTitle;
    }

    get description() {
        return this._description;
    }

    set description(newDescription) {
        this._description = newDescription;
    }

    get dueDate() {
        return this._dueDate;
    }

    set dueDate(newDueDate) {
        this._dueDate = newDueDate;
    }

    get priority() {
        return this._priority;
    }

    set priority(newPriority) {
        this._priority = newPriority;
    }

    get notes() {
        return this._notes;
    }

    set notes(newNotes) {
        this._notes = newNotes;
    }

    get checklist() {
        return this._checklist;
    }

    set checklist(newChecklist) {
        this._checklist = newChecklist;
    }
}

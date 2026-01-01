
export function projectsList()
{
    const projectsList = {};

    function addProject(project)
    {
        if(projectsList.hasOwnProperty(project.projectName))
        {
            console.error("projectsList already has a project with this name");
            return;    
        }

        projectsList[project.projectName] = project;
    }

    function getProject(name) 
    {
        if(!projectsList[name])
        {
            throw Error("No project name found");
        }
        return projectsList[name];
    }

    function getAllProjects()
    {
        return Object.values(projectsList);
    }

    return {
        addProject,
        getProject,
        getAllProjects,
    };
}
 


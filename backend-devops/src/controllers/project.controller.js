const getProjects = (req, res) => {

    const projects = [
        {
            id: 1,
            title: "Angular Portfolio",
            technology: "Angular, Docker"
        },
        {
            id: 2,
            title: "DevOps Pipeline",
            technology: "Jenkins, Kubernetes"
        },
        {
            id: 3,
            title: "MEAN Stack Portfolio",
            technology: "Angular, Node.js, MongoDB"
        }
    ];

    res.json(projects);
};

module.exports = {
    getProjects
};
const projectGrid = document.getElementById("project-grid");

async function loadProjects() {
    try {
        const response = await fetch("./data/projects.json");

        if (!response.ok) {
            throw new Error("Failed to load projects");
        }

        const projects = await response.json();

        projectGrid.innerHTML = projects.map(project => `
            <article class="project">

                <span class="project-category">
                    ${project.category}
                </span>

                <div class="project-info">
                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <span class="project-tech">
                        ${project.technologies.join(" · ")}
                    </span>
                </div>

                <div class="project-links">
                    ${project.github ? `
                        <a href="${project.github}" target="_blank"
                           rel="noopener noreferrer">GITHUB ↗</a>
                    ` : ""}

                    ${project.demo ? `
                        <a href="${project.demo}" target="_blank"
                           rel="noopener noreferrer">LIVE DEMO ↗</a>
                    ` : ""}
                </div>

            </article>
        `).join("");

    } catch (error) {
        console.error("Project loading failed:", error);
        projectGrid.textContent = "Projects could not be loaded.";
    }
}

loadProjects();
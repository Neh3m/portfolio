
const coursesList = document.getElementById("courses-list");

async function loadCourses() {
    try {
        const response = await fetch("./data/courses.json");

        if (!response.ok) {
            throw new Error("Failed to load courses");
        }

        const courses = await response.json();

        const groups = {
            "in-progress": "IN PROGRESS",
            "completed": "COMPLETED"
        };

        coursesList.innerHTML = Object.entries(groups).map(([status, heading]) => {
            const filteredCourses = courses.filter(course => course.status === status);

            if (!filteredCourses.length) return "";

            return `
                <div class="course-category">
                    <h3>${heading}</h3>

                    ${filteredCourses.map(course => `
                        <article class="course-item">
                            <div>
                                <h4>
                                    ${course.url
                                        ? `<a href="${course.url}" target="_blank" rel="noopener noreferrer">${course.title} ↗</a>`
                                        : course.title}
                                </h4>
                                <p>${course.platform}${course.period ? ` · ${course.period}` : ""}</p>
                                ${course.certificate ? `<a href="${course.certificate}" target="_blank" rel="noopener noreferrer">VIEW CERTIFICATE ↗</a>` : ""}
                            </div>

                            <span class="course-status ${status}">
    ${heading}
</span>
                        </article>
                    `).join("")}
                </div>
            `;
        }).join("");

    } catch (error) {
        console.error("Course loading failed:", error);
        coursesList.textContent = "Courses could not be loaded.";
    }
}

loadCourses();

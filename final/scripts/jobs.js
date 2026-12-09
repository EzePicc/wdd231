
const jobsContainer = document.querySelector("#jobs-container");

async function loadJobs() {
    try {
        const response = await fetch("data/jobs.json");
        if (!response.ok) {
            throw new Error("Could not load jobs data.");
        }

        const jobs = await response.json();
        displayJobs(jobs);

    } catch (error) {
        console.error("Error loading jobs:", error);
        jobsContainer.innerHTML = "<p>Unable to load jobs. Please try again later.</p>";
    }
}
function displayJobs(jobs) {
    if (jobs.length === 0) {
        jobsContainer.innerHTML = "<p>No job opportunities available at the moment.</p>";
        return;
    }
    jobsContainer.innerHTML = jobs.map((job) => `
        <article class="job-card">
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Category:</strong> ${job.category}</p>
            <p><strong>Salary:</strong> ${job.salary}</p>
            <p><strong>Location:</strong> ${job.location}</p>
            <p><strong>Type:</strong> ${job.type}</p>
            <p><strong>Experience:</strong> ${job.level}</p>
            <p>${job.description}</p>
            <p><strong>Skills:</strong> ${job.skills.join(", ")}</p>
        </article>
    `).join("");
}
loadJobs();

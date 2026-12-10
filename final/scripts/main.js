const menuButton = document.querySelector("#menu-button");

const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => 
    {
        const isOpen = mainNav.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "Close" : "Menu";
    });
}

const featuredJobsContainer = document.querySelector("#featured-jobs-container");

async function loadFeaturedJobs() 
{
    try {
        const response = await fetch("data/jobs.json");

        if (!response.ok) {
            throw new Error("Failed to load jobs");
        }

        const jobs = await response.json();

        featuredJobsContainer.innerHTML = jobs.slice(0, 3).map((job) => `
            <article class="job-card">
                <h3>${job.title}</h3>
                <p><strong>Company:</strong> ${job.company}</p>
                <p><strong>Category:</strong> ${job.category}</p>
                <p><strong>Salary:</strong> ${job.salary}</p>
                <p><strong>Type:</strong> ${job.type}</p>
            </article>
        `).join("");
    } catch (error) {
        featuredJobsContainer.innerHTML = "<p>Unable to load featured jobs.</p>";
    }
}

if (featuredJobsContainer) {
    loadFeaturedJobs();
}
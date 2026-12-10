import { getJobs } from "./jobs-data.js";

const jobsContainer = document.querySelector("#jobs-container");
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const typeFilter = document.querySelector("#type-filter");
const jobDialog = document.querySelector("#job-dialog");
const jobDetails = document.querySelector("#job-details");
const closeDialog = document.querySelector("#close-dialog");
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "Close" : "Menu";
    });
}

let allJobs = [];

let savedJobs = [];

try {
    savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
} catch (error) {
    console.error("Error reading saved jobs:", error);
    savedJobs = [];
}

async function loadJobs() {
    try {
        allJobs = await getJobs();
        displayJobs(allJobs);

    } catch (error) {
        console.error("Error loading jobs:", error);

        jobsContainer.innerHTML =
            "<p>Unable to load jobs. Please try again later.</p>";
    }
}

function displayJobs(jobs) {
    if (jobs.length === 0) {
        jobsContainer.innerHTML =
            "<p>No job opportunities available at the moment.</p>";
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

            <button class="view-details" data-id="${job.id}">
                View Details
            </button>

            <button class="save-job" data-id="${job.id}">
                ${savedJobs.includes(job.id)
            ? "Remove Favorite"
            : "Save Job"}
            </button>
        </article>
    `).join("");
}

function showJobDetails(id) {
    const job = allJobs.find((item) => item.id === Number(id));

    if (!job) {
        return;
    }

    jobDetails.innerHTML = `
        <h2 id="job-dialog-title">${job.title}</h2>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Category:</strong> ${job.category}</p>
        <p><strong>Salary:</strong> ${job.salary}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Type:</strong> ${job.type}</p>
        <p><strong>Experience:</strong> ${job.level}</p>
        <p><strong>Description:</strong> ${job.description}</p>
        <p><strong>Skills:</strong> ${job.skills.join(", ")}</p>
    `;

    jobDialog.showModal();
}

function filterJobs() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedType = typeFilter.value;

    const filteredJobs = allJobs.filter((job) => {
        const matchesSearch =
            job.title.toLowerCase().includes(searchTerm) ||
            job.company.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "" ||
            job.category === selectedCategory;

        const matchesType =
            selectedType === "" ||
            job.type === selectedType;

        return matchesSearch && matchesCategory && matchesType;
    });

    displayJobs(filteredJobs);
}

function saveJob(id) {
    const jobId = Number(id);

    if (savedJobs.includes(jobId)) {
        savedJobs = savedJobs.filter(
            (savedId) => savedId !== jobId
        );
    } else {
        savedJobs.push(jobId);
    }

    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));

    filterJobs();
}

if (
    jobsContainer &&
    searchInput &&
    categoryFilter &&
    typeFilter &&
    jobDialog &&
    jobDetails &&
    closeDialog
) {
    searchInput.addEventListener("input", filterJobs);

    categoryFilter.addEventListener("change", filterJobs);

    typeFilter.addEventListener("change", filterJobs);

    jobsContainer.addEventListener("click", (event) => {

        const detailsButton = event.target.closest(".view-details");
        const saveButton = event.target.closest(".save-job");

        if (detailsButton) {
            showJobDetails(detailsButton.dataset.id);
        }

        if (saveButton) {
            saveJob(saveButton.dataset.id);
        }
    });

    closeDialog.addEventListener("click", () => {
        jobDialog.close();
    });

    loadJobs();
}
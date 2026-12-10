export async function getJobs() {
    const response = await fetch("data/jobs.json");

    if (!response.ok) {
        throw new Error("Could not load jobs data.");
    }

    return await response.json();
}
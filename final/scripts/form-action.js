const formResults = document.querySelector("#form-results");
const urlParams = new URLSearchParams(window.location.search);

const name = urlParams.get("name");
const email = urlParams.get("email");
const subject = urlParams.get("subject");
const message = urlParams.get("message");

if (formResults) {

    if (name && email && subject && message) {

        const submittedData = [
            ["Full Name", name],
            ["Email Address", email],
            ["Subject", subject],
            ["Message", message]
        ];

        formResults.innerHTML = "";

        submittedData.forEach(([label, value]) => {

            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = `${label}: `;
            paragraph.appendChild(strong);
            paragraph.appendChild(document.createTextNode(value));

            formResults.appendChild(paragraph);

        });

    } else {

        formResults.textContent =
            "No form information was submitted. Please complete the contact form.";

    }
}

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("assessment-form");
    const pdfInput = document.getElementById("pdf-file");
    const fileName = document.getElementById("file-name");
    const message = document.getElementById("form-message");

    // Display selected PDF
    pdfInput.addEventListener("change", () => {

        const file = pdfInput.files[0];

        if (!file) {
            fileName.textContent = "No file selected";
            return;
        }

        if (file.type !== "application/pdf") {
            fileName.textContent = "Please select a PDF file.";
            pdfInput.value = "";
            return;
        }

        const sizeMB = (file.size / (1024 * 1024)).toFixed(2);

        fileName.textContent = `${file.name} (${sizeMB} MB)`;

    });

    // Handle assessment form
    form.addEventListener("submit", (event) => {

        event.preventDefault();

        message.textContent = "";

        const file = pdfInput.files[0];

        if (!file) {
            message.textContent = "Please upload a PDF first.";
            return;
        }

        if (file.type !== "application/pdf") {
            message.textContent = "Please select a valid PDF.";
            return;
        }

        const questionTypes = [];

        if (document.getElementById("multiple-choice").checked)
            questionTypes.push("Multiple choice");

        if (document.getElementById("true-false").checked)
            questionTypes.push("True or false");

        if (document.getElementById("short-answer").checked)
            questionTypes.push("Short answer");

        if (document.getElementById("long-answer").checked)
            questionTypes.push("Extended response");

        if (questionTypes.length === 0) {
            message.textContent = "Select at least one question type.";
            return;
        }

        const assessment = {
            fileName: file.name,
            fileSize: file.size,
            subject: document.getElementById("subject").value,
            grade: document.getElementById("grade").value,
            difficulty: document.getElementById("difficulty").value,
            type: document.getElementById("type").value,
            quantity: Number(document.getElementById("quantity").value),
            marks: Number(document.getElementById("marks").value),
            questionTypes: questionTypes,
            instructions: document.getElementById("instructions").value,
            createdAt: new Date().toISOString()
        };

        // Save assessment settings in browser storage
        try {
            localStorage.setItem(
                "zyleniq_current_assessment",
                JSON.stringify(assessment)
            );

            message.textContent =
                "Assessment settings saved successfully!";

        } catch (error) {
            message.textContent =
                "Could not save your settings in this browser.";
        }

    });

});

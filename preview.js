
document.addEventListener("DOMContentLoaded", () => {

    const message = document.getElementById("preview-message");

    let assessment;

    try {
        assessment = JSON.parse(
            localStorage.getItem("zyleniq_current_assessment")
        );
    } catch (error) {
        assessment = null;
    }

    if (!assessment) {
        message.textContent = "No saved assessment found. Please create one first.";
        document.getElementById("generate-button").disabled = true;
        return;
    }

    document.getElementById("preview-subject").textContent =
        assessment.subject;

    document.getElementById("preview-file").textContent =
        assessment.fileName;

    document.getElementById("preview-grade").textContent =
        assessment.grade;

    document.getElementById("preview-difficulty").textContent =
        assessment.difficulty;

    document.getElementById("preview-type").textContent =
        assessment.type;

    document.getElementById("preview-quantity").textContent =
        assessment.quantity;

    document.getElementById("preview-marks").textContent =
        assessment.marks;

    document.getElementById("preview-instructions").textContent =
        assessment.instructions || "No additional instructions.";

    const typesContainer = document.getElementById(
        "preview-question-types"
    );

    assessment.questionTypes.forEach(type => {
        const tag = document.createElement("span");
        tag.className = "question-tag";
        tag.textContent = type;
        typesContainer.appendChild(tag);
    });

    document.getElementById("generate-button").addEventListener(
        "click",
        () => {
            message.textContent =
                "AI generation is not connected yet. Your settings are ready for the next development stage.";
        }
    );

});

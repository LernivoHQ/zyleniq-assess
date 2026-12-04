
// =====================================
// ZYLENIQ ASSESS
// Dashboard interactions
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const createButtons = document.querySelectorAll(
        ".primary-button, .secondary-button"
    );

    createButtons.forEach(button => {
        button.addEventListener("click", () => {
            window.location.href = "create.html";
        });
    });

});

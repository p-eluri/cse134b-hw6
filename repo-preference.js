const component = document.querySelector("github-repo");
const toggle = document.querySelector("#toggle-repo-mode");

const STORAGE_KEY = "hw6-repo-compact";

if (component && toggle) {
    function updateButton() {
        const compact = component.hasAttribute("compact");

        toggle.textContent = compact
            ? "Show Details"
            : "Hide Details";

        toggle.setAttribute("aria-pressed", String(compact));
    }

    try {
        if (localStorage.getItem(STORAGE_KEY) === "true") {
            component.setAttribute("compact", "");
        }
    } catch (error) {
        console.warn("Could not restore preference.");
    }

    updateButton();
    toggle.hidden = false;

    toggle.addEventListener("click", () => {
        component.toggleAttribute("compact");
        updateButton();

        try {
            localStorage.setItem(
                STORAGE_KEY,
                String(component.hasAttribute("compact"))
            );
        } catch (error) {
            console.warn("Could not save preference.");
        }
    });
}

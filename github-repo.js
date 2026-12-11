class GitHubRepo extends HTMLElement {
    static get observedAttributes() {
        return ["compact"];
    }

    connectedCallback() {
        if (this.initialized) return;
        this.initialized = true;

        const heading = document.createElement("h3");
        heading.textContent = "Live GitHub Information";

        this.summary = document.createElement("p");
        this.summary.textContent = "Load current repository information.";

        this.details = document.createElement("p");

        this.status = document.createElement("p");
        this.status.setAttribute("role", "status");

        this.button = document.createElement("button");
        this.button.type = "button";
        this.button.textContent = "Load Repository Information";

        this.button.addEventListener("click", () => {
            this.loadRepository();
        });

        this.append(
            heading,
            this.summary,
            this.details,
            this.status,
            this.button
        );

        this.updateMode();
    }

    async loadRepository() {
        this.button.disabled = true;
        this.status.textContent = "Loading repository information...";
        this.summary.textContent = "";
        this.details.textContent = "";

        try {
            const repository = this.getAttribute("repository");

            const response = await fetch(
                `https://api.github.com/repos/${repository}`
            );

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();

            if (typeof data.full_name !== "string") {
                throw new Error("Invalid repository data.");
            }

            this.summary.textContent =
                `Repository: ${data.full_name}. ` +
                `Language: ${data.language || "Not specified"}.`;

            this.details.textContent =
                `Description: ${data.description || "Not provided"}. ` +
                `Open issues and pull requests: ${data.open_issues_count}. ` +
                `Last pushed: ${new Date(data.pushed_at).toLocaleDateString()}.`;

            this.status.textContent =
                "Repository information loaded successfully.";

            this.button.textContent = "Refresh Information";

        } catch (error) {
            console.error(error);

            this.status.textContent =
                "Could not load repository information. Please try again.";

            this.button.textContent = "Retry";
        } finally {
            this.button.disabled = false;
        }
    }

    attributeChangedCallback() {
        this.updateMode();
    }

    updateMode() {
        if (!this.details) return;

        this.details.hidden = this.hasAttribute("compact");
    }
}

customElements.define("github-repo", GitHubRepo);

const form = document.querySelector("#explorer-form");
const topicInput = document.querySelector("#topic");
const status = document.querySelector("#explorer-status");
const searchView = document.querySelector("#search-view");
const resultView = document.querySelector("#result-view");
const results = document.querySelector("#project-results");
const resultHeading = document.querySelector("#result-heading");
const searchButton = document.querySelector("#search-button");
const backButton = document.querySelector("#back-to-search");

let projects = [];
let navigationVersion = 0;

const topics = {
    all: "All Projects",
    web: "Web Development",
    games: "Games",
    systems: "Systems Programming"
};

function showSearch(topic = "all") {
    topicInput.value = topic;
    searchView.hidden = false;
    resultView.hidden = true;
    status.textContent = "";
}

function showResults(topic) {
    topicInput.value = topic;
    searchView.hidden = true;
    resultView.hidden = false;

    resultHeading.textContent = topics[topic];

    results.replaceChildren();

    const matches = projects.filter(project =>
        topic === "all" || project.topic === topic
    );

    if (matches.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No projects match this category.";
        results.append(message);
    }

    for (const project of matches) {
        const article = document.createElement("article");
        const heading = document.createElement("h3");
        const link = document.createElement("a");
        const summary = document.createElement("p");

        link.href = `/projects/${project.slug}/`;
        link.textContent = project.title;
        summary.textContent = project.summary;

        heading.append(link);
        article.append(heading, summary);
        results.append(article);
    }

    status.textContent = `${matches.length} project(s) found.`;
}

function restoreView() {
    navigationVersion++;

    const params = new URLSearchParams(location.search);
    const topic = params.get("topic") || "all";

    if (!Object.hasOwn(topics, topic)) {
        showSearch();
        return;
    }

    if (params.get("view") === "results") {
        showResults(topic);
    } else {
        showSearch(topic);
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const topic = topicInput.value;
    const requestVersion = ++navigationVersion;

    searchButton.disabled = true;
    status.textContent = "Loading projects...";

    try {
        const response = await fetch(
            "https://api.oq-134b.site/validate-inputs",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    inputs: { topic: topic }
                })
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const validatedTopic = data.inputs?.topic;

        if (!Object.hasOwn(topics, validatedTopic)) {
            throw new Error("Invalid topic returned.");
        }

        if (requestVersion !== navigationVersion) return;

        history.replaceState(
            null,
            "",
            `?view=search&topic=${encodeURIComponent(topic)}`
        );

        history.pushState(
            null,
            "",
            `?view=results&topic=${encodeURIComponent(validatedTopic)}`
        );

        showResults(validatedTopic);

        searchButton.textContent = "Find Projects";

    } catch (error) {
        console.error(error);

        if (requestVersion === navigationVersion) {
            status.textContent =
                "Could not complete the search. Please retry.";

            searchButton.textContent = "Retry";
        }
    } finally {
        searchButton.disabled = false;
    }
});

backButton.addEventListener("click", () => {
    history.pushState(
        null,
        "",
        `?view=search&topic=${encodeURIComponent(topicInput.value)}`
    );

    restoreView();
});

async function initialize() {
    try {
        const response = await fetch("/projects-data.json");

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        projects = await response.json();

        window.addEventListener("popstate", restoreView);

        restoreView();
    } catch (error) {
        status.textContent =
            "Could not load the project collection. Please reload.";
    }
}

initialize();


# CSE 134B - Homework 6: Portfolio Capstone

**Name:** Pranav Sai Eluri

## Overview

This is my personal portfolio showcasing my computer science coursework, skills, interests, and software development projects at UCSD. The website is generated using Eleventy.

## Build and Preview Instructions

Node.js version tested: v24.21.0

Install dependencies:

```bash
npm ci
```

Build the website:

```bash
npm run build
```

Preview the website locally:

```bash
npm start
```

The generated website is stored in the `_site` directory.

## Part 1 - Shared Layout Verification

The shared layout is located in `_includes/base.njk`, and the shared footer is located in `_includes/footer.njk`.

I changed the footer text from "Built with Eleventy" to "Built with Eleventy | Student Portfolio" and rebuilt the website. I verified through the terminal that the updated footer appeared in all six generated portfolio pages.

This demonstrates that I can update a shared section without manually editing each individual page.

Deployed page links: TO BE ADDED

## Part 2 - Generated Collection Verification

The project collection is stored in `src/_data/projects.json`.

The index is generated using `src/projects.njk`, and individual project pages are generated using `src/project-detail.njk`.

I initially created two entries: Personal Portfolio and Lemon Clicker. After building the website, I added The Math Mountaineer by modifying only the JSON data file.

I rebuilt the website and verified that the collection index included the new project and that a new detail page was automatically generated. The number of generated pages increased from nine to ten.

Deployed collection links: TO BE ADDED

## Portfolio Walkthrough

### Question 1 - Visitor Task and Design Decisions

My portfolio is intended for recruiters, potential employers, and other people interested in my computer science experience.

One task a recruiter might want to complete is reviewing my web development experience and checking the development activity of my portfolio.

Starting from the homepage, the visitor clicks Projects, selects Personal Portfolio, scrolls down to Explore the Source Code, and clicks Load Repository Information.

I placed the Web Component on the Personal Portfolio detail page because the GitHub information is directly relevant to that project. It allows visitors to see the repository's primary language, description, open issues and pull requests, and last pushed date without leaving my portfolio.

The visitor can also hide additional details if they prefer a simpler view.

The shared layout is defined in `_includes/base.njk`, while project content is stored in `src/_data/projects.json`. The individual project page is generated using `src/project-detail.njk`.

The Web Component is implemented in `github-repo.js`, and its surrounding preference control is implemented in `repo-preference.js`.

At build time, Eleventy generates static HTML pages from the templates and project data. In the browser, JavaScript handles button clicks, fetches live information from GitHub, updates the DOM, and saves the display preference using localStorage.

### Question 2 - Testing and Failure Recovery

During local testing, I successfully loaded repository information from the GitHub API. The component displayed the repository name, primary language, additional details, and a success message.

To simulate a failed request, I opened Chrome DevTools, disabled the cache, and selected Offline in the Network tab.

The component displayed "Could not load repository information. Please try again." The button changed to Retry.

After restoring the network connection, I clicked Retry. The repository information appeared again without reloading the webpage. The Network tab showed a successful HTTP 200 response.

In `github-repo.js`, the `loadRepository()` method checks `response.ok`, handles errors using try/catch, and updates the status message. The finally block enables the button again so the visitor can retry.

With JavaScript disabled, the project description, technologies, GitHub link, and navigation remained visible. The interactive controls disappeared, and a fallback message explained that live repository information requires JavaScript.

The fallback is defined using the noscript element in `src/project-detail.njk`. The `github-repo:empty` CSS rule prevents an unnecessary empty component box from appearing.

Deployed testing: TO BE COMPLETED

### Question 3A - Static Rendering

The Math Mountaineer detail page is generated at build time when I run `npm run build`.

Eleventy reads the project information from `src/_data/projects.json` and uses `src/project-detail.njk` to generate the corresponding HTML page.

Before JavaScript runs, visitors can already read the project title, summary, description, and technologies. They can also use ordinary HTML navigation links.

The browser does not need to fetch the project information using JavaScript because Eleventy has already inserted it into the generated HTML.

The generated file is `_site/projects/math-mountaineer/index.html`.

### Question 4A - The API Is Frequently Unavailable

If the GitHub API became frequently unavailable, I would allow visitors to see the most recently retrieved repository information instead of removing all information when a request fails.

I would modify `github-repo.js` to save the last successful API response in localStorage together with a timestamp.

When a new request succeeds, the component would display the latest response and update the saved information. If the request fails, it would check whether previously saved information exists.

If saved information exists, the component would display it with a message explaining that the information may be outdated and showing when it was last retrieved. If no saved information exists, it would display the existing error message and Retry button.

I would also update `styles.css` to visually distinguish the outdated-data warning.

The benefit is that visitors can still access useful information when the API is unavailable. The tradeoff is that the saved information may become outdated and that additional storage and error-handling logic increases code complexity.

To verify the change, I would first load the component successfully, then disable the network and request the information again. I would check that the saved information appears with a clear timestamp and warning. I would also test with no saved data and verify that retrying after restoring the connection replaces the outdated information.

### Question 5 - AI Code Review

The AI identified the shared project detail template
as a maintainability strength because it avoids
duplicating HTML across project pages.

The AI recommended replacing the hardcoded project
slug condition in `src/project-detail.njk` with
a data-driven condition and storing the repository
name in `src/_data/projects.json`.

I would adopt this recommendation because developers
could enable the component for additional projects
without modifying the shared template.

The tradeoff is that additional data fields would
need to be maintained and validated.

Before implementing the change, I would rebuild the
website, verify that all project pages still work,
test the existing GitHub component, and enable it
for another project to verify the correct repository
information appears.

![AI Code Review](screenshots/ai-review.png)

## Extra Credit - Project Explorer

The Project Explorer is a small single-page application
that allows visitors to filter projects by category.

The page is defined in `src/explorer.njk`, and the
JavaScript implementation is in `explorer.js`.

The form submit event handler uses
`event.preventDefault()` to prevent a full page reload.

The application sends a POST request using fetch()
to the course endpoint:

https://api.oq-134b.site/validate-inputs

The Content-Type header is application/json.
The submitted data is converted to JSON using
JSON.stringify().

An example request body is:

{"inputs":{"topic":"games"}}

The application checks response.ok and reads the JSON
response. It uses the returned data.inputs.topic value
to filter projects and display matching results.

The application uses the History API and URL query
parameters to support shareable result URLs and browser
Back and Forward navigation.

During local testing, I verified:

- Search and result views work without a full page reload.
- Result URLs work after refreshing and opening a new tab.
- Back and Forward restore the expected view and category.
- Categories without matching projects display a message.
- Failed API requests display an error and a Retry button.
- Retrying after restoring the network works.

Deployed SPA link: TO BE ADDED
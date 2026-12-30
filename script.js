const colorButton = document.querySelector("#colorButton");
const themes = ["", "blue-theme", "pink-theme", "green-theme"];
let themeIndex = 0;

colorButton.addEventListener("click", function () {
    themeIndex = (themeIndex + 1) % themes.length;
    document.body.className = themes[themeIndex];
});

const postsContainer = document.querySelector("#posts");
const apiStatus = document.querySelector("#apiStatus");
const loadPostsButton = document.querySelector("#loadPosts");

async function loadPosts() {
    apiStatus.textContent = "Loading posts...";
    postsContainer.innerHTML = "";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");

        if (!response.ok) {
            throw new Error("Could not fetch posts.");
        }

        const posts = await response.json();

        posts.forEach(function (post) {
            const column = document.createElement("div");
            column.className = "col-md-6 col-lg-4";

            const article = document.createElement("article");
            article.className = "post-card";

            const heading = document.createElement("h3");
            heading.textContent = post.title;

            const paragraph = document.createElement("p");
            paragraph.textContent = post.body;

            article.append(heading, paragraph);
            column.appendChild(article);
            postsContainer.appendChild(column);
        });

        apiStatus.textContent = "Posts loaded successfully.";
    } catch (error) {
        apiStatus.textContent = "Posts could not be loaded. Please check your internet connection and try again.";
        console.error(error);
    }
}

loadPostsButton.addEventListener("click", loadPosts);
loadPosts();

// Task 6: Client-side form validation.
const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const message = document.querySelector("#message");
    const formStatus = document.querySelector("#formStatus");

    const nameError = document.querySelector("#nameError");
    const emailError = document.querySelector("#emailError");
    const messageError = document.querySelector("#messageError");

    const fields = [name, email, message];
    const errorMessages = [nameError, emailError, messageError];

    errorMessages.forEach(function (element) {
        element.textContent = "";
    });

    fields.forEach(function (field) {
        field.classList.remove("is-invalid");
    });

    formStatus.textContent = "";
    let isValid = true;

    if (name.value.trim().length < 2) {
        nameError.textContent = "Please enter at least 2 characters for your name.";
        name.classList.add("is-invalid");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        email.classList.add("is-invalid");
        isValid = false;
    }

    if (message.value.trim().length < 10) {
        messageError.textContent = "Your message should contain at least 10 characters.";
        message.classList.add("is-invalid");
        isValid = false;
    }

    if (isValid) {
        formStatus.textContent = "Thank you! Your form has passed validation.";
        contactForm.reset();
    }
});

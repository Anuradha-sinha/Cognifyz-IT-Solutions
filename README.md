# Cognifyz Technologies – Front-End Development Internship

This project covers all 8 tasks listed in the Cognifyz Front-End Development Internship brief.

## Project structure

- `Level-1-Beginner/` – Task 1: basic HTML page; Task 2: inline CSS
- `Level-2-Intermediate/` – Task 3: responsive design; Task 4: interactive button
- `Level-3-Advanced/` – Task 5: API integration; Task 6: form styling and validation
- `Level-4-Expert/` – Task 7: Bootstrap components; Task 8: Sass preprocessing
- `Final-Integrated-Project/` – Combined website using the completed tasks

## Run the project

1. Extract the ZIP file.
2. Open the folder in Visual Studio Code.
3. For the final website, open `Final-Integrated-Project/index.html` with Live Server.
4. Keep an internet connection for Bootstrap CDN and JSONPlaceholder API data.
5. To view an individual task, open the `index.html` file inside its level folder.

## Sass compilation (Task 8)

Install Sass if it is not already installed:

```bash
npm install -g sass
```

From the `Level-4-Expert` folder, run:

```bash
sass styles.scss styles.css
```

The compiled `styles.css` is already included, so the website can run without compiling Sass again.

## Task checklist

- [x] Task 1 – Basic HTML Page
- [x] Task 2 – Styling with Inline CSS
- [x] Task 3 – Responsive Design
- [x] Task 4 – Interactive Button
- [x] Task 5 – API Integration
- [x] Task 6 – Form Styling and Validation
- [x] Task 7 – Component-Based Styling with Bootstrap
- [x] Task 8 – Introduction to CSS Preprocessing with Sass

## Notes

The contact form performs client-side validation and displays a success message in the browser. It does not send or store submissions on a server. API content is loaded from JSONPlaceholder.

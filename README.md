# Online Quiz Application

A beginner-friendly multiple-choice quiz made with HTML, CSS and JavaScript.

## Features
- Multiple-choice questions
- Next and Previous navigation
- Answer feedback
- Automatic score calculation
- Final result screen
- Restart quiz option
- Responsive layout

## How to run locally
1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or open it in a web browser.
4. Start answering the questions.

No server, database, AWS account, or API key is required.

## Technologies
- HTML
- CSS
- JavaScript

## GitHub Pages deployment
1. Create a GitHub repository named `online-quiz-application`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md`.
3. Open the repository's **Settings**.
4. Select **Pages** from the left menu.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` folder, then save.
7. Wait for GitHub Pages to publish the site. The URL will appear in the Pages section.

## Customizing questions
Open `script.js`. Edit the `questions` array. Each question has:
- `question`: the question text
- `options`: an array of four options
- `answer`: the exact correct option text

This is a frontend learning project. It does not store user accounts or results in a database.

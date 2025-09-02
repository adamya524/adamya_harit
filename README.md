# Vue 3 Portfolio Website

This is a single-page portfolio website built with Vue 3 and styled using Tailwind CSS. The website features a dark theme and includes scrollable sections for Home, About, Projects, Resume, and Contact. 

## Features

- **Sticky Header**: A header that remains fixed at the top while scrolling.
- **Animated Text**: The hero section showcases animated scrolling text highlighting roles such as Developer, Data Scientist, and Engineer.
- **Starry Background**: A dynamic starry background that reacts to mouse movements, creating a parallax effect.
- **Interactive Work Experience Displays**: Work experience section with logos and hover effects revealing additional information.
- **Project Cards**: Individual project displays with animations on hover.
- **Responsive Design**: The layout is fully responsive and adapts to various screen sizes.

## Project Structure

```
vue3-portfolio-website
├── src
│   ├── main.js
│   ├── App.vue
│   ├── components
│   │   ├── Header.vue
│   │   ├── Hero.vue
│   │   ├── About.vue
│   │   ├── Projects.vue
│   │   ├── Resume.vue
│   │   ├── Contact.vue
│   │   ├── StarryBackground.vue
│   │   ├── AnimatedText.vue
│   │   ├── ProjectCard.vue
│   │   └── WorkExperience.vue
│   ├── assets
│   │   └── css
│   │       └── main.css
│   ├── data
│   │   ├── projects.js
│   │   └── experience.js
│   └── utils
│       └── animations.js
├── public
│   ├── index.html
│   └── favicon.ico
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd vue3-portfolio-website
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Run the development server:
   ```
   npm run dev
   ```

## Usage

- Open your browser and go to `http://localhost:3000` to view the portfolio website.
- Explore the different sections and interact with the components.

## License

This project is licensed under the MIT License.
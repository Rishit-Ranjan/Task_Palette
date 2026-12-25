# Task Palette

Task Palette is a focused, browser-based task planner built with React and Vite. It combines a backlog, weekly schedule, daily timeline, and lightweight analytics in one workspace so you can capture tasks quickly and organize them when you are ready.<br/><br/>

<img width="900" height="500" alt="image" src="https://github.com/user-attachments/assets/8896222e-34a0-404a-a87c-7bfcb7e3c815" />


## Features

- Create, edit, complete, pin, delete, and search tasks.
- Keep unscheduled work in a backlog and move tasks to a day on the weekly board.
- View work in Planner mode or use the streamlined Simple mode for quick task capture.
- Switch between Weekly, Calendar, Backlog, and Analytics views.
- Add task details such as descriptions, tags, priority, duration, and subtasks.
- Drag tasks between planning areas and resize or collapse the backlog and timeline panels.
- Customize the font, accent color, and dark mode from Appearance settings.
- Share or copy a text summary of the current task list.
- Persist tasks and preferences in browser `localStorage`; no account or backend is required.

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/Rishit-Ranjan/Task_Palette.git
cd Task_Palette
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal, usually `http://localhost:5173`.

### Production build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run the linter with:

```bash
npm run lint
```

## Project structure

```text
src/
|-- components/       # Planner views, task cards, modal, and navigation
|-- data/             # Initial task data and shared sample content
|-- App.jsx           # Application state and task interactions
|-- App.css           # Component and layout styles
|-- index.css         # Global styles and theme variables
`-- main.jsx          # React application entry point
public/               # Static assets
```

## Data and privacy

Task Palette stores tasks and appearance preferences locally in the browser using `localStorage`. Data is tied to the browser profile and origin where the app is running. Clearing site data or using a different browser/device will remove or hide the saved tasks. The project does not currently include cloud sync, authentication, or a database.

## Contributing

1. Create a feature branch.
2. Make your changes and run `npm run lint` and `npm run build`.
3. Open a pull request with a short explanation of the change.

## License

No license has been specified yet. Add a license file before distributing or reusing the project publicly.

# Cinematic Netflix Clone 🎬

A highly responsive Netflix frontend clone engineered using **React**, **Tailwind CSS**, and **The Movie Database (TMDB) API**.

## Features 🚀
* **Dynamic Header Banner:** Pulls a completely randomized Netflix Original backdrop image on page refresh with smart title fallback and text truncation properties.
* **Sticky Navigation Bar:** A transparent header overlay containing global navigation menus that smoothly transitions to a solid black background upon scroll.
* **Horizontal Category Rows:** Custom-styled scrolling galleries mapping specific genres (Trending, Top Rated, Action, Horror, etc.) complete with fluid hover-scale transitions.
* **Interactive Preview Modal:** Clicking any movie card dims the background layout, extracts official video metadata streams straight from TMDB media servers, and overlays a working YouTube preview window alongside contextual title descriptions and match grids.

## Built With 🛠️
* **React.js** (Hooks, State Management, Custom Lifecycle Effects)
* **Tailwind CSS** (Utility-first styling, Flexbox alignment, Custom transitions)
* **Axios** (Base instance API configuration)
* **TMDB API** (Official movie video data, similar recommendation endpoints)
* **React-YouTube** (Native video player component integration)

## Setup and Installation 💻
1. Clone the repository and navigate inside the folder.
2. Run `npm install` to download dependencies.
3. Paste your TMDB v3 API Key inside `src/requests.js`.
4. Fire up the local environment using `npm start`.

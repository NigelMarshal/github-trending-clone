![What is this](https://media.giphy.com/media/du3J3cXyzhj75IOgvA/giphy.gif)

# GitHub Trending Page Clone

I created a clone of the GitHub Trending page built with React and styled with Tailwind. It consists of two pages which are routed through react router and loading their data with React query and axios. The language filter is a custom dropdown made with react-select and is searchable. Users can view trending repos and developers just like on the GitHub trending page (made-up sample data, see below) and the page is responsive...of course. 

## Technologies used:

- ReactJS 19, built with Vite 8
- Tailwind CSS 3 (Initially I was going to go with Primer but decided to go with Tailwind due to it being light weight and I wanted flexibility with customization. The app did not justify just yet to use a full blown component library)
- React Router 7
- React query (TanStack Query 5)
- Axios 1
- React select 5
- Sass
- Iconify API for icons


## Tell me more details!

https://user-images.githubusercontent.com/11574237/149673693-a16ae038-2b87-4482-8366-ff40748bb009.mp4



Built with Vite, the user can interact with either the developer page or repository page through react router and the lists are fetched with axios. The trending API I used is offline now, so the app loads made-up sample data from `public/sample-data` instead.

I used Tailwind CSS and set a custom theme to match the GitHub colour palette. For data fetching I paired axios with react query as it can handle data fetching, error handling and caching without needing to incorporate state management. I've also used react select for the language filter: users can search for a language, and the page then shows only the repos in that language. The sample data has no spoken languages or dates, and no language for a developer, so those filters of the real page are not here.

![How to use](https://media.giphy.com/media/Wsju5zAb5kcOfxJV9i/giphy.gif)

## How to get this up and running on my machine?

You need Node 20.19+, 22.13+ or 24+ (`npm test` needs 22.22.2+ or 24.15+)

Just clone this repo

`cd` into the cloned folder

run `npm install` to install the necessary packages

and then run `npm start` to boot up local server and open http://localhost:3000 which will load the home page(redirects to /trending)

`npm run build` makes the production version in the `build` folder, `npm run preview` serves it, `npm run lint` checks the code and `npm test` runs the tests

And you're all ready to go!

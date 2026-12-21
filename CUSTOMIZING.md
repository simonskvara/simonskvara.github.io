# Customizing this portfolio

A map of where everything lives in this site and how to change it. The site is a
**React** app (made with Create React App). React is a JavaScript library for building
pages out of reusable pieces called *components*. Node.js is only the tool that runs the
local preview server and builds the final site. You won't write any Node code yourself.

---

## 1. Running the site

Node.js (LTS) is installed on this machine. Open a **new** terminal in this folder (an
already-open terminal won't find `node` yet) and run:

| Command | What it does |
|---|---|
| `npm install` | Downloads the libraries listed in `package.json` into `node_modules/`. Run it once, and again after you change `package.json`. (Already done.) |
| `npm start` | Starts a local preview at <http://localhost:3000>. The page reloads every time you save a file. Stop it with **Ctrl + C**. |
| `npm run build` | Produces the final, optimized website in `build/`. That folder is what you upload to a host. |

"Compiled with warnings" in the terminal is fine. The page still works. A red error
screen in the browser tells you the file and line that broke.

---

## 2. How the project is organized

```
public/
  index.html        Browser-tab title + link-preview text (meta tags)
  favicon.png       The little tab icon
src/
  App.js            List of pages (routes): /, /about, /project, /resume
  style.css         Almost all styling and colors
  Assets/           Every image, icon and the resume PDF
    TechIcons/      SVG logos used on the About page
    Projects/       Screenshots for the project cards
  components/       One file per piece of the page
    Navbar.js       Top menu + logo
    Footer.js       Bottom bar (name, copyright, social links)
    Particle.js     Moving star background
    Home/
      Home.js       Hero (name), the big illustration, "Find me on" links
      Home2.js      "Let me introduce myself" paragraph + avatar
      Type.js       Typewriter text that cycles through job titles
    About/
      AboutCard.js  Bio text, hobbies, quote
      Techstack.js  "Professional Skillset" icon grid
      Toolstack.js  "Tools I use" icon grid
      Github.js     GitHub contribution calendar
    Projects/
      Projects.js   The list of project cards (edit this to add projects)
      ProjectCards.js  How a single card looks (rarely needs changing)
    Resume/
      ResumeNew.js  Shows and downloads the resume PDF
```

---

## 3. Everything that still belongs to the original author

Go through this checklist to remove all of their personal details.

| What | Where |
|---|---|
| Browser-tab title, description, preview image | `public/index.html` (the `<title>` and all `<meta>` tags) |
| Tab icon | Replace `public/favicon.png` (keep the file name or update `index.html`) |
| "Sb." logo top-left | Replace `src/Assets/logo.png` (imported in `src/components/Navbar.js:5`) |
| Name in the hero | `src/components/Home/Home.js:33` |
| Typewriter job titles | `src/components/Home/Type.js:8` (the `strings` list) |
| Intro paragraph | `src/components/Home/Home2.js:16` onward |
| Social links (GitHub/Twitter/LinkedIn/Instagram) | Twice: `src/components/Home/Home.js:64-94` **and** `src/components/Footer.js:26-56` |
| Footer name + "SB" initials | `src/components/Footer.js:17` and `:20` |
| "Blogs" menu link | `src/components/Navbar.js:97` (delete the whole `<Nav.Item>` if you have no blog) |
| Fork/star button in the menu | `src/components/Navbar.js:107` (points at the original repo; delete that `<Nav.Item>` or link your own) |
| Bio, hobbies, quote | `src/components/About/AboutCard.js:11`, `:28`, `:41` |
| GitHub calendar username | `src/components/About/Github.js:18` |
| Projects | `src/components/Projects/Projects.js` (see section 5) |
| Resume PDF | `src/Assets/Soumyajit_Behera.pdf`, imported in `src/components/Resume/ResumeNew.js:5` |
| Unused second resume | `src/Assets/Soumyajit_Behera-BIT_MESRA.pdf` (not used anywhere; delete it) |
| Images | `src/Assets/home-main.svg` (hero illustration), `avatar.svg` (intro), `about.png` (About page), `pre.svg` (loading spinner) |
| README | `README.md`. The original author asks forks to credit them with a link back to their repo, so keep a line like that. |

---

## 4. Icons: the two kinds and how to swap them

The site uses **two different kinds of icons**, and you change them differently.

### A) Icon-font icons from the `react-icons` library

These are the small icons in the menu, footer, social links and buttons. In the code they
look like a tag: `<AiFillGithub />`, `<FaLinkedinIn />`, `<SiSolidity />`.
They're imported at the top of each file, like this:

```js
import { AiFillGithub, AiOutlineTwitter } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
```

**To swap one:**

1. Search for an icon at <https://react-icons.github.io/react-icons/>, e.g. "itch" or
   "artstation".
2. Note its name and its **prefix** (the first 2 letters): `FaItchIo` comes from Font
   Awesome, so the prefix is `fa`; `SiArtstation` is Simple Icons, so `si`.
3. Add it to the import line for that prefix (or add a new import line):
   ```js
   import { FaLinkedinIn, FaItchIo } from "react-icons/fa";
   ```
4. Use it in place of the old one: `<FaItchIo />`.
5. Delete the old name from the import line once nothing uses it. Otherwise you get a
   harmless "defined but never used" warning.

Note: this project has an older `react-icons` (v4.12 installed). The website shows the
newest version, so some icons there (e.g. Bluesky) don't exist here yet. If you get
"export ... was not found", pick a different icon, or run `npm install react-icons@latest`.

Example: replace Twitter with itch.io in the footer (`src/components/Footer.js`):
add `FaItchIo` to the `react-icons/fa` import, change `<AiOutlineTwitter />` to
`<FaItchIo />`, change the `href` above it, and remove `AiOutlineTwitter` from the
`react-icons/ai` import. Do the same in `Home.js`.

### B) Image icons (your own SVG/PNG files)

The skill and tool grids on the About page (`Techstack.js`, `Toolstack.js`) mostly use
**image files** from `src/Assets/TechIcons/`. Each one is two steps: import the file,
then show it with `<img>`.

```js
// 1. at the top of the file
import Unity from "../../Assets/TechIcons/Unity.svg";

// 2. inside the <Row>, one block per skill
<Col xs={4} md={2} className="tech-icons">
  <img src={Unity} alt="Unity" className="tech-icon-images" />
  <div className="tech-icons-text">Unity</div>
</Col>
```

- **To replace an icon with your own art:** drop your file into `src/Assets/TechIcons/`
  and change the `import` path. Or overwrite the existing file but keep its exact name;
  then you don't touch any code.
- **To remove a skill:** delete its `<Col>...</Col>` block *and* its `import` line.
- **To add a skill:** add a new import + a new `<Col>` block as above.
- SVG works best (it stays sharp at any size); PNG works too. Free brand logos in SVG:
  <https://simpleicons.org> or <https://devicon.dev>.
- A few entries use react-icons instead of an image (`<SiSolidity fontSize={"24px"} />`,
  `<FaRust .../>`, `<SiNextdotjs .../>`). Both kinds can live side by side in the grid.

Bugs in the original you'll probably want to fix while you're there:
`Techstack.js:41` labels TypeScript as "Javascript", `:103` has Java's `alt` set to
"haskell", and `:132` has AWS's `alt` set to "Postman".

---

## 5. Adding or changing a project

In `src/components/Projects/Projects.js`:

1. Put a screenshot in `src/Assets/Projects/` (e.g. `mygame.png`, roughly 16:9 so cards
   line up).
2. Import it at the top, next to the others:
   ```js
   import myGame from "../../Assets/Projects/mygame.png";
   ```
3. Copy one existing `<Col md={4} className="project-card"> ... </Col>` block and edit it:
   ```jsx
   <Col md={4} className="project-card">
     <ProjectCard
       imgPath={myGame}
       isBlog={false}
       title="My Game"
       description="What it is, what you did, what it was made with."
       ghLink="https://github.com/you/my-game"
       demoLink="https://you.itch.io/my-game"
     />
   </Col>
   ```
   Leave out `demoLink` and the Demo button disappears.
4. Delete the original author's six blocks and their screenshot imports/files.

The button on each card always shows a GitHub icon. If you'd rather link to e.g. itch.io,
change `<BsGithub />` and the "GitHub" text in `ProjectCards.js`.

---

## 6. Colors and look

- **The main accent purple:** `src/style.css:14`, `--imp-text-color: #c770f0;`. This
  drives every `className="purple"` highlight.
- Many other purples are typed straight into `style.css` (search the file for `#` and
  `rgba(`): navbar hover, buttons, card glows, scrollbar, the menu "fork" button. Use your
  editor's Find & Replace to swap the palette.
- Page background: `--section-background-color` at the top of `style.css` (lines 2-6, a
  dark gradient). Footer background is `.footer` (`style.css:410`), loading screen is
  `#preloader` (`style.css:35`).
- GitHub calendar color: `src/components/About/Github.js:21`.
- Star background (amount, speed, size): `src/components/Particle.js`. Change
  `number.value` (160) for more/fewer stars.
- Loading-screen time: `src/App.js:26` (`1200` = 1.2 seconds).

---

## 7. Adding a whole new page

1. Create `src/components/Games/Games.js` (copy `Projects.js` as a starting point and
   rename the function to `Games`).
2. In `src/App.js`, import it and add a route next to the others (lines 38-42):
   ```js
   import Games from "./components/Games/Games";
   ...
   <Route path="/games" element={<Games />} />
   ```
3. In `src/components/Navbar.js`, copy one `<Nav.Item>` block and point it at `to="/games"`.

---

## 8. Publishing it online

The simplest free options are **Vercel** or **Netlify**. Push this repo to GitHub,
sign in with GitHub, import the repo, and accept the detected "Create React App"
settings (build command `npm run build`, output folder `build`). Each push to `main`
then redeploys automatically. After deploying, update the URLs in the `<meta>` tags in
`public/index.html`.

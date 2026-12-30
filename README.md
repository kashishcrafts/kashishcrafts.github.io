# kashish-portfolio

Live site: [kashishcrafts.github.io](https://kashishcrafts.github.io/)

Portfolio of Kashish Kalim Shaikh, built with React and Vite. It opens with a lens that shows the hidden side of the headline, and a prompt-injection lab that runs in the browser.

## Run it

```
npm install
npm run dev
```

`npm run build` writes the site to `dist/` and prerenders the HTML, so the content is there without JavaScript. Pushing to `main` deploys it.

## Change the content

Everything is in `src/data.js`.

- **Resume:** save it as `public/Kashish-Shaikh-Resume.pdf`. The download buttons appear on the next build.
- **Internships:** edit `experience`, first entry shown in full, and `otherPrograms`. Personal projects stay in `flagship`, `securityWork` and `smallerBuilds`.
- **Screens and videos:** `public/screens/` and `public/videos/` are real captures of the console and the demos. The videos have captions and no sound.

## The console

`public/console/` is a read-only copy of the [ragscan](https://github.com/kashishcrafts/ragscan) console, served at `/console/`. Do not edit it by hand. Export it again from that repo:

```
ragscan scan targets/practice.json --defenses none,filter,spotlight,output,all --disguises all
ragscan export ../kashish-portfolio/public/console --runs 1
```

It holds a scan of the practice bot, which is plain code and not an AI model.

## The demos

`public/demos/` holds one page per project. They are plain HTML and need no server, so they never sleep. `model.js` in each folder has the logic, and the JSON file next to it was exported from the project: the trained churn and fraud models, the MentorAI library, the synthetic patients. Veritas and NetSentinel answer from recorded output. The handbook demo searches by words, while the full project uses embeddings. Each page has its own look.

## The lab

`src/lab/` holds a JavaScript copy of the guards in [ragscan](https://github.com/kashishcrafts/ragscan). `rules_v2.json` and `results.json` are copied from its `bench/` folder, and `heldout.json` holds its test cases. Copy them again when that benchmark changes, so the demo and the published numbers stay in step.

See `DESIGN.md` for colors, type and rules.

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
- **Internships:** edit `experience` (company work) and `otherPrograms`. Personal projects stay in `flagship`, `securityWork` and `smallerBuilds`.
- **Screens:** images in `public/screens/` are real captures of the apps running on sample data.

## The console

`public/console/` is a read-only copy of the [ragscan](https://github.com/kashishcrafts/rag-security-eval) console, served at `/console/`. Do not edit it by hand. Export it again from that repo:

```
ragscan scan targets/practice.json --defenses none,filter,spotlight,output,all --disguises all
ragscan export ../kashish-portfolio/public/console --runs 1
```

It holds a scan of the practice bot, which is plain code and not an AI model.

## The lab

`src/lab/` holds a JavaScript copy of the guards in [rag-security-eval](https://github.com/kashishcrafts/rag-security-eval). `rules_v2.json` and `results.json` are copied from its `bench/` folder, and `heldout.json` holds its test cases. Copy them again when that benchmark changes, so the demo and the published numbers stay in step.

See `DESIGN.md` for colors, type and rules.

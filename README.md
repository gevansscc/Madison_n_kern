# Madison & Kern

An 8-bit, 1960s ad agency trivia game about graphic design, set on Riverside Drive in downtown Windsor, Ontario, home of the St. Clair College Centre for the Arts. Type an answer to each of seven prompts; the rarer it is, the higher your elevator goes.

## Edit the questions

Everything lives in the `questions` folder, one file per topic. On GitHub, open a file, click the pencil, make your change and click **Commit changes**. The live game picks it up within a few minutes.

A question looks like this:

```
## Name a way of binding pages together
- 10: Staple = Stapled, Spiral
- 15: Saddle stitch, Hardcover = Hardback
- 100: Girdle book
```

- `## ` starts a question.
- The number is the score: **10, 15, 30, 60, 85 or 100**. Common answers score low, rare ones high. You can leave a score out.
- Commas separate answers.
- `=` adds other spellings of the same answer. The first one is what players see.
- An answer can't contain a comma or an equals sign.
- For questions about people, add the line `- surnames: yes` so a surname alone is accepted.

You don't need to list capital letters, accents, hyphens, plurals or small typos. The game already allows for those.

**Remove a question:** delete its `## ` line and the lines under it.

**Add a topic:** add a new file to `questions`, then add a line for it in `questions/topics.json`. A topic needs at least 7 questions to be playable on its own.

**Check your work:** open `check.html` on the live site. It lists mistakes with line numbers, lets you try an answer, and links to each file.

Adding, removing or rewording questions reshuffles the daily game, so edit outside class time if students are comparing scores that day.

## Add characters

Characters are SVG files in the `characters` folder. The full design spec, an Illustrator template and upload steps are in [`characters/README.md`](characters/README.md). To test a drawing before adding it, open `characters.html` on the live site.

## Change the sky

The scene follows the player's clock: blue sky by day, red in the early evening, and stars and a moon at night. The hours are at the top of `scene.js`, in 24-hour time:

```
const SKY_HOURS = { day: 7, evening: 17, night: 20 };
```

To see one at any time, add `?sky=day`, `?sky=evening` or `?sky=night` to the game's address.

When you change a `.js` file, raise the `?v=` number on the script lines at the bottom of `index.html`, so returning players get the new version right away.

## Change the music

There is one track for each sky: `day.mp3`, `evening.mp3` and `night.mp3` in the `music` folder. The speaker button turns the music, the sound effects and the moving scene on or off together. They start on, and the music begins at the player's first tap or key press.

To use your own, put an MP3 in that folder and change its file name at the top of `music.js`. Delete that line's `loop` part so the whole file repeats. Only use music you have the right to share. The three tracks included were written for this game.

## Put it online

In the repository, go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save. Keep the empty `.nojekyll` file: without it GitHub may convert the question files and the game can't read them.

## Run it on your computer

Browsers won't load the question files if you double-click `index.html`. In this folder, run `python3 -m http.server`, then open `http://localhost:8000`.

## Files

| File | What it does |
| --- | --- |
| `questions/` | The questions and answers |
| `check.html` | Finds mistakes in the questions |
| `characters/` | The characters, their design spec and a template |
| `characters.html` | Tests a character drawing and shows who is in the game |
| `cast.js` | Reads the character files |
| `bank.js` | Loads questions and matches answers |
| `game.js` | Rules, scoring and screens |
| `scene.js` | The pixel-art tower, Centre for the Arts, Detroit skyline, bridge and river |
| `music.js`, `music/` | The three background tracks and when they play |
| `board.js` | The leaderboard, which only works in the claude.ai version |

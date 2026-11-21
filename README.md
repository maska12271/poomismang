# Poomismäng — hangman quiz

A quiz in the style of hangman, drawn like a school notebook. React + Vite, front-end only.

## Run locally

```
npm install
npm run dev
```

## Edit questions

All questions live in [`src/questions.js`](src/questions.js) — the file explains the three question types
(`choice`, `typed`, `letters`). Game rules (number of body parts, streak length, allowed wrong letters)
are at the top of [`src/game.js`](src/game.js).

## Publish on GitHub Pages

1. Create a repository on GitHub and push this project to the `main` branch.
2. On GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` builds and publishes the site automatically
   (see [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).
   The address will be `https://<username>.github.io/<repository>/`.

## Results / leaderboard

Results are stored in Firebase Firestore (free Spark plan), see [`src/leaderboard.js`](src/leaderboard.js).

- Firebase project config: [`src/firebase.js`](src/firebase.js)
- Security rules: [`firestore.rules`](firestore.rules) — paste into Firebase console → Firestore Database → Rules → Publish
  (anyone can add a valid result and read the leaderboard; a result can only be replaced by a better one
  with the same name; nobody can delete results).
- A player is remembered on their device for 1 hour (cookie, [`src/player.js`](src/player.js)): only their best
  result is kept in the leaderboard.
- To reset the leaderboard, delete the `results` collection in the Firebase console.

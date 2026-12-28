# FIFA Manager

[Open the demo](https://ibrahimkarrouk.github.io/FIFA-Soccer-Management-App/). Choose **Essayer la démo** to manage leagues, clubs, players and fixtures in French.

This React 19 and Redux app runs entirely in the browser. Use fictional details for registration. Refreshing resets accounts and edits. Fixture dates and statuses come from sample data. The league list uses local data if the remote request fails.

## Development

Run `npm ci` and `npm start`. Run `npm test -- --watchAll=false --runInBand` for the test suite.

## Deployment

Run `npm run deploy` to build and publish the static site to the gh-pages branch. GitHub Pages serves the root of that branch. Hash routing keeps navigation under the repository path.

## Screenshots

![Login](screenshot/login.png)

![Dashboard](screenshot/dashboard.png)

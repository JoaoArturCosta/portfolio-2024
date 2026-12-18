# João Costa · AI Product Engineer

A voice-navigable portfolio built with Next.js, React 19 and UI SDK. Use Node 24 and Yarn Classic.

```sh
yarn install --frozen-lockfile
yarn dev
```

Open [localhost:3000](http://localhost:3000). Set SITE_URL at build time to change the share image origin from https://joao-costa.vercel.app. Voice requires a secure context such as localhost or HTTPS and a browser with speech recognition. The keyboard button and the / shortcut open text mode. Escape ends a session.

## How the guide works

Try “show me the planner”, “next project”, “tell me more” and “stop”. Recognition pauses during a spoken reply and resumes afterwards. Switching to typing, closing the guide or hiding the page stops microphone use. Depending on the browser, speech recognition can use a network service. The site has no recording store or chat backend.

For the [five principles](http://localhost:3000/#principles), try “How do you use AI?”, “first principle”, “next principle” and “who decides what gets merged?”. The guide can also go straight to a principle by name or number.

The guide handles navigation commands, then matches questions to curated answers. It loads a 2.2 MB quantized Model2Vec model from mini-semantic-search on first opening. It runs in the browser without an API key. Direct commands and named projects still work if loading fails.

Edit the projects, principles, spoken summaries and timeline in [portfolio.ts](src/content/portfolio.ts). The guide’s other answers and example questions live in [guide.ts](src/lib/guide.ts). Deep links use IDs, such as [the planner](http://localhost:3000/#planner) and [verification](http://localhost:3000/#verification). The workflow diagrams and chart use illustrative data.

## Checks

```sh
yarn test
yarn typecheck
yarn lint
yarn build
```

The tests cover question matching, navigation, microphone lifecycle, keyboard controls and UI SDK actions. To check the audio path manually, use desktop Chrome, allow microphone access, make a request, wait for the spoken reply, then say “next project”. Confirm the microphone indicator goes away on close.

## Assets

The illustrated portrait uses a monochrome image generated from the original portfolio photograph. Canvas draws the halftone and particle effects. Both portrait modes share the same source. Inter and IBM Plex Mono are self-hosted with licences in public/fonts. The [potion-base-8M model](https://huggingface.co/minishlab/potion-base-8M) is distributed by mini-semantic-search under the MIT licence.

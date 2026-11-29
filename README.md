# Open-Weight Model Price Index

[Open the calculator](https://weizyyy.github.io/model-price-index/)

Compare endpoint prices for the 50 most-used eligible open-weight models, ranked by weekly token usage using the same method as [OpenRouter's weekly leaderboard](https://openrouter.ai/rankings?models=open&view=week#leaderboard-table). Embedding models, decision models, and batch variants are excluded. Free variants rank separately, and ranked models without current endpoints retain their rank. The English and Chinese interface shows prices for different output and cache ratios, with filters for quantization, data policy, and throughput.

## Data updates

[GitHub Actions](https://github.com/weizyyy/model-price-index/actions/workflows/pages.yml) schedules the daily refresh for 02:00 UTC. A second run at 02:17 UTC refreshes and deploys the site if no scheduled or manual refresh has completed successfully since 02:00 UTC. Use **Run workflow** on the Actions page to refresh it on demand. Updates use public OpenRouter endpoints and retain the last published snapshot if a fetch or validation fails.

## Local use

Open `dist/index.html` in a browser. To fetch a new snapshot, run `node scripts/refresh.mjs` with Node.js 24 or later. Run `node scripts/refresh.mjs --check` to validate the saved data without contacting OpenRouter.

# Open-Weight Model Price Index

[Open the calculator](https://weizyyy.github.io/model-price-index/)

Compare endpoint prices for the 50 most-used eligible open-weight models, ranked by weekly token usage using the same method as [OpenRouter's weekly leaderboard](https://openrouter.ai/rankings?models=open&view=week#leaderboard-table). Embedding models, decision models, and batch variants are excluded. Free variants rank separately, and ranked models without current endpoints retain their rank. The English and Chinese interface shows prices for different output and cache ratios, with filters for quantization, data policy, and throughput.

## Data updates

[GitHub Actions](https://github.com/weizyyy/model-price-index/actions/workflows/pages.yml) requests the daily refresh at 02:00 UTC. Catch-up runs are scheduled for 02:07, 02:17, 03:37, 06:37, and 12:13 UTC. The independent Cloudflare Worker in [`scheduler/`](scheduler/) dispatches the same workflow at 02:00 and 02:11 UTC. Each automatic run checks the timestamp of the validated snapshot served by GitHub Pages and refreshes data if the site has no snapshot from the current update window, which starts at 02:00 UTC. The Actions run title records the GitHub cron expression or the Cloudflare scheduled timestamp so delays can be checked.

Use **Run workflow** to refresh on demand, or select **Refresh only if the public site has no update since the most recent 02:00 UTC** to apply the same freshness check. Updates use public OpenRouter endpoints and retain the last published snapshot if a fetch or validation fails.

The Cloudflare Worker has no public URL. To deploy changes, run `npx wrangler deploy --config scheduler/wrangler.jsonc` in the Cloudflare account that owns the Worker. To rotate `GITHUB_WORKFLOW_TOKEN`, use a fine-grained GitHub token with **Actions: Read and write** limited to this repository. Save the new value through Cloudflare's encrypted Worker secrets.

## Local use

Open `dist/index.html` in a browser. To fetch a new snapshot, run `node scripts/refresh.mjs` with Node.js 24 or later. Run `node scripts/refresh.mjs --check` to validate the saved data without contacting OpenRouter.

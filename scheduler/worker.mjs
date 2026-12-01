const dispatchUrl = 'https://api.github.com/repos/weizyyy/model-price-index/actions/workflows/pages.yml/dispatches';

export default {
  async scheduled(controller, env) {
    if (!env.GITHUB_WORKFLOW_TOKEN) throw new Error('Set the GITHUB_WORKFLOW_TOKEN secret.');

    const scheduledAt = new Date(controller.scheduledTime).toISOString();
    const response = await fetch(dispatchUrl, {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${env.GITHUB_WORKFLOW_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'model-price-index-scheduler',
        'X-GitHub-Api-Version': '2026-03-10',
      },
      body: JSON.stringify({ ref: 'main', inputs: { if_stale: true, scheduled_at: scheduledAt } }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) throw new Error(`GitHub workflow dispatch failed (HTTP ${response.status}).`);

    const { workflow_run_id: runId } = await response.json();
    console.log(`Dispatched GitHub workflow run ${runId} for ${scheduledAt}.`);
  },
};

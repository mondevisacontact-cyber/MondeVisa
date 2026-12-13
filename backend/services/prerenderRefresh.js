const DEPLOY_HOOK_ENV = 'MONDEVISA_DEPLOY_HOOK_URL';

/** Trigger a fresh build after an admin-only destination mutation. */
export async function triggerPublicPageRegeneration() {
  const hookUrl = process.env[DEPLOY_HOOK_ENV];
  if (!hookUrl) {
    console.warn(`${DEPLOY_HOOK_ENV} is not configured; manually redeploy MondeVisa to refresh prerendered pages.`);
    return false;
  }

  let parsed;
  try {
    parsed = new URL(hookUrl);
  } catch {
    console.error(`${DEPLOY_HOOK_ENV} is invalid; country changes are saved, but a manual redeploy is required.`);
    return false;
  }

  if (parsed.protocol !== 'https:' || parsed.hostname !== 'api.render.com') {
    console.error(`${DEPLOY_HOOK_ENV} must be an HTTPS Render deploy-hook URL; a manual redeploy is required.`);
    return false;
  }

  try {
    const response = await fetch(parsed, { method: 'POST', signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      await response.body?.cancel();
      console.error(`Render prerender refresh request failed with HTTP ${response.status}; a manual redeploy may be required.`);
      return false;
    }
    await response.arrayBuffer();
    console.info('Render accepted a prerender refresh request after a country change.');
    return true;
  } catch (error) {
    console.error(`Render prerender refresh request failed (${error.name || 'network error'}); a manual redeploy may be required.`);
    return false;
  }
}

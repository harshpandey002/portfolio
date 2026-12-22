// Visit counts through PostHog (the shared "Apps & Sites" project) in
// cookieless mode: no cookies and nothing kept in the browser, so no consent
// banner is needed. Pageviews follow route changes on their own. The library
// is loaded after the page, so it adds nothing to the first load.
const HOSTS = ['harshpandey.com', 'www.harshpandey.com'];

let started = false;

export function startAnalytics() {
  if (started || typeof window === 'undefined') return;
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  // Only the live site reports. Local runs and preview deployments stay silent.
  if (!token || !host || !HOSTS.includes(window.location.hostname)) return;
  started = true;
  import('posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(token, {
        api_host: host,
        defaults: '2026-08-30',
        cookieless_mode: 'always',
        person_profiles: 'never',
        autocapture: false,
        disable_session_recording: true,
        disable_surveys: true,
      });
    })
    .catch(() => {
      // Counting visits must never break the page.
    });
}

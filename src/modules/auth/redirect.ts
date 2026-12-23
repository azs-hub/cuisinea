// Only paths of this app are accepted, so a crafted link cannot send the user elsewhere
export function getRedirectPath(redirect: unknown): string {
  return typeof redirect === 'string' && /^\/(?![/\\])/.test(redirect) ? redirect : '/'
}

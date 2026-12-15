import { getHosts, toEnvironmentUrl } from './environment';

// Kept apart from environment.ts, which vite.config.ts also imports: import.meta.env only exists in the app.
export const hosts = getHosts(import.meta.env.VITE_APP_ENV);

export const toLink = (url: string): string => toEnvironmentUrl(url, hosts);

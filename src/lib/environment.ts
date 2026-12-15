const PRODUCTION = {
  website: 'ref.tradetrust.io',
  actions: 'actions.tradetrust.io',
  gallery: 'gallery.tradetrust.io',
};

type Hosts = typeof PRODUCTION;

const DEVELOPMENT: Hosts = {
  website: 'dev.tradetrust.io',
  actions: 'actions.dev.tradetrust.io',
  gallery: 'gallery.dev.tradetrust.io',
};

// netlify.toml sets VITE_APP_ENV to "development" for develop and deploy previews. Anything else is production.
export const getHosts = (appEnv?: string): Hosts => (appEnv === 'development' ? DEVELOPMENT : PRODUCTION);

// The documents are signed, so the link inside each one always names production.
// Both environments serve the same files; only the link shown in the gallery is switched.
export const toEnvironmentUrl = (url: string, hosts: Hosts): string =>
  (Object.keys(PRODUCTION) as (keyof Hosts)[]).reduce(
    (result, name) => result.replace(`https://${PRODUCTION[name]}`, `https://${hosts[name]}`),
    url,
  );

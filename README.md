# TradeTrust Gallery

This repository showcases a collection of TradeTrust-supported documents, including Verifiable Documents and Electronic Transfer Records. Each document features QR codes that link to [ref.tradetrust.io](https://ref.tradetrust.io) for easy verification.

The gallery includes common document types such as Certificate of Origin, Invoice, Electronic Promissory Note, Electronic Bill of Lading, and Warehouse Receipt. Documents are presented in different states (e.g., default, redacted, revoked, expired, operative, inoperative) to demonstrate real-world scenarios.

**Note:** These documents are for demonstration and testing only. They contain placeholder data and should not be used in production or as transaction templates.

## Environments and release flow

| Branch    | Environment | URL                               | Links and CORS point to                          |
| --------- | ----------- | --------------------------------- | ------------------------------------------------ |
| `main`    | Production  | https://gallery.tradetrust.io     | `ref.tradetrust.io`, `actions.tradetrust.io`     |
| `develop` | Development | https://gallery.dev.tradetrust.io | `dev.tradetrust.io`, `actions.dev.tradetrust.io` |

1. Branch from `develop` and open a pull request into `develop`. Its deploy preview uses the development settings.
2. Merging deploys the development environment.
3. To release, open a pull request from `develop` into `main`. Merging deploys production.

`netlify.toml` selects the environment by setting `VITE_APP_ENV`; the hosts are in [src/lib/environment.ts](src/lib/environment.ts). Without that variable, every build is a production build. To run the development settings locally:

```bash
VITE_APP_ENV=development npm run dev
```

Both environments serve the same files from `public/static`. The documents are signed, so the link inside each one always names the production hosts; the gallery switches the link it displays, never the document.

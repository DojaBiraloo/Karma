## Environment setup (Vite)

This frontend uses Vite, so any env vars you want available in the browser must start with `VITE_`.

### Required for checkout

- **`VITE_BACKEND_URL`**: base URL of your backend API (example: `http://localhost:3000`)
- **`VITE_PAYPAL_CLIENT_ID`**: PayPal **sandbox** client id from PayPal Developer Dashboard

### Example

Create a file named `.env.local` in `KarmaClothing/`:

```bash
VITE_BACKEND_URL=http://localhost:3000
VITE_PAYPAL_CLIENT_ID=ASTJmABMrvWbv7UYAz1woz9OSQkRsgoIpXNvTOgwMw4QGyWIT2Vp_HlQGjgkCVcglFtUaBRkta6tp7jw
```

Then restart the dev server (`npm run dev`).



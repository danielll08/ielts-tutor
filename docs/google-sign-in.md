# Google sign-in setup

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create a project (or select an existing one).
2. Configure the **OAuth consent screen**: choose **External**, then enter an app name and a support email.
3. Go to **Credentials** → **Create credentials** → **OAuth client ID**.
4. Choose **Web application** as the application type.
5. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3001`
   - `http://localhost:3000`
6. Create the client and copy its **Client ID**.
7. Add the Client ID to `.env.local`:
   ```
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=<your-client-id>
   ```
8. Rebuild the app so the public environment variable is available.

The server route also accepts a `GOOGLE_CLIENT_ID` environment variable as a fallback.

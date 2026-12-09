# Node.js CI/CD

This dependency-free Node.js server serves JSON at `/` and reports health at `/health`.

## Run locally

Use Node.js 24.

```sh
npm ci
npm test
npm start
```

The server listens on port 3000 by default. Set `PORT` to override it.

## Set up GitHub Actions and Render

1. Push this project to a GitHub repository with a `main` branch.
2. Create a [Render Web Service](https://render.com/docs/web-services) linked to that repo and branch. Select the Node runtime, set the build command to `npm ci`, the start command to `npm start`, and the health check path to `/health`. Turn off Render Auto-Deploy so GitHub Actions controls subsequent deployments.
3. Copy the service's [deploy hook](https://render.com/docs/deploy-hooks). Add it to the GitHub repo under **Settings → Secrets and variables → Actions** as `RENDER_DEPLOY_HOOK_URL`.
4. Push to `main` to run the pipeline. Check **Actions** in GitHub for the test and deploy request results, then check **Events** in Render for the live deployment result.

Pull requests targeting `main` run tests only. Pushes to `main` run tests and request deployment of the tested commit when they pass.

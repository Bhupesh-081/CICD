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

The code is already in **Bhupesh-081/CICD** on GitHub. Render runs the Node.js server. GitHub Actions runs tests on pull requests and pushes to `main`, then asks Render to deploy passing commits pushed to `main`.

### 1. Create the web service in Render

1. Sign in or create an account in the [Render Dashboard](https://dashboard.render.com/).
2. Click **New → Web Service**, then select **Git Provider** and connect your **Bhupesh-081** GitHub account. If GitHub asks which repositories Render can access, choose **Only select repositories** and select **CICD**.
3. Back in Render, select **Bhupesh-081/CICD** and fill in the form:

   | Field | What to enter |
   | --- | --- |
   | Name | `node-cicd` |
   | Branch | `main` |
   | Runtime or Language | **Node** |
   | Root Directory | Leave blank |
   | Build Command | `npm ci` |
   | Start Command | `npm start` |
   | Instance Type | **Free**, if available |
   | Health Check Path | `/health` under **Advanced** |

4. Click **Deploy Web Service**. Render starts the initial deployment. If you missed the health check field, open the service's **Settings → Health Checks** and set it there. [Render Web Service guide](https://render.com/docs/web-services)

### 2. Connect GitHub Actions to Render

1. In Render, open **node-cicd → Settings**. In the **Deploy** section, set **Auto-Deploy** to **Off** so GitHub Actions controls future deployments.
2. In that same section, find **Deploy Hook** and copy the full URL. [Render deploy hook guide](https://render.com/docs/deploy-hooks)
3. Open the repository's [GitHub Actions secrets settings](https://github.com/Bhupesh-081/CICD/settings/secrets/actions) and click **New repository secret**. Enter `RENDER_DEPLOY_HOOK_URL` in **Name**, paste the URL into **Secret**, and click **Add secret**.

### 3. Check that deployment works

1. Open the latest run for `main` in [GitHub Actions](https://github.com/Bhupesh-081/CICD/actions). If **test** passed and **deploy** failed because the secret was missing, click **Re-run jobs → Re-run failed jobs**. A new push to `main` also starts the workflow.
2. In Render, open the service's **Deploys** page and wait for the deployment to show **Live**.
3. Copy the public URL from the Render service page, add `/health` to the end, and open it in your browser. You should see `{"status":"ok"}`.

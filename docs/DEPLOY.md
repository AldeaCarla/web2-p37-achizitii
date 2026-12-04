# Deployment

Serve the app over public HTTPS independently of the student's computer. Hosting is open.
Evaluate costs, persistent storage, import workloads, automated migrations and automated deployment.
Caddy is a candidate if deployment uses a VPS.

Use main as the deployment branch. Run CI on pushes and pull requests.
Require successful checks, security review and student approval before merging.
Deploy automatically after merge to main, apply migrations automatically and preserve data.
Run smoke tests against the public URL after every deployment.
Keep environment files and secrets out of Git.

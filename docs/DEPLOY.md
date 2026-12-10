# Deployment

P37 starts with a Render Free web service and Free PostgreSQL in the same region.
This is a temporary HTTPS demonstration. Availability and login remain unverified
until the first live run. Keep both services on Free with no billing enabled.
Authorize repository publication and deployment before provisioning.

## Release path

1. Open a PR and wait for CI, security review, test review and student approval.
2. Merge one release at a time into main. Wait for its smoke test before the next merge.
3. On main, rerun CI. Request release of the verified SHA through the Render API.
   Turn off Render's automatic Git trigger to avoid duplicate deploys.
4. Configure the Render build to install from the lockfile, generate the Prisma
   client and build Next.js. The Free start command applies the committed
   migrations with a timeout before starting Next.js via `scripts/start-render.sh`. A failure prevents startup.
5. Poll for that deployment to become live. Run `scripts/smoke.sh` against its HTTPS
   origin. Record results for Hello, login, log out, protected API (401 and 200)
   and PostgreSQL readiness. Save the SHA, test run and public URL as evidence.

The runtime and migration roles are separate. Use the private PostgreSQL hostname.
The start process uses the migration credential for schema changes, then removes
it before starting the web process. Free still exposes it at the service
configuration level. Move the migration to pre-deploy once a paid plan is approved.
Only GitHub's production deploy job receives the deployment token and demo login.
Configure `BETTER_AUTH_URL` as the exact HTTPS origin, required `BETTER_AUTH_SECRET`,
runtime `DATABASE_URL` and `MIGRATION_DATABASE_URL` on Render. After the first
migration, run `npm run db:seed-demo` from an authorized operator environment with
the demo secrets. The command creates a dedicated unprivileged user and refuses
an existing address. Public registration and password reset are closed in this milestone.
Configure unique passwords and a required Better Auth secret outside the repository.
Keep runtime secrets out of builds, PR jobs, artifacts, and console output.

### PostgreSQL roles

Provision a schema owner for migrations and a dedicated runtime login. Use the
schema owner for the initial migration and demo provisioning. Grant the runtime
role only the operations below before enabling sign-in. Replace `p37_runtime`
with the actual role name.

```sql
GRANT USAGE ON SCHEMA public TO p37_runtime;
GRANT SELECT ON "User", "Account" TO p37_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON "Session", "LoginLimit" TO p37_runtime;
```

Check the role grants after any schema change. Use the private connection strings
and preserve TLS settings from the database provider. The login budget uses one
transaction for account and global counters. No proxy-supplied IP is needed for
that control. A sustained stream using many accounts can still exhaust the global
budget and delay legitimate logins for the rest of the minute.

## Free limits and expiry

- Web sleeps after 15 minutes without traffic. Cold start can take about one minute.
- Local filesystem changes are ephemeral. One web instance, no persistent disk or
  one-off jobs. Review bandwidth, pipeline minutes and instance hours before tests.
- PostgreSQL has 1 GB of storage and becomes inaccessible 30 days after creation.
  Render allows 14 more days for a paid upgrade, then deletes the database.
- Free PostgreSQL has no managed backup or point-in-time recovery. Record the
  actual creation and expiry dates from the dashboard. For a database created on
  6 December, the 30-day point is around 5 January, before both final milestones.
- Keep bulk imports off the Free demo. Size the database and worker after measuring
  representative volumes, index growth and query latency.

[Render Free limits](https://render.com/docs/free)

## Export and restore before expiry

1. Set an expiry reminder at creation and arrange the next approved destination
   before expiry. Export regularly and take a final export after stopping writes.
2. From an authorized host, restrict external database access to that host for the
   export, use a verified TLS connection and supply credentials through protected
   client configuration. Run `pg_dump --format=custom --no-owner --no-acl --file=p37.dump`
   against the source connection. Keep the dump encrypted outside Git.
3. Restore into an empty PostgreSQL database on the same supported major version.
   Provision the database roles separately. Restore as the migration owner with
   `pg_restore --exit-on-error --single-transaction --no-owner --no-acl --dbname=p37_restore p37.dump`.
   Confirm migration history, expected row counts and a test login before switching.
4. If moving to a new instance, update connection secrets, run the usual deployment
   and verify HTTPS smoke. Remove temporary external access. If upgrading in place,
   export first, enable paid pre-deploy migrations and repeat smoke after changing
   the plan. A code rollback does not roll back database changes.

These steps describe the proposed release and recovery procedure. No restore,
production deploy or availability check has been recorded yet.

## Lab 2 review scope

The milestone exposes sign-in, sign-out, session status and readiness. It sets
roles on the server and checks the session on the protected page and API.
Role-specific operations, reset, OTP, PIN and public streams await their own
features and authorization tests. Test login limits against PostgreSQL and
confirm HSTS and Secure cookie flags on the HTTPS endpoint before release.

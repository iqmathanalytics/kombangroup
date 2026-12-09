This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

```bash
npm install
cp .dev.vars.example .dev.vars
cp .dev.vars.example .env.local   # Next.js local (`npm run dev`)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact email (Resend → BigRock)

Website enquiries (Contact form + KOMBI assistant) are emailed to **`support@kombangroup.com`** via [Resend](https://resend.com). Mail continues to be read in BigRock.

### One-time setup

1. Create a Resend account and API key.
2. In Resend, verify domain **`kombangroup.com`** and add the DKIM / verification records in **Cloudflare DNS**.
3. Keep existing BigRock **MX** / `mail` A records for receiving. Merge SPF into a **single** TXT so both BigRock receive and Resend send are allowed.
4. Set the same env vars in **both** places (never commit the API key):

| Env file | Used by |
|---|---|
| `.env.local` | `npm run dev` / `next start` |
| `.dev.vars` | `npm run preview` (Wrangler) |

```bash
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=support@kombangroup.com
CONTACT_FROM_EMAIL=KOMBAN Consulting <noreply@kombangroup.com>
```

5. For production (`komban-consulting-v2`), set the same secrets:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_TO_EMAIL
npx wrangler secret put CONTACT_FROM_EMAIL
```

Then redeploy with `npm run deploy`.

## Admin panel (training calendar)

Edit Global Training Calendar batches at **`/admin`** without redeploying.

### Setup

1. KV namespaces are bound in `wrangler.jsonc` as `CALENDAR_KV`.
2. Set admin secrets locally (`.env.local` and `.dev.vars`):

```bash
ADMIN_PASSWORD=your-shared-password
ADMIN_SESSION_SECRET=long-random-string
```

3. Production secrets:

```bash
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put ADMIN_SESSION_SECRET
```

4. Open `/admin`, sign in, edit batches, save. The public `/training-calendar` page loads live data from KV via `/api/calendar`.

### Deploy

```bash
npm run deploy
```

Worker: `komban-consulting-v2` (Cloudflare).

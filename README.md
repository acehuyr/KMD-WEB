# KMD Interiors website

The website of KMD Interiors Pvt. Ltd., an interior design and contracting
firm in Mumbai. Built with Next.js 16, React 19 and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

To take the site offline, set the environment variable `SITE_OFFLINE=true`
in Vercel and redeploy. Every page then shows the maintenance page.
`lib/site-status.ts` has the details.

Before committing, run `npm run lint` and `npm run build`.

## Where things are

| Path | What it holds |
|---|---|
| `app/` | Pages, and the server actions behind the two forms |
| `components/` | Page sections and shared parts |
| `content/` | All editable text, photographs and contact details ([guide](content/README.md)) |
| `integrations/` | Setting up form email and the enquiries sheet ([guide](integrations/README.md)) |
| `app/privacy/page.tsx` | The privacy policy. Update it with any change to how personal information is handled |
| `MIGRATION-NOTES.md` | What came from the old site, and what still needs a decision |

The design rules are in `.claude/skills/kmd-interior-design/SKILL.md`.

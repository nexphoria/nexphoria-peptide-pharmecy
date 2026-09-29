# Nexphoria — Funnel & Site Architecture Plan (living doc)

Status: **v0.2 — Decision 1 made (A: telehealth). Waiting on reference site URL and more videos.**
Every new video studied gets a notes file in `./learnings/` and updates this plan.

## Studied so far
| # | Video | Notes |
|---|-------|-------|
| 1 | https://youtu.be/v6DZbjnQqwU | Pending — YouTube blocks automated transcript access; owner to paste transcript |
| 2 | Launching a Telehealth Brand in 2026 (Toves / Lombardi) | `learnings/02-launching-telehealth-2026.md` |

## Decision 1 — Business model ✅ DECIDED: A (compliant telehealth), 2026-09-29
The current site says **"For Research Use Only"** in the layout, banner and legal pages,
while the homepage, intake quiz and stack pages say **"reviewed by a licensed physician
in your state"**, show physician bios and quote patient lab outcomes ("↑53% IGF-1").
That combination is the highest-risk position possible: RUO disclaimers do not cover
human-use and outcome claims, and physician claims require an actual clinician network.

| | A. Compliant telehealth | B. Pure research supplier |
|---|---|---|
| What we sell | Prescribed compounded peptides via licensed clinicians + 503A pharmacy | Research compounds, lab buyers only |
| Funnel | Education → quiz → intake → clinician visit → Rx → subscription → care team | Education → catalog → spec/COA → cart |
| Allowed | Protocols, outcomes framed with clinical data, physicians, labs | Specs, purity, handling; **no** human-use, dosing, outcomes, doctors |
| Exit value | High (acquirable asset) | Low (per the video) |
| Needs | White-label telehealth platform partner, pharmacy, HIPAA stack | High-risk processor, strict copy |

Recommendation from what we've learned: **A**, with the brand's clinical/spec-forward
voice as our differentiator. This changes `CLAUDE.md` ("products are presented as
research compounds"), so it needs the owner's explicit sign-off.

## Decision 2 — Reference site
Owner said "I like this site a lot" — the URL did not come through. Need it to model
layout, flow and feel.

## Funnel architecture (assuming Decision 1 = A)
```
TRAFFIC            Creators/affiliates (primary) · organic content · SEO education hub
                   · TikTok/Meta (secondary, CAC-capped)
   ↓
ATTENTION          Goal-based homepage: "What do you want to work on?"
                   (Weight · Performance/Recovery · Skin & Hair · Longevity · Hormones)
   ↓
EDUCATION          Goal pages + compound science pages (mechanism, research, safety,
                   how it's made & tested, pharmacy + COA) — the "source of truth"
   ↓
QUALIFY            2-minute goal quiz → recommended hero protocol + price
   ↓
CONVERT            Intake (async where allowed; sync + labs for HRT) → clinician review
                   → checkout (subscription default, first-month offer)
   ↓
ACTIVATE           Onboarding: shipping tracker, how-to-use video, care-team intro,
                   first check-in at day 7
   ↓
RETAIN / EXPAND    Care team + progress dashboard + lab re-tests →
                   next-protocol recommendations (cross-sell map below)
   ↓
REFER              Patient referral credit · creator/affiliate portal with tracked links
```

### Cross-sell map (LTV engine)
Weight (GLP-1) → Body recomposition (GH secretagogues) → Skin/Hair (GHK-Cu) →
Longevity (NAD+) → Hormones (with labs). Labs offered at/near cost as the trust entry point.

### Site map (target)
- `/` goal-led homepage · `/goals/[goal]` · `/treatments/[compound]`
- `/quiz` → `/intake` → `/checkout`
- `/how-it-works` · `/our-pharmacy` (sourcing, testing, COAs) · `/clinicians` (real network only)
- `/learn` education hub · `/labs`
- `/account` (orders, refills, progress, care-team messages) · `/partners` (creators/affiliates)

### Metrics to instrument from day one
CAC by channel · quiz→intake→approved→paid conversion · month-1/3/6 retention ·
cross-sell rate · LTV:CAC · refund/decline rate.

## Build phases (incremental, stop-and-summarize after each)
0. Owner decisions 1 & 2; finish studying the video series.
1. Compliance cleanup: remove fabricated physicians/testimonials/outcome claims; one
   consistent positioning across layout, banners, legal.
2. Design system pass to the reference site + locked brand (colors, Roc Grotesk /
   Neue Haas Grotesk, chemical pattern motif).
3. Goal-led homepage + goal pages.
4. Quiz → intake → checkout flow wired to an abstracted provider interface
   (platform partner TBD; payments stay with owner).
5. Treatment/compound pages with pharmacy + COA transparency.
6. Account/retention surfaces + referral/affiliate portal.
7. Performance + analytics pass.

## Phase 1 log (2026-09-29)
Done:
- Site metadata/schema repositioned from "research compounds" to telehealth.
- Removed the "qualified researcher" age gate (eligibility belongs in intake).
- Removed fabricated clinicians (home, about, /about/team, /about/science-advisors),
  fabricated patient testimonials and ratings (home, Wolverine "4.9 · 847 reviews"),
  fabricated researcher reviews (/reviews), and "As seen in" press names.
- Rewrote Wolverine outcome claims into evidence-honest copy.
- Fixed pre-existing build failures (duplicate Footer/footer file, missing FAQ data,
  client-only motion in server pages, event handlers in server homepage, empty blog routes).

Open — must be verified with the platform/pharmacy partner before launch
(currently stated on site as facts): board-certified clinicians, 24–48h review,
503A pharmacy, 50-state coverage, free Foundation bloodwork panel, HSA/FSA eligibility,
cold-chain 48–72h delivery, prices ($189/mo, $249/mo).

Open — compound eligibility: FDA placed several peptides (including BPC-157 and TB-500)
on its compounding "Category 2" list in 2023. Confirm with the pharmacy partner which
compounds can legally be compounded today before any protocol goes live
(Wolverine = BPC-157 + TB-500).

Open — legacy research-use layer still live: /products/*, cart, checkout (RUO banner),
/compare/* (45 pages vs research vendors), /tools, /compounds, /wholesale, /coa,
/guides, and ~1,900 research-voiced articles in src/lib/articles (not built).
Plan: replace with /treatments + /learn in phases 3–5, then remove.

Open — legal entity name is inconsistent: footer says "Nexphoria Health, Inc.",
legal pages say "Nexphoria Research, LLC". Owner to confirm the operating entity.
Open — no HIPAA Notice or Accessibility page exists yet (footer links removed);
HIPAA notice text should come from the telehealth platform partner.

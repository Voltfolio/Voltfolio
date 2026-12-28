# Voltfolio

A money and investing site and app for teens. Expo SDK 58, React Native, TypeScript.

```bash
npm install
npm run web        # run the website locally
npm run web:build  # build the website into dist-web
npm run check      # types, lint, tests
npm run ios        # needs a Mac with Xcode
```

## The website

The site is static, plus two small functions: one checks Gumroad license keys for Pro (`netlify/functions/api.mjs`), the other runs the study chat (`netlify/study.mjs`).

The live site is on Netlify and updates on every push to `main`. Until `netlify/shop.mjs` is filled in, the free part works and Pro says "not on sale yet".

**Sell Pro**

1. On [Gumroad](https://gumroad.com), make a **membership** product, "Voltfolio Pro", at $4.99 monthly and $29.99 yearly. On its Content tab, insert a **License key**.
2. Put the product's address and product ID in `netlify/shop.mjs`. Neither is secret.
3. Buy it yourself while signed in to Gumroad (sellers aren't charged on their own products), then unlock Pro with the key. Check Manage subscription.
4. Push to `main`.

Good to know: refunded, disputed and ended memberships stop working by themselves, and a cancelled one runs to the end of the paid time. A buyer who loses the key can find it in their Gumroad receipt or library. Keys can be shared: disable a leaked one from the sale on Gumroad. If you change a price on Gumroad, change it in `netlify/shop.mjs` too. Lesson text ships with the site, so a determined person could dig out Pro content. Website and phone app subscriptions are separate.

**Study chat (Pro, website only)**

`netlify/study.mjs` answers through Netlify's AI Gateway, so there is no AI key to manage: it uses the Netlify account's credits. **On Netlify's free plan, running out of credits takes the whole site offline**, so limits are counted before each question: 25 a day for each member and 1,200 a month for the site. After moving to a paid Netlify plan, raise the second one with the `STUDY_MONTHLY_LIMIT` environment variable. Chats aren't saved. Read "Report this answer" emails and adjust the rules at the top of the file.

## Launch checklist (App Store)

1. **Join the Apple Developer Program** ($99 a year, must be 18+ or enrolled by a parent or company). A company account is the safer choice: see "Review risk".
2. **Check the name.** Search the App Store and the trademark database for "Voltfolio". To rename it, change `app.json`, `src/lib/config.ts`, `store/`, `site/` and the "Voltfolio" text in `src/app`.
3. **Host `site/`** (GitHub Pages works). Fill in your name, email and the date first.
4. **Fill in `src/lib/config.ts`** and the bundle ID in `app.json`. Run `npm run preflight` until it says "Ready to build."
5. **Create the app and both subscriptions** in App Store Connect using `store/listing.md`. Sign the Paid Apps agreement and add bank and tax details, or prices won't load.
6. **Build:** `npm i -g eas-cli && eas login && eas init`, then `npm run release:ios`. EAS builds in the cloud, so no Mac is needed, and sends the build to TestFlight.
7. **Test on a real iPhone** through TestFlight: buy, restore, cancel, airplane mode, large text, VoiceOver.
8. **Upload** `store/screenshots`, paste the review notes, submit.

## Review risk

Apple's guideline 3.2.1(viii) says apps used for trading or investing should come from the licensed institution providing the service. Voltfolio provides no such service, and the review notes say so. A reviewer could still ask, and a company account helps. Don't add real tickers, broker links or live prices without rethinking this.

## Keep it current

These facts change: IRA limits and the child investment income threshold (yearly), youth work rules, Trump Account rules, broker margin rules (phase-in ends October 2027), SPIVA numbers (yearly). They're in `src/data/courses.ts`, with links in `src/data/sources.ts`. Have someone qualified read the lessons before launch.

## Where things are

| Path | What |
|---|---|
| `src/data` | Courses, quizzes, glossary, scam messages, market history |
| `src/app` | Screens |
| `src/lib/sim.ts` | Practice market and order logic |
| `src/lib/purchases.tsx` | Subscriptions, through StoreKit and Play Billing |
| `scripts/shots.mjs` | Clicks through the app, checks for errors, makes store screenshots |

Subscription status is checked on the device with the store. For the phone apps there's no server to verify receipts, which is fine at this size.

Historical returns: Aswath Damodaran, NYU Stern, compiled by DataHub (CC BY 4.0). Fonts: Chakra Petch and Sora (SIL Open Font License).

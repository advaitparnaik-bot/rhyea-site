# rhyea-site

The marketing website for rhyea.com — lists all Rhyea apps and their individual pages.

---

## ✏️ How to edit the site

**You only ever need to touch one file: `src/apps.js`**

Open it and you'll find each app listed as a block of text. Edit the words, save, push to GitHub — the site updates automatically.

### To edit an existing app
Find the app in `src/apps.js` and change whatever text you want. The fields are clearly labelled.

### To add a new app
Copy this block and paste it at the bottom of the array in `src/apps.js`:

```js
{
  slug: "your-app-name",           // becomes rhyea.com/apps/your-app-name
  name: "App Name",
  tagline: "One line description",
  icon: "🚀",                      // any emoji
  status: "coming-soon",           // "live" or "coming-soon" or "hidden"
  appUrl: "https://yourapp.rhyea.com",

  installOptions: [
    { type: "pwa",     label: "Web App (PWA)",  status: "coming-soon", url: "" },
    { type: "android", label: "Android App",    status: "coming-soon", url: "" },
    { type: "ios",     label: "iOS App",         status: "coming-soon", url: "" },
  ],

  description: `Write your full description here.
  
You can use blank lines to separate paragraphs.`,

  shortDescription: "One or two sentences for the homepage card.",

  features: [
    { icon: "⭐", name: "Feature Name", description: "What this feature does." },
    { icon: "⭐", name: "Feature Name", description: "What this feature does." },
  ],

  howItWorks: [
    { step: 1, title: "Step title", description: "What happens in this step." },
    { step: 2, title: "Step title", description: "What happens in this step." },
  ],
},
```

### To hide an app (without deleting it)
Set `status: "hidden"` — it disappears from the site but stays in the file.

---

## 🚀 Deploying to Cloudflare Pages

1. Push this repo to GitHub
2. In Cloudflare Pages → Create a project → Connect your GitHub repo
3. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add `rhyea.com` as a custom domain in the Pages project settings
5. Every time you push to GitHub, the site rebuilds automatically

---

## 🛠️ Running locally (optional)

```bash
npm install
npm run dev
```

Then open http://localhost:5173

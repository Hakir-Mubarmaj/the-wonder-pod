# 🌟 The Wonder Pod — Kids Game Arcade

A bright, ad-free, storybook-themed kids arcade website by **[@Hakir-Mubarmaj](https://github.com/Hakir-Mubarmaj)**, built for **GitHub Pages** (online browser play via Pygbag) + **GitHub Releases** (offline PC downloads).

- **GitHub Profile:** https://github.com/Hakir-Mubarmaj
- **Repository:** `https://github.com/Hakir-Mubarmaj/the-wonder-pod`
- **Live Website (after enabling Pages):** `https://hakir-mubarmaj.github.io/the-wonder-pod/`

## 📁 Folder Structure

```text
the-wonder-pod/
├── .nojekyll                      # Serves all files directly on GitHub Pages
├── index.html                     # Main website page ("The Wonder Pod")
├── 404.html                       # Cute lost-frog 404 page
├── manifest.webmanifest           # High-res PWA / home-screen app icons
├── README.md                      # Deployment & update guide
├── assets/
│   ├── css/
│   │   └── style.css              # Storybook kids theme & animations
│   ├── js/
│   │   ├── games-config.js        # Central config (Hakir-Mubarmaj / the-wonder-pod)
│   │   └── app.js                 # EN/BN switcher, filters, SFX chimes, modal & stickers
│   └── img/
│       ├── logo-wonder-pod.svg    # Vector logo (infinite resolution)
│       ├── logo-wonder-pod.png    # 1024×1024 HD PNG logo
│       ├── icon-512.png           # 512×512 HD icon
│       ├── icon-192.png           # 192×192 icon
│       ├── apple-touch-icon.png   # 180×180 iOS icon
│       ├── favicon-64.png         # 64×64 PNG favicon
│       ├── favicon.ico            # Multi-size ICO (16/32/48/64)
│       ├── og-wonder-pod.png      # 1200×630 HD social share preview banner
│       ├── *-banner.png           # 4 custom 800×460 game posters
│       ├── *-icon.png             # 4 game icons (192×192)
│       └── hero-*.png             # 4 real game mascot sprites
└── games/
    ├── ocean-frenzy/              # Put Ocean Frenzy's build/web/* files here
    ├── garden-frog/               # Put Garden Frog Hopper's build/web/* files here
    ├── rainbow-caterpillar/       # Put Rainbow Caterpillar's build/web/* files here
    └── sky-chomp/                 # Put Sky Chomp's build/web/* files here
```

## 🚀 Quick Launch on GitHub

1. **Create Repository:** Go to https://github.com/new and create a **Public** repo named **`the-wonder-pod`** (Note: GitHub automatically turns spaces in `the wonder pod` into `the-wonder-pod`).
2. **Upload Files:** Upload everything **inside** the `the-wonder-pod/` folder so `.nojekyll`, `index.html`, `404.html`, `manifest.webmanifest`, `assets/`, and `games/` sit directly at the root of the repo.
3. **Turn On GitHub Pages:** Open **Settings → Pages → Build and deployment**, choose **Deploy from a branch** → `main` → `/ (root)` → **Save**.
4. **Upload PC Zips to Releases:** In **Releases → Draft a new release**, publish each original PC zip using the matching tag:
   - `ocean-frenzy-v1.0` → `OceanFrenzy_PC_Repack.zip`
   - `garden-frog-v1.1` → `GardenFrogHopper_PC_v1.1_VoiceEdition.zip`
   - `rainbow-caterpillar-v1.0` → `RainbowCaterpillar_PC_v1.0.zip`
   - `sky-chomp-v1.0` → `SkyChomp_PC_v1.0.zip`
5. **Add Web Games (Pygbag Builds):** Copy everything inside each game's `build/web/` folder into the matching `games/<slug>/` folder, then switch that game's `status: "soon"` to `status: "live"` in `assets/js/games-config.js`.

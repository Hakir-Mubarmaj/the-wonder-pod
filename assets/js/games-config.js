/**
 * ============================================================================
 *  THE WONDER POD — CENTRAL WEBSITE & GAME CONFIGURATION
 * ============================================================================
 *  Edit ONLY this file to:
 *   1. Put your GitHub username and repository name.
 *   2. Switch each game's status from "soon" to "live" after uploading its
 *      Pygbag build/web/ files inside games/<folder>/ .
 *   3. Update GitHub Release download filenames for PC versions (.exe / .zip).
 * ============================================================================
 */

window.ARCADE_CONFIG = {
  // Change these two lines to YOUR real GitHub username & repository name!
  siteName: "The Wonder Pod",
  githubUsername: "Hakir-Mubarmaj",
  githubRepo: "the-wonder-pod",

  // Default website language: "en" (English) or "bn" (Bangla)
  defaultLang: "en",

  // Set to true once your GitHub repository is live
  showGithubFooterLink: true,

  // Games shown on the main arcade shelf
  games: [
    {
      id: "ocean-frenzy",
      world: "ocean",
      status: "live", // Change to "live" after uploading build/web/ into games/ocean-frenzy/
      onlineUrl: "games/ocean-frenzy/",
      releaseTag: "ocean-frenzy-v1.0",
      releaseFile: "OceanFrenzy_PC_Repack.zip",
      // Optional override: if set, this exact URL is used instead of building from githubUsername/repo
      pcDownloadUrl: "",
      icon: "assets/img/ocean-frenzy-icon.png",
      banner: "assets/img/ocean-frenzy-banner.png",
      theme: {
        primary: "#0EA5E9",
        primaryDark: "#0369A1",
        soft: "#E0F7FF",
        accent: "#FFD166",
      },
      age: { en: "Ages 5+", bn: "বয়স ৫+" },
      difficulty: 2, // 1=Easy, 2=Fun, 3=Exciting
      sticker: {
        icon: "🐠",
        en: "Ocean Explorer",
        bn: "সমুদ্র অভিযাত্রী",
      },
      en: {
        badge: "OCEAN WORLD",
        title: "Ocean Frenzy: Deep Bite",
        tagline: "Chomp tiny fish, dodge puffy spikes & rule 5 coral reefs!",
        description:
          "Dive into bright underwater reefs as a hungry little fish! Munch smaller fish to grow through 3 sizes, pop giant clam pearls, trigger 2x–4x Frenzy combos, and steer clear of spiky pufferfish, jellyfish, and boss sharks.",
        controls: [
          { key: "Mouse / Arrows", label: "Swim smoothly in any direction" },
          { key: "Space / Click", label: "Speed dash & chomp bursts" },
          { key: "P / Esc", label: "Pause & take a breather" },
          { key: "M", label: "Mute or unmute ocean sounds" },
        ],
        highlights: [
          "5 colorful ocean biomes & Endless Survival",
          "Giant clam pearls & golden bonus fish",
          "3-stage fish growth & Frenzy combo meter",
        ],
      },
      bn: {
        badge: "সমুদ্র জগৎ",
        title: "ওশান ফ্রেঞ্জি: ডিপ বাইট",
        tagline: "ছোট মাছ খাও, বড় হও আর ৫টি রঙিন সাগর জয় করো!",
        description:
          "ছোট্ট এক ক্ষুধার্ত মাছ হয়ে নেমে পড়ো রঙিন প্রবাল সাগরে! ছোট মাছ খেয়ে ৩ ধাপে বড় হও, ঝিনুকের মুক্তা ধরো, ফ্রেঞ্জি কম্বো জিতে নাও আর কাঁটাযুক্ত পাফারফিশ, জেলিফিশ ও শার্ক থেকে সাবধানে সরে থাকো।",
        controls: [
          { key: "মাউস / অ্যারো", label: "যেকোনো দিকে সাঁতার কাটো" },
          { key: "স্পেস / ক্লিক", label: "দ্রুত ড্যাশ করে মাছ ধরো" },
          { key: "P / Esc", label: "গেম বিরতি দাও" },
          { key: "M", label: "সাউন্ড চালু বা বন্ধ করো" },
        ],
        highlights: [
          "৫টি রঙিন সমুদ্র লেভেল ও এন্ডলেস মোড",
          "ঝিনুকের মুক্তা ও সোনালি বোনাস মাছ",
          "৩ ধাপে বড় হওয়া ও ২x–৪x কম্বো",
        ],
      },
    },
    {
      id: "garden-frog",
      world: "pond",
      status: "live", // Change to "live" after uploading build/web/ into games/garden-frog/
      onlineUrl: "games/garden-frog/",
      releaseTag: "garden-frog-v1.1",
      releaseFile: "GardenFrogHopper_PC_v1.1_VoiceEdition.zip",
      pcDownloadUrl: "",
      icon: "assets/img/garden-frog-icon.png",
      banner: "assets/img/garden-frog-banner.png",
      theme: {
        primary: "#22C55E",
        primaryDark: "#15803D",
        soft: "#E7FCEB",
        accent: "#F472B6",
      },
      age: { en: "Ages 4+", bn: "বয়স ৪+" },
      difficulty: 2,
      sticker: {
        icon: "🐸",
        en: "Frog Friend",
        bn: "ব্যাঙ বন্ধু",
      },
      en: {
        badge: "POND • BANGLA & EN VOICE",
        title: "Garden Frog Hopper",
        tagline: "Hop logs, ride river turtles & hear our frog talk!",
        description:
          "Help our cheerful talking garden frog cross country lanes, ride floating logs and diving turtles, snap glowing flies with its tongue, and reach the blooming pink lotus pads—featuring 68 playful Bangla & English voice lines!",
        controls: [
          { key: "Arrows / WASD / Click", label: "Hop one lane forward, back, or sideways" },
          { key: "Space", label: "Super Hop (when power-up is active)" },
          { key: "L", label: "Switch frog voice: Bangla ↔ English" },
          { key: "B", label: "Turn optional subtitle bubble ON/OFF" },
        ],
        highlights: [
          "PC Voice Edition: 34 Bangla + 34 English lines",
          "5 sunny & firefly-lit ponds + Endless River",
          "Lily Shield, Snail Slow & Super Hop boosts",
        ],
      },
      bn: {
        badge: "পুকুর • বাংলা ও ইংরেজি ভয়েস",
        title: "গার্ডেন ফ্রগ হপার",
        tagline: "লাফিয়ে পদ্মপাতায় যাও, আর আমাদের ব্যাঙের মজার কথা শোনো!",
        description:
          "আমাদের কথা-বলা মিষ্টি ব্যাঙটিকে রাস্তা পার হতে সাহায্য করো, ভাসমান গাছের গুঁড়ি ও কচ্ছপের পিঠে চড়ে নদী পেরোও, জিভ দিয়ে সোনালি মাছি ধরো আর পৌঁছে যাও পদ্মপাতায়—সাথে আছে ৬৮টি মজার বাংলা ও ইংরেজি ভয়েস!",
        controls: [
          { key: "অ্যারো / WASD / ক্লিক", label: "সামনে, পেছনে বা পাশে লাফ দাও" },
          { key: "স্পেস", label: "সুপার হপ (পাওয়ার-আপ থাকলে)" },
          { key: "L", label: "ভয়েস বদলাও: বাংলা ↔ ইংরেজি" },
          { key: "B", label: "সাবটাইটেল বাবল চালু/বন্ধ করো" },
        ],
        highlights: [
          "ভয়েস এডিশন: ৩৪টি বাংলা + ৩৪টি ইংরেজি ডায়ালগ",
          "৫টি সুন্দর পুকুর ও এন্ডলেস নদী মোড",
          "লিলি শিল্ড, স্লো-মো ও সুপার হপ পাওয়ার-আপ",
        ],
      },
    },
    {
      id: "rainbow-caterpillar",
      world: "garden",
      status: "soon", // Change to "live" after uploading build/web/ into games/rainbow-caterpillar/
      onlineUrl: "games/rainbow-caterpillar/",
      releaseTag: "rainbow-caterpillar-v1.0",
      releaseFile: "RainbowCaterpillar_PC_v1.0.zip",
      pcDownloadUrl: "",
      icon: "assets/img/rainbow-caterpillar-icon.png",
      banner: "assets/img/rainbow-caterpillar-banner.png",
      theme: {
        primary: "#FF6B6B",
        primaryDark: "#C92A2A",
        soft: "#FFF0F0",
        accent: "#FFD43B",
      },
      age: { en: "Ages 4+", bn: "বয়স ৪+" },
      difficulty: 1,
      sticker: {
        icon: "🐛",
        en: "Berry Muncher",
        bn: "ফলপ্রেমী",
      },
      en: {
        badge: "GARDEN WORLD",
        title: "Rainbow Caterpillar",
        tagline: "Munch juicy fruits & grow a shimmering rainbow tail!",
        description:
          "Guide an adorable smiling caterpillar through 5 sunlit gardens! Chomping apples, strawberries, blueberries, bananas, watermelons, and Golden Mangoes grows a sparkling rainbow tail with magnet, shield, and star power-ups.",
        controls: [
          { key: "Arrows / WASD / Mouse", label: "Steer your rainbow caterpillar smoothly" },
          { key: "P / Esc", label: "Pause the garden feast" },
          { key: "M", label: "Mute or unmute crunchy chomp sounds" },
          { key: "F11", label: "Fullscreen play (on PC version)" },
        ],
        highlights: [
          "6 tasty fruits including Golden Mangoes",
          "Cute live cartoon faces as you chomp",
          "Fruit Magnet, Leaf Shield & Rainbow Star",
        ],
      },
      bn: {
        badge: "বাগান জগৎ",
        title: "রেইনবো ক্যাটারপিলার",
        tagline: "মিষ্টি ফল খাও আর ঝলমলে রংধনু লেজ বড় করো!",
        description:
          "রোদ-ঝলমলে ৫টি বাগানে ঘুরিয়ে নিয়ে যাও হাসিখুশি শুঁয়োপোকাটিকে! আপেল, স্ট্রবেরি, ব্লুবেরি, কলা, তরমুজ আর সোনালি আম খেয়ে বড় করো রংধনু লেজ—সাথে থাকছে ফ্রুট ম্যাগনেট, লিফ শিল্ড ও রেইনবো স্টার!",
        controls: [
          { key: "অ্যারো / WASD / মাউস", label: "মসৃণভাবে শুঁয়োপোকা চালাও" },
          { key: "P / Esc", label: "গেম বিরতি দাও" },
          { key: "M", label: "খাবার চিবোনোর সাউন্ড চালু/বন্ধ" },
          { key: "F11", label: "ফুলস্ক্রিন মোড (পিসি ভার্সনে)" },
        ],
        highlights: [
          "সোনালি আমসহ ৬ রকমের সুস্বাদু ফল",
          "খেতে খেতে মজার কার্টুন মুখের অভিব্যক্তি",
          "ম্যাগনেট, লিফ শিল্ড ও রেইনবো স্টার",
        ],
      },
    },
    {
      id: "sky-chomp",
      world: "sky",
      status: "soon", // Change to "live" after uploading build/web/ into games/sky-chomp/
      onlineUrl: "games/sky-chomp/",
      releaseTag: "sky-chomp-v1.0",
      releaseFile: "SkyChomp_PC_v1.0.zip",
      pcDownloadUrl: "",
      icon: "assets/img/sky-chomp-icon.png",
      banner: "assets/img/sky-chomp-banner.png",
      theme: {
        primary: "#8B5CF6",
        primaryDark: "#5B21B6",
        soft: "#F3EEFF",
        accent: "#FBBF24",
      },
      age: { en: "Ages 5+", bn: "বয়স ৫+" },
      difficulty: 3,
      sticker: {
        icon: "🐉",
        en: "Sky Flyer",
        bn: "আকাশের উড়ুক্কু",
      },
      en: {
        badge: "SKY KINGDOM",
        title: "Sky Chomp: Winged Feast",
        tagline: "Soar as a baby sky dragon above fluffy clouds!",
        description:
          "Take flight across 5 magical sky kingdoms! Play as a cheerful baby dragon munching glowing fireflies, monarch butterflies, birds, and golden cloud berries while dodging spiky hornets, thunderclouds, and giant golden eagles.",
        controls: [
          { key: "Mouse / Arrows", label: "Glide and swoop across the clouds" },
          { key: "Space / Click", label: "Wing dash burst to snatch treats" },
          { key: "P / Esc", label: "Pause mid-flight" },
          { key: "M", label: "Mute or unmute sky audio" },
        ],
        highlights: [
          "5 dreamy sky kingdoms & Endless flight",
          "Golden sunbirds & cloud berry treasures",
          "Dodge hornets, thunderclouds & eagles",
        ],
      },
      bn: {
        badge: "আকাশ রাজ্য",
        title: "স্কাই চম্প: উইংড ফিস্ট",
        tagline: "ছোট্ট আকাশ-ড্রাগন হয়ে মেঘের রাজ্যে উড়ে বেড়াও!",
        description:
          "৫টি স্বপ্নের আকাশ রাজ্যে ডানা মেলো! মিষ্টি ছোট্ট ড্রাগন হয়ে জোনাকি, প্রজাপতি, পাখি আর সোনালি মেঘ-বেরি খাও—আর সাবধানে এড়িয়ে চলো কাঁটাযুক্ত ভীমরুল, বজ্রমেঘ ও বিশাল সোনালি ঈগল!",
        controls: [
          { key: "মাউস / অ্যারো", label: "মেঘের মাঝে সহজে উড়ে বেড়াও" },
          { key: "স্পেস / ক্লিক", label: "ডানা ঝাপটে দ্রুত ধরো" },
          { key: "P / Esc", label: "আকাশে বিরতি দাও" },
          { key: "M", label: "সাউন্ড চালু বা বন্ধ করো" },
        ],
        highlights: [
          "৫টি স্বপ্নময় আকাশ রাজ্য ও এন্ডলেস মোড",
          "সোনালি সানবার্ড ও মেঘ-বেরি উপহার",
          "ভীমরুল, বজ্রমেঘ ও ঈগল এড়ানোর মজা",
        ],
      },
    },
  ],
};

/** Build the PC download link from GitHub Releases (or use an explicit override). */
window.getGameDownloadUrl = function (game) {
  if (game.pcDownloadUrl && game.pcDownloadUrl.trim() !== "") {
    return game.pcDownloadUrl.trim();
  }
  const user = (window.ARCADE_CONFIG.githubUsername || "").trim();
  const repo = (window.ARCADE_CONFIG.githubRepo || "").trim();
  if (!user || !repo) {
    return "#setup-releases-link";
  }
  return `https://github.com/${encodeURIComponent(user)}/${encodeURIComponent(repo)}/releases/download/${encodeURIComponent(game.releaseTag)}/${encodeURIComponent(game.releaseFile)}`;
};

window.getRepoUrl = function () {
  const user = (window.ARCADE_CONFIG.githubUsername || "").trim();
  const repo = (window.ARCADE_CONFIG.githubRepo || "").trim();
  if (!user || !repo) {
    return "";
  }
  return `https://github.com/${encodeURIComponent(user)}/${encodeURIComponent(repo)}`;
};

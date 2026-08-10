// ─────────────────────────────────────────────────────────────────────────
// EDIT THIS FILE to personalize the entire site. Nothing personal is
// hardcoded in components — they all read from `birthdayConfig` below.
// ─────────────────────────────────────────────────────────────────────────

export interface Memory {
  id: string;
  title: string;
  date: string;
  image: string;
  description: string;
  video?: string;
}

export interface VideoMemory {
  id: string;
  title: string;
  thumbnail: string;
  video: string;
}

export interface Photo {
  id: string;
  image: string;
  caption: string;
}

export interface Reason {
  id: string;
  title: string;
  detail: string;
}

export const birthdayConfig = {
  // ── People ────────────────────────────────────────────────────────────
  herName: "[HER_NAME]",
  yourName: "[YOUR_NAME]",

  // ── The date this all counts down to (YYYY-MM-DD) ───────────────────────
  birthday: "[YYYY-MM-DD]",

  // ── Core images ──────────────────────────────────────────────────────
  profileImage: "/assets/photos/profile.jpg",
  heroImage: "/assets/photos/hero.jpg",
  birthdayMessageImage: "/assets/photos/birthday-bg.jpg",

  // ── Hero section ─────────────────────────────────────────────────────
  heroTagline: "My Favorite Person • My Favorite Story • My Favorite Human ❤️",

  // ── Background music ─────────────────────────────────────────────────
  music: "/assets/music/background.mp3",

  // ── Birthday message section ─────────────────────────────────────────
  birthdayMessage: {
    eyebrow: "Today isn't just about celebrating the day you were born.",
    paragraphs: [
      "[BIRTHDAY_MESSAGE_PARAGRAPH_1]",
      "[BIRTHDAY_MESSAGE_PARAGRAPH_2]",
      "[BIRTHDAY_MESSAGE_PARAGRAPH_3]",
    ],
    closingLine1: "I'm grateful that somehow, in this huge world, our paths crossed.",
    closingLine2: "I hope I get to make many more memories with you.",
  },

  // ── Love letter ──────────────────────────────────────────────────────
  loveLetter: {
    salutation: "Dear [HER_NAME],",
    paragraphs: [
      "[LOVE_LETTER_PARAGRAPH_1]",
      "[LOVE_LETTER_PARAGRAPH_2]",
      "[LOVE_LETTER_PARAGRAPH_3]",
      "[LOVE_LETTER_PARAGRAPH_4]",
    ],
    signOff: "Always yours,",
  },

  // ── Reasons I keep falling for you ───────────────────────────────────
  reasons: [
    { id: "r1", title: "Your smile", detail: "[REASON_DETAIL_1]" },
    { id: "r2", title: "Your kindness", detail: "[REASON_DETAIL_2]" },
    { id: "r3", title: "Your laugh", detail: "[REASON_DETAIL_3]" },
    { id: "r4", title: "The way you care", detail: "[REASON_DETAIL_4]" },
    { id: "r5", title: "Your little habits", detail: "[REASON_DETAIL_5]" },
    { id: "r6", title: "The way you make ordinary days special", detail: "[REASON_DETAIL_6]" },
    { id: "r7", title: "The way you understand me", detail: "[REASON_DETAIL_7]" },
    { id: "r8", title: "Simply... you", detail: "[REASON_DETAIL_8]" },
  ] as Reason[],

  // ── Our Story: memory cards ──────────────────────────────────────────
  memories: [
    {
      id: "m1",
      title: "How We Met",
      date: "[DATE]",
      image: "/assets/photos/photo-01.jpg",
      description: "[MEMORY_DESCRIPTION_HOW_WE_MET]",
    },
    {
      id: "m2",
      title: "First Memory",
      date: "[DATE]",
      image: "/assets/photos/photo-02.jpg",
      description: "[MEMORY_DESCRIPTION_FIRST_MEMORY]",
    },
    {
      id: "m3",
      title: "First Photo",
      date: "[DATE]",
      image: "/assets/photos/photo-03.jpg",
      description: "[MEMORY_DESCRIPTION_FIRST_PHOTO]",
    },
    {
      id: "m4",
      title: "Favorite Moment",
      date: "[DATE]",
      image: "/assets/photos/photo-04.jpg",
      description: "[MEMORY_DESCRIPTION_FAVORITE_MOMENT]",
    },
    {
      id: "m5",
      title: "Funniest Moment",
      date: "[DATE]",
      image: "/assets/photos/photo-05.jpg",
      description: "[MEMORY_DESCRIPTION_FUNNIEST_MOMENT]",
    },
    {
      id: "m6",
      title: "Best Adventure",
      date: "[DATE]",
      image: "/assets/photos/photo-06.jpg",
      description: "[MEMORY_DESCRIPTION_BEST_ADVENTURE]",
    },
    {
      id: "m7",
      title: "The Little Things",
      date: "[DATE]",
      image: "/assets/photos/photo-07.jpg",
      description: "[MEMORY_DESCRIPTION_LITTLE_THINGS]",
    },
    {
      id: "m8",
      title: "Why I Love You",
      date: "[DATE]",
      image: "/assets/photos/photo-08.jpg",
      description: "[MEMORY_DESCRIPTION_WHY_I_LOVE_YOU]",
    },
  ] as Memory[],

  // ── Photo gallery ────────────────────────────────────────────────────
  photos: [
    { id: "p1", image: "/assets/photos/photo-01.jpg", caption: "[PHOTO_CAPTION_1]" },
    { id: "p2", image: "/assets/photos/photo-02.jpg", caption: "[PHOTO_CAPTION_2]" },
    { id: "p3", image: "/assets/photos/photo-03.jpg", caption: "[PHOTO_CAPTION_3]" },
    { id: "p4", image: "/assets/photos/photo-04.jpg", caption: "[PHOTO_CAPTION_4]" },
    { id: "p5", image: "/assets/photos/photo-05.jpg", caption: "[PHOTO_CAPTION_5]" },
    { id: "p6", image: "/assets/photos/photo-06.jpg", caption: "[PHOTO_CAPTION_6]" },
    { id: "p7", image: "/assets/photos/photo-07.jpg", caption: "[PHOTO_CAPTION_7]" },
    { id: "p8", image: "/assets/photos/photo-08.jpg", caption: "[PHOTO_CAPTION_8]" },
  ] as Photo[],

  // ── Our Little Movies ────────────────────────────────────────────────
  videos: [
    {
      id: "v1",
      title: "That Day ❤️",
      thumbnail: "/assets/videos/video-01.jpg",
      video: "/assets/videos/video-01.mp4",
    },
    {
      id: "v2",
      title: "Us Being Us 😂",
      thumbnail: "/assets/videos/video-02.jpg",
      video: "/assets/videos/video-02.mp4",
    },
    {
      id: "v3",
      title: "One of My Favorite Days",
      thumbnail: "/assets/videos/video-03.jpg",
      video: "/assets/videos/video-03.mp4",
    },
    {
      id: "v4",
      title: "A Memory I Never Want to Forget",
      thumbnail: "/assets/videos/video-04.jpg",
      video: "/assets/videos/video-04.mp4",
    },
    {
      id: "v5",
      title: "The Moments In Between",
      thumbnail: "/assets/videos/video-05.jpg",
      video: "/assets/videos/video-05.mp4",
    },
  ] as VideoMemory[],

  // ── Final surprise ───────────────────────────────────────────────────
  finalSurprise: {
    seasonTeaser: "Season 2 coming soon...",
    closingLine: "Happy Birthday, My Love.",
  },

  // ── Hidden secret interaction ────────────────────────────────────────
  secretSurprise: {
    clicksRequired: 5,
    message: "You found something I almost didn't tell you... ❤️",
    detail: "[SECRET_MESSAGE_DETAIL]",
    image: "/assets/photos/secret.jpg",
  },
};

export type BirthdayConfig = typeof birthdayConfig;

export type LineId = "postgres" | "javascript" | "python" | "java";

export interface Line {
  id: LineId;
  name: string;
  color: string;
}

/** Order matters: it is the left-to-right order of the lanes beside the project list. */
export const lines: Line[] = [
  { id: "postgres", name: "PostgreSQL", color: "var(--color-line-postgres)" },
  { id: "javascript", name: "JavaScript and TypeScript", color: "var(--color-line-javascript)" },
  { id: "python", name: "Python", color: "var(--color-line-python)" },
  { id: "java", name: "Java", color: "var(--color-line-java)" },
];

export interface Project {
  /** Also the anchor that the map links to. */
  id: string;
  title: string;
  /** A few words, shown under the name on the map. */
  kind: string;
  date: string;
  /** A project on more than one line is an interchange. Lines must be neighbours in `lines`. */
  lines: LineId[];
  summary: string;
  details: string[];
  tags: string[];
  github: string;
  live?: string;
  image: { src: string; width: number; height: number; alt: string };
  phoneImage?: { src: string; width: number; height: number; alt: string };
  featured?: boolean;
}

/** Newest first. */
export const projects: Project[] = [
  {
    id: "leetrick",
    title: "Leetrick",
    kind: "LeetCode trainer",
    date: "December 2026",
    lines: ["javascript"],
    summary: "385 LeetCode tricks you can watch, each explained first and then solved step by step.",
    details: [
      "Every NeetCode 150 problem has its own animation next to the Python code.",
      "Practice sessions bring missed problems back after 1, 3, 7 and 21 days.",
      "You can fix bugs with real Python that runs in the browser.",
    ],
    tags: ["JavaScript", "HTML and CSS", "Pyodide", "Vercel"],
    github: "https://github.com/Nathan0820/leetrick",
    live: "https://leetrick.vercel.app",
    image: {
      src: "/projects/leetrick.png",
      width: 1600,
      height: 1000,
      alt: "Leetrick's home page, with a sliding window animation running over a row of letters",
    },
    featured: true,
  },
  {
    id: "threadnest",
    title: "ThreadNest",
    kind: "Social app",
    date: "December 2026",
    lines: ["postgres", "javascript", "python"],
    summary: "A quiet, members-only place for short posts. Start with a private draft and share it when it's ready.",
    details: [
      "One FastAPI backend owns every rule. A Next.js gateway keeps sign-in tokens out of the page's JavaScript.",
      "Posts you aren't allowed to see return a 404, so nobody learns that they exist.",
      "Camera and location data are removed from every photo.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions"],
    github: "https://github.com/Nathan0820/ThreadNest",
    live: "https://threadnest-theta.vercel.app",
    image: {
      src: "/projects/threadnest.png",
      width: 1280,
      height: 720,
      alt: "ThreadNest's home feed on a laptop, showing a post with two lake photos",
    },
    phoneImage: {
      src: "/projects/threadnest-phone.png",
      width: 585,
      height: 1266,
      alt: "Writing a new ThreadNest post on a phone",
    },
    featured: true,
  },
  {
    id: "deep-asteroids",
    title: "Deep Asteroids",
    kind: "Arcade game",
    date: "October 2026",
    lines: ["python"],
    summary: "An Asteroids-style arcade game with three weapons, delayed bombs and power-ups.",
    details: [
      "Large asteroids split into smaller, faster ones when you hit them.",
      "Everything wraps around the edges of the screen, and the ship has a proper triangular hitbox.",
    ],
    tags: ["Python", "Pygame", "uv"],
    github: "https://github.com/Nathan0820/deepAsteroidsGame",
    image: {
      src: "/projects/deep-asteroids.png",
      width: 960,
      height: 600,
      alt: "Deep Asteroids in play: a bomb blast expands around the ship while asteroids drift past",
    },
  },
  {
    id: "bznus",
    title: "BZNUS",
    kind: "Desktop app",
    date: "April 2026",
    lines: ["java"],
    summary: "A desktop customer manager for people who run a food business from home.",
    details: [
      "Tracks contacts, food orders and each customer's preferences in one place.",
      "Driven by typed commands. Built by a student team, with unit tests throughout.",
    ],
    tags: ["Java", "JavaFX", "JUnit", "Gradle", "Codecov"],
    github: "https://github.com/AY2526S2-CS2103T-W09-3/tp",
    image: {
      src: "/projects/bznus.png",
      width: 2268,
      height: 1628,
      alt: "The BZNUS window, with a list of customers beside their food orders",
    },
  },
  {
    id: "spam-message-detector",
    title: "Spam Message Detector",
    kind: "ML classifier",
    date: "March 2026",
    lines: ["python"],
    summary: "Finds spam in text messages with 97.8% accuracy and an F1 score of 0.91.",
    details: [
      "Trained on 5,572 SMS messages, with text cleaning, TF-IDF and stratified splitting.",
      "Compares five models: SVM, Naive Bayes, logistic regression, random forest and decision tree. SVM won.",
    ],
    tags: ["Python", "Scikit-learn", "NLTK", "Pandas", "Matplotlib", "Seaborn"],
    github: "https://github.com/Nathan0820/SpamMessageDetector",
    image: {
      src: "/projects/smd.jpg",
      width: 686,
      height: 386,
      alt: "Diagram: a message goes into a machine learning model, which sorts it into spam or not spam",
    },
  },
  {
    id: "vittv",
    title: "VitTV",
    kind: "Retro TV",
    date: "January 2026",
    lines: ["javascript"],
    summary: "A retro television in your browser, with curated videos and working channel buttons.",
    details: ["Custom video controls, and a layout that holds up on both desktop and mobile."],
    tags: ["JavaScript", "React", "Tailwind CSS", "Vite"],
    github: "https://github.com/Nathan0820/VitTV",
    live: "https://vit-tv.vercel.app",
    image: {
      src: "/projects/vit_tv.png",
      width: 1386,
      height: 795,
      alt: "VitTV playing a video on an old television with eight coloured channel buttons",
    },
  },
  {
    id: "snapmap",
    title: "SnapMap",
    kind: "Photo map",
    date: "May 2025",
    lines: ["postgres", "javascript"],
    summary: "A mobile app that pins your photos to a map, so you can revisit moments by place.",
    details: [
      "Custom map markers and callouts, with sign-in and storage on Supabase.",
      "Lists load light static thumbnails from Geoapify in place of full interactive maps.",
    ],
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "Geoapify"],
    github: "https://github.com/Nathan0820/SnapMap",
    image: {
      src: "/projects/snapmap.png",
      width: 1006,
      height: 499,
      alt: "Three SnapMap screens: a dinner in Chinatown, its place on the map, and the edit form",
    },
  },
];

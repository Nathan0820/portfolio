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

export interface Picture {
  src: string;
  width: number;
  height: number;
  alt: string;
}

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
  image: Picture;
  /** A looping recording to show in place of the image, in the same shape */
  gif?: string;
  phoneImage?: Picture;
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
      src: "/projects/leetrick-still.webp",
      width: 1280,
      height: 800,
      alt: "A Leetrick lesson, with an animation of two pointers beside the Python code it follows",
    },
    gif: "/projects/leetrick-demo.gif",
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
      "Shipped 8 releases in 8 sprints, from a plan to a live pilot on AWS with real members.",
      "Made the Home feed's query 5 times faster, from 9.9 to 2.0 ms, by comparing five ways to write it in SQL.",
      "Row locks stop duplicate follows when approvals collide, proven by a test with 10 threads.",
      "About 205 backend tests guard each release, and a bad deploy rolls itself back.",
    ],
    tags: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "AWS",
      "Docker",
      "GitHub Actions",
      "Claude Code",
    ],
    github: "https://github.com/Nathan0820/ThreadNest",
    live: "https://threadnest-theta.vercel.app",
    image: {
      src: "/projects/threadnest-still.webp",
      width: 1280,
      height: 720,
      alt: "ThreadNest's home feed on a laptop, where a new post is written and shared",
    },
    gif: "/projects/threadnest-demo.gif",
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
      src: "/projects/deep-asteroids-still.webp",
      width: 960,
      height: 600,
      alt: "Deep Asteroids in play: the ship fires at drifting asteroids while bombs and power-ups go off around it",
    },
    gif: "/projects/deep-asteroids-demo.gif",
  },
  {
    id: "bznus",
    title: "BZNUS",
    kind: "Desktop app",
    date: "January to May 2026",
    lines: ["java"],
    summary: "A desktop customer manager for people who run a food business from home.",
    details: [
      "Built in a team of five. I made the command that edits an order, with its checks, tests and a warning on large quantity changes.",
      "I extended search to every customer field, and redesigned the order cards and header.",
      "I also wrote parts of the user and developer guides, including the architecture diagram.",
    ],
    tags: ["Java", "JavaFX", "JUnit 5", "Gradle", "CSS"],
    github: "https://github.com/AY2526S2-CS2103T-W09-3/tp",
    image: {
      src: "/projects/bznus-still.webp",
      width: 1240,
      height: 890,
      alt: "The BZNUS window, where typed commands search the customers and edit a food order",
    },
    gif: "/projects/bznus-demo.gif",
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
      "In testing, it never marked a real message as spam.",
    ],
    tags: ["Python", "Scikit-learn", "NLTK", "Pandas", "Matplotlib", "Seaborn"],
    github: "https://github.com/Nathan0820/SpamMessageDetector",
    image: {
      src: "/projects/spam-detector-still.webp",
      width: 960,
      height: 500,
      alt: "The model sorting text messages into spam and OK. It got 97.8% of 558 test messages right, marked no real message as spam, and caught 63 of 75 spam messages",
    },
    gif: "/projects/spam-detector-demo.gif",
  },
  {
    id: "vittv",
    title: "VitTV",
    kind: "Retro TV",
    date: "January 2026",
    lines: ["javascript"],
    summary: "A retro television in your browser, with 12 themed stations to flick through.",
    details: [
      "Each station has its own line-up, from 80s ads and cartoons to classic films, and you join a show partway through.",
      "Work it with the buttons or a keyboard remote. Clicks, static and hum are generated in code with the Web Audio API.",
      "One YouTube player stays alive between channels, so changing station never asks for another click.",
    ],
    tags: ["JavaScript", "React", "Tailwind CSS", "Vite"],
    github: "https://github.com/Nathan0820/VitTV",
    live: "https://vit-tv.vercel.app",
    image: {
      src: "/projects/vittv-still.webp",
      width: 1092,
      height: 764,
      alt: "VitTV, an old television with 12 channel buttons, tuned to one of its themed stations",
    },
    gif: "/projects/vittv-demo.gif",
  },
  {
    id: "snapmap",
    title: "SnapMap",
    kind: "Photo map",
    date: "May to August 2025",
    lines: ["postgres", "javascript"],
    summary: "A mobile app that pins your photos and videos to a map, so you can revisit moments by place.",
    details: [
      "Find any memory again with search, tags and favourites.",
      "Photos and videos live in Supabase Storage and memories in PostgreSQL, behind a sign-in.",
      "Each pin opens its memory. The map uses MapLibre and OpenStreetMap data, so it needs no API key.",
    ],
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "MapLibre", "Tailwind CSS"],
    github: "https://github.com/Nathan0820/SnapMap",
    image: {
      src: "/projects/snapmap-still.webp",
      width: 780,
      height: 1560,
      alt: "SnapMap on a phone: memories pinned to a map of London, which can be searched, opened and added to",
    },
    gif: "/projects/snapmap-demo.gif",
  },
];

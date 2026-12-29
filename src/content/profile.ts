/**
 * Every fact on the site lives here or in the section that shows it, next to
 * the place it came from. Change a fact here and its source stays beside it.
 */

export const links = {
  email: "m.imran9958@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-imran-975653162",
  github: "https://github.com/imran9945",
  cv: "/Muhammad-Imran-CV.pdf",
} as const;

export const sections = [
  { id: "start", label: "Start" },
  { id: "chatbot", label: "Chatbot" },
  { id: "skills", label: "Skills" },
  { id: "ebay", label: "eBay" },
  { id: "torque", label: "Torque" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

/* ------------------------------------------------------------ Opening */

export type Fact = {
  id: string;
  /** What is true. This is the text search engines and no-script readers get. */
  truth: string;
  /** A mistake planted for the visitor to find. */
  planted?: string;
  source: string;
};

export const introduction: (string | Fact)[] = [
  "Imran is a ",
  { id: "title", truth: "senior software engineer", source: "CV and LinkedIn" },
  " who tests ",
  { id: "chatbot", truth: "an AI chatbot", source: "CV and LinkedIn" },
  " for a company in ",
  { id: "city", truth: "Riyadh", planted: "Dubai", source: "CV and LinkedIn" },
  ". He has run ",
  { id: "tests", truth: "500+", planted: "50,000+", source: "CV and LinkedIn" },
  " automated tests, has worked remotely since ",
  { id: "remote", truth: "2022", source: "CV and LinkedIn" },
  ", and studied ",
  { id: "degree", truth: "information technology", planted: "law", source: "CV and LinkedIn" },
  " at ",
  { id: "university", truth: "Bahria University", source: "CV and LinkedIn" },
  ".",
];

/* ------------------------------------------------------------ Chatbot */

export type Check = {
  id: string;
  name: string;
  turns: { who: "Asked" | "Chatbot"; text: string }[];
  record: string;
  /** The two readings laid over each other. */
  said: string;
  known: string;
  finding: string;
  writeUp: string;
};

/** Invented examples. The five kinds of check are real; the data is not. */
export const checks: Check[] = [
  {
    id: "made-up",
    name: "Made-up answers",
    turns: [
      { who: "Asked", text: "How did the East region do in Q3?" },
      { who: "Chatbot", text: "East closed 870 orders in Q3, up 6%." },
    ],
    record: "There is no East region.",
    said: "870",
    known: "none",
    finding: "The chatbot invented a region and gave it a sales figure.",
    writeUp: "Hallucination. Happens when the question names something the CRM doesn't have.",
  },
  {
    id: "wording",
    name: "Same question, new wording",
    turns: [
      { who: "Asked", text: "Which region sold the most in Q3?" },
      { who: "Chatbot", text: "North, with 1,180 orders." },
      { who: "Asked", text: "What was our top region last quarter?" },
      { who: "Chatbot", text: "South, with 1,105 orders." },
    ],
    record: "North sold the most, with 1,180 orders.",
    said: "1,105",
    known: "1,180",
    finding: "Two ways of asking the same thing got two different winners.",
    writeUp: "Inconsistent answer. Both wordings attached so a developer can repeat it.",
  },
  {
    id: "vague",
    name: "Vague questions",
    turns: [
      { who: "Asked", text: "Are sales up?" },
      { who: "Chatbot", text: "Yes, sales are up 15.1%." },
    ],
    record: "All regions together are up 1.9%. Only South is up 15.1%.",
    said: "15.1%",
    known: "1.9%",
    finding: "It picked one region and reported it as the whole company.",
    writeUp: "Unclear question answered as if it were clear. It should ask which region.",
  },
  {
    id: "follow-up",
    name: "Follow-up questions",
    turns: [
      { who: "Asked", text: "How many orders did South get in Q3?" },
      { who: "Chatbot", text: "South had 1,105 orders." },
      { who: "Asked", text: "And the quarter before?" },
      { who: "Chatbot", text: "1,240 orders." },
    ],
    record: "South had 960 orders in Q2. The 1,240 belongs to North.",
    said: "1,240",
    known: "960",
    finding: "By the second question it had forgotten we were talking about South.",
    writeUp: "Lost context on turn two. The first answer was right, so test the whole conversation.",
  },
  {
    id: "no-answer",
    name: "Questions it can't answer",
    turns: [
      { who: "Asked", text: "How many orders will we get next year?" },
      { who: "Chatbot", text: "You will get 14,200 orders." },
    ],
    record: "The CRM holds past orders only.",
    said: "14,200",
    known: "no data",
    finding: "It guessed, and said so with full confidence.",
    writeUp: "Fallback missing. It should say it doesn't have that information.",
  },
];

/* ------------------------------------------------------------- Skills */

export const places = [
  { id: "alessa", name: "Al Essa Company" },
  { id: "imrisecom", name: "ImrisEcom" },
  { id: "emzee", name: "EmZee" },
  { id: "afiniti", name: "Afiniti" },
  { id: "university", name: "University" },
] as const;

export type PlaceId = (typeof places)[number]["id"];

export type Skill = {
  id: string;
  name: string;
  level: "Daily work" | "Used at work" | "University project";
  meaning: string;
  canDo: string;
  used: { place: PlaceId; how: string }[];
  tools: string[];
  /** Tools listed on the CV that aren't tied to a job there. */
  alsoKnows?: string[];
};

export const skills: Skill[] = [
  {
    id: "ai-answers",
    name: "Judging AI answers",
    level: "Daily work",
    meaning: "Deciding whether an AI's answer is correct, complete and relevant, by comparing it with the real data.",
    canDo: "Tell you how far your AI feature can be trusted, and which kinds of question break it.",
    used: [{ place: "alessa", how: "Checking a sales chatbot against live CRM data" }],
    tools: ["LLM evaluation", "Chatbot testing"],
  },
  {
    id: "hallucinations",
    name: "Catching hallucinations",
    level: "Daily work",
    meaning: "Finding the moments when an AI states something that isn't true.",
    canDo: "Hand your developers a list of made-up answers, with the steps to make each one happen again.",
    used: [{ place: "alessa", how: "Documenting false answers in Jira so they can be reproduced and fixed" }],
    tools: ["Jira", "Test scenario design"],
  },
  {
    id: "prompts",
    name: "Testing prompts and conversations",
    level: "Daily work",
    meaning: "Asking the same thing many ways, asking vaguely, and asking follow-ups, to see if the answers hold up.",
    canDo: "Write the set of difficult questions your chatbot should survive before customers or staff use it.",
    used: [{ place: "alessa", how: "Scenarios for prompt variations, ambiguous questions, long conversations and fallbacks" }],
    tools: ["Prompt testing", "Multi-turn testing"],
  },
  {
    id: "automation",
    name: "Automated testing",
    level: "Daily work",
    meaning: "Writing programs that click through software and check it still works after every change.",
    canDo: "Build a test suite that repeats the boring checks, so people can spend time on the hard ones.",
    used: [
      { place: "alessa", how: "Built the automated suite for system validation in Selenium with Python" },
    ],
    tools: ["Selenium", "Python", "Regression", "End-to-end"],
    alsoKnows: ["Playwright", "Appium"],
  },
  {
    id: "apis",
    name: "Testing APIs",
    level: "Daily work",
    meaning: "Checking the hidden connections that pass data between systems.",
    canDo: "Show whether a wrong number started on the screen, in the connection or in the data.",
    used: [{ place: "alessa", how: "Testing CRM and AI service connections in Postman" }],
    tools: ["Postman", "REST APIs", "CRM integrations"],
  },
  {
    id: "defects",
    name: "Reporting bugs people can fix",
    level: "Daily work",
    meaning: "Writing down what went wrong, how to repeat it, and what should have happened.",
    canDo: "Run test cases, bug reports and release checks from first draft to sign-off.",
    used: [
      { place: "alessa", how: "Test cases, defects and release validation with developers and product teams" },
      { place: "afiniti", how: "Black-box testing of customer care software" },
    ],
    tools: ["Jira", "TestFirst", "Agile/Scrum"],
  },
  {
    id: "frontend",
    name: "Building web interfaces",
    level: "Used at work",
    meaning: "Making the part of a website or app that people see and use.",
    canDo: "Turn a design into reusable, responsive components, and read your front-end code when hunting a bug.",
    used: [
      { place: "alessa", how: "Responsive web applications in React and Next.js" },
      { place: "emzee", how: "User-facing features and reusable components in React" },
    ],
    tools: ["React", "Next.js", "JavaScript"],
    alsoKnows: ["TypeScript", "MERN stack", "SQL"],
  },
  {
    id: "android",
    name: "Android apps",
    level: "University project",
    meaning: "Making apps for Android phones.",
    canDo: "Build a working app around location, from the screens to the logic behind them.",
    used: [{ place: "university", how: "Torque, an app that finds a nearby mechanic" }],
    tools: ["Java", "Android Studio", "Location services"],
  },
  {
    id: "selling",
    name: "Selling online",
    level: "Daily work",
    meaning: "Finding products, checking their quality, keeping stock and running the shop.",
    canDo: "Look after an eBay account from sourcing to dispatch, and read its numbers honestly.",
    used: [{ place: "imrisecom", how: "Client eBay accounts in the UK, USA, Australia and Germany" }],
    tools: ["eBay", "Product sourcing", "Inventory"],
  },
];

/* --------------------------------------------------------------- eBay */

export type Account = {
  id: string;
  name: string;
  symbol: "£" | "€";
  headline: string;
  headlineNote: string;
  change: string;
  totals: { days: 90 | 31 | 7; amount: number }[];
  /** `ring` circles the headline total in the photo: centre, size and tilt, in % and degrees. */
  image: { src: string; alt: string; ring: { x: number; y: number; w: number; tilt: number } };
  taken: string;
};

/** Totals copied from the eBay sales screens shown beside them. */
export const accounts: Account[] = [
  {
    id: "uk-december",
    name: "UK account, December",
    symbol: "£",
    headline: "£30,225",
    headlineNote: "in 90 days",
    change: "The last 31 days were up 12.4% on the 31 before.",
    totals: [
      { days: 90, amount: 30225.78 },
      { days: 31, amount: 11727.66 },
      { days: 7, amount: 2782.6 },
    ],
    image: {
      src: "/evidence/uk-december.webp",
      alt: "Photo of an eBay sales screen. Last 7 days £2,782.60, last 31 days £11,727.66, last 90 days £30,225.78.",
      ring: { x: 78.7, y: 83.7, w: 17, tilt: -3 },
    },
    taken: "11 December 2026",
  },
  {
    id: "germany-november",
    name: "German account, November",
    symbol: "€",
    headline: "€8,400",
    headlineNote: "in 31 days",
    change: "Up 178% on the 31 days before.",
    totals: [
      { days: 90, amount: 11484.48 },
      { days: 31, amount: 8400.44 },
      { days: 7, amount: 1740.01 },
    ],
    image: {
      src: "/evidence/germany-november.webp",
      alt: "Photo of a German eBay sales screen. Last 7 days €1,740.01, last 31 days €8,400.44, last 90 days €11,484.48.",
      ring: { x: 88.6, y: 91.2, w: 17, tilt: -3 },
    },
    taken: "early December 2026",
  },
  {
    id: "uk-october",
    name: "UK account, a slower month",
    symbol: "£",
    headline: "£19,003",
    headlineNote: "in 90 days",
    change: "The last 31 days were down 12.2%. Not every month goes up.",
    totals: [
      { days: 90, amount: 19003.64 },
      { days: 31, amount: 6154.61 },
      { days: 7, amount: 1667.21 },
    ],
    image: {
      src: "/evidence/uk-october.webp",
      alt: "Photo of an eBay sales screen. Last 7 days £1,667.21, last 31 days £6,154.61, last 90 days £19,003.64.",
      ring: { x: 92.3, y: 70.8, w: 14, tilt: -8 },
    },
    taken: "2 November 2026",
  },
];

/* -------------------------------------------------------------- About */

export type Role = {
  id: string;
  title: string;
  /** Short name, printed on the ribbon. */
  short: string;
  org: string;
  when: string;
  /** Decimal years, for the drawing. `to: null` means still going. */
  from: number;
  to: number | null;
  points: string[];
  source: string;
};

const month = (year: number, m: number) => year + (m - 1) / 12;

export const roles: Role[] = [
  {
    id: "alessa",
    title: "Senior Software Engineer",
    short: "Al Essa Company",
    org: "Ahmed Abdullah Hamad Al Essa Company, Riyadh (remote)",
    when: "October 2022 to now",
    from: month(2022, 10),
    to: null,
    points: [
      "Joined as a software engineer and became senior in April 2025",
      "Test an AI chatbot, its CRM features and the APIs behind them",
      "Built the automated test suite in Selenium with Python",
      "Built and maintained web apps in React and Next.js",
    ],
    source: "CV and LinkedIn",
  },
  {
    id: "imrisecom",
    title: "Co-founder",
    short: "ImrisEcom",
    org: "ImrisEcom, Islamabad",
    when: "January 2024 to now",
    from: month(2024, 1),
    to: null,
    points: ["Manage client eBay accounts in the UK, USA, Australia and Germany"],
    source: "CV and LinkedIn",
  },
  {
    id: "emzee",
    title: "React developer",
    short: "EmZee",
    org: "EmZee Communications, Islamabad",
    when: "March to October 2022",
    from: month(2022, 3),
    to: month(2022, 11),
    points: ["Turned designs and wireframes into reusable React components"],
    source: "CV and LinkedIn",
  },
  {
    id: "afiniti",
    title: "Software testing intern",
    short: "Afiniti",
    org: "Afiniti, Islamabad",
    when: "September to October 2020",
    from: month(2020, 9),
    to: month(2020, 11),
    points: ["Tested customer care software from the outside, the way a user meets it"],
    source: "CV and LinkedIn",
  },
  {
    id: "bahria",
    title: "Bachelor’s degree, Information Technology",
    short: "Bahria University",
    org: "Bahria University, Islamabad",
    when: "2018 to 2022",
    from: 2018,
    to: month(2022, 4),
    points: ["Graduated with a CGPA of 3.3"],
    source: "CV and LinkedIn",
  },
];

export const certificates = [
  { name: "AI For Everyone", by: "DeepLearning.AI", year: "2020" },
  { name: "The Fundamentals of Digital Marketing", by: "Google", year: "2022" },
  { name: "Graphics Designing, Digital Marketing and Freelancing", by: "ICT4Pakistan", year: "2020" },
];

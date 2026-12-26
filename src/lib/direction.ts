/**
 * "Find my direction": a short adaptive test. Every question has four options and each answer
 * decides the next question, so the test gets more specific as it goes:
 *   1. interests      one shared question          -> a family of fields
 *   2. field          one question per family      -> a root direction
 *   3. specialisation one question per root        -> a specialisation inside that root
 *   4. work style     one shared question          -> how the student likes to work
 * Pure data and logic, no React. All text is English; the UI translates it with `tt`.
 */

export type RootId = "tech" | "engineering" | "life" | "humanities" | "creative" | "quant";
export type TraitId = "researcher" | "builder" | "leader" | "communicator";

export const ROOT_IDS: readonly RootId[] = [
  "tech",
  "engineering",
  "life",
  "humanities",
  "creative",
  "quant",
];
export const TRAIT_IDS: readonly TraitId[] = ["researcher", "builder", "leader", "communicator"];

/** Names of the four levels, shown in the progress rail. */
export const STAGES = ["Interests", "Field", "Specialization", "Work style"] as const;

type Weights = Partial<Record<RootId, number>>;

export type Option = {
  text: string;
  /** Soft weights toward root directions (first question). */
  weights?: Weights;
  /** Root direction this answer leads to (second question). */
  root?: RootId;
  /** Specialisation this answer leads to (third question). */
  leaf?: string;
  /** Work style this answer shows (fourth question). */
  trait?: TraitId;
};

export type Question = {
  id: string;
  stage: 0 | 1 | 2 | 3;
  prompt: string;
  options: readonly [Option, Option, Option, Option];
};

export type Leaf = {
  id: string;
  root: RootId;
  title: string;
  /** Existing entries of MAJORS, best match first. */
  majors: readonly string[];
};

export type RootInfo = {
  id: RootId;
  /** Same text as the major theme labels, so it is already translated. */
  label: string;
  tagline: string;
  description: string;
  careers: string;
};

export const ROOTS: Record<RootId, RootInfo> = {
  tech: {
    id: "tech",
    label: "Computing & Intelligent Systems",
    tagline: "You think in systems and logic.",
    description:
      "You like understanding how digital things work and making them better. Your direction sits where code, data and intelligent machines meet.",
    careers: "Software engineer, AI researcher, security analyst, robotics engineer",
  },
  engineering: {
    id: "engineering",
    label: "Engineering & Applied Physics",
    tagline: "You make the physical world work.",
    description:
      "You are drawn to how things are built and why they hold together. Your direction covers engineering, physics and the sciences of materials and energy.",
    careers: "Civil or mechanical engineer, aerospace engineer, materials scientist, physicist",
  },
  life: {
    id: "life",
    label: "Life & Health Sciences",
    tagline: "You are fascinated by living things.",
    description:
      "Bodies, minds and ecosystems keep you curious. Your direction covers medicine, biology, health and the study of nature.",
    careers: "Doctor, nurse, biomedical researcher, psychologist, conservation scientist",
  },
  humanities: {
    id: "humanities",
    label: "Humanities, Law & Society",
    tagline: "You read people, rules and ideas.",
    description:
      "You care about how societies work and how people argue, decide and live together. Your direction covers law, politics, history, language and education.",
    careers: "Lawyer, diplomat, historian, policy analyst, teacher, linguist",
  },
  creative: {
    id: "creative",
    label: "Design, Media & Creative Arts",
    tagline: "You turn ideas into things people feel.",
    description:
      "You see form, story and sound where others see a blank page. Your direction covers design, architecture, media and music.",
    careers: "Designer, architect, journalist, brand strategist, musician",
  },
  quant: {
    id: "quant",
    label: "Quantitative & Financial Markets",
    tagline: "You see the logic in money and decisions.",
    description:
      "Numbers, markets and strategy make sense to you. Your direction covers business, finance, economics and data-driven decision making.",
    careers: "Investment analyst, entrepreneur, accountant, economist, supply chain manager",
  },
};

export const LEAVES: readonly Leaf[] = [
  {
    id: "software",
    root: "tech",
    title: "Software & Apps",
    majors: ["Software Engineering", "Computer Science"],
  },
  {
    id: "ai",
    root: "tech",
    title: "Artificial Intelligence & Data",
    majors: ["Artificial Intelligence", "Data Science", "Computer Science"],
  },
  {
    id: "security",
    root: "tech",
    title: "Security & Networks",
    majors: ["Cybersecurity", "Computer Science", "Software Engineering"],
  },
  {
    id: "robotics",
    root: "tech",
    title: "Robotics & Smart Devices",
    majors: ["Robotics", "Electrical Engineering", "Artificial Intelligence"],
  },

  {
    id: "building",
    root: "engineering",
    title: "Buildings & Infrastructure",
    majors: ["Civil Engineering", "Urban Planning", "Materials Science"],
  },
  {
    id: "machines",
    root: "engineering",
    title: "Machines, Flight & Energy",
    majors: ["Mechanical Engineering", "Aerospace Engineering", "Electrical Engineering"],
  },
  {
    id: "materials",
    root: "engineering",
    title: "Chemistry & Materials",
    majors: ["Chemical Engineering", "Chemistry", "Materials Science"],
  },
  {
    id: "physmath",
    root: "engineering",
    title: "Physics & Mathematics",
    majors: ["Physics", "Mathematics", "Applied Mathematics"],
  },

  {
    id: "medicine",
    root: "life",
    title: "Medicine & Patient Care",
    majors: ["Medicine", "Nursing", "Dentistry", "Pharmacy"],
  },
  {
    id: "biomed",
    root: "life",
    title: "Biomedical Research",
    majors: ["Biochemistry", "Genetics", "Biotechnology", "Biomedical Engineering"],
  },
  {
    id: "mind",
    root: "life",
    title: "Mind & Public Health",
    majors: ["Psychology", "Neuroscience", "Public Health"],
  },
  {
    id: "nature",
    root: "life",
    title: "Nature & Environment",
    majors: [
      "Environmental Science",
      "Marine Biology",
      "Agricultural Science",
      "Veterinary Medicine",
      "Geology",
    ],
  },

  {
    id: "law",
    root: "humanities",
    title: "Law & Politics",
    majors: ["Law", "Political Science", "International Relations"],
  },
  {
    id: "society",
    root: "humanities",
    title: "Society & History",
    majors: ["History", "Sociology", "Anthropology"],
  },
  {
    id: "ideas",
    root: "humanities",
    title: "Language & Ideas",
    majors: ["Linguistics", "Philosophy", "Anthropology"],
  },
  {
    id: "teaching",
    root: "humanities",
    title: "Teaching & Education",
    majors: ["Education", "Sociology", "Linguistics"],
  },

  {
    id: "design",
    root: "creative",
    title: "Design & Brand",
    majors: ["Graphic Design", "Industrial Design", "Marketing"],
  },
  {
    id: "spaces",
    root: "creative",
    title: "Architecture & Spaces",
    majors: ["Architecture", "Urban Planning", "Industrial Design"],
  },
  {
    id: "media",
    root: "creative",
    title: "Media & Storytelling",
    majors: ["Journalism", "Marketing", "Linguistics"],
  },
  { id: "music", root: "creative", title: "Music & Sound", majors: ["Music", "Education"] },

  {
    id: "finance",
    root: "quant",
    title: "Finance & Investing",
    majors: ["Finance", "Economics", "Accounting"],
  },
  {
    id: "business",
    root: "quant",
    title: "Business & Entrepreneurship",
    majors: ["Business Administration", "Marketing", "Hospitality Management"],
  },
  {
    id: "stats",
    root: "quant",
    title: "Data & Statistics",
    majors: ["Statistics", "Economics", "Data Science"],
  },
  {
    id: "ops",
    root: "quant",
    title: "Operations & Logistics",
    majors: ["Supply Chain Management", "Business Administration", "Accounting"],
  },
];

export const TRAITS: Record<TraitId, { title: string; description: string }> = {
  researcher: {
    title: "The Researcher",
    description:
      "You dig until you reach the truth. Programmes with strong labs and research options will suit you.",
  },
  builder: {
    title: "The Builder",
    description:
      "You learn by making. Look for project-based programmes with workshops, labs and internships.",
  },
  leader: {
    title: "The Leader",
    description:
      "You thrive when you steer a team. Look for programmes with case work, societies and leadership tracks.",
  },
  communicator: {
    title: "The Communicator",
    description:
      "You turn complex ideas into something people feel. Look for programmes with presenting, writing and teamwork.",
  },
};

/* ------------------------------------------------------------------ */
/* Questions                                                           */
/* ------------------------------------------------------------------ */

const Q1: Question = {
  id: "interests",
  stage: 0,
  prompt: "On a free day with nothing planned, what would you enjoy most?",
  options: [
    {
      text: "Taking things apart, building something or writing code",
      weights: { tech: 3, engineering: 2 },
    },
    {
      text: "Creating or discussing ideas: writing, designing, debating or making art",
      weights: { humanities: 3, creative: 2 },
    },
    {
      text: "Exploring nature, the human body or how living things work",
      weights: { life: 3, engineering: 1 },
    },
    {
      text: "Planning, calculating or working out how to win at a game or a market",
      weights: { quant: 3, tech: 1 },
    },
  ],
};

const FIELD_PROMPT = "Ten years from now, where do you picture yourself working?";

/** Indexed by the answer to the first question. */
const FIELD_QUESTIONS: readonly Question[] = [
  {
    id: "field-build",
    stage: 1,
    prompt: FIELD_PROMPT,
    options: [
      { text: "At a software company or startup, shipping products people use", root: "tech" },
      { text: "In an AI or cybersecurity lab, solving hard technical puzzles", root: "tech" },
      { text: "On site at a construction project, factory or power plant", root: "engineering" },
      { text: "In a physics or mathematics research institute", root: "engineering" },
    ],
  },
  {
    id: "field-ideas",
    stage: 1,
    prompt: FIELD_PROMPT,
    options: [
      { text: "In a courtroom, parliament or embassy", root: "humanities" },
      { text: "In a school, university or research library", root: "humanities" },
      { text: "In a design studio or architecture office", root: "creative" },
      { text: "In a newsroom, recording studio or media company", root: "creative" },
    ],
  },
  {
    id: "field-life",
    stage: 1,
    prompt: FIELD_PROMPT,
    options: [
      { text: "In a hospital or clinic, caring for patients", root: "life" },
      { text: "In a research lab studying cells, genes or the brain", root: "life" },
      { text: "Outdoors, protecting the sea, forests, animals or food supply", root: "life" },
      { text: "In a chemistry or materials lab, inventing new substances", root: "engineering" },
    ],
  },
  {
    id: "field-numbers",
    stage: 1,
    prompt: FIELD_PROMPT,
    options: [
      { text: "At a bank or investment firm, working with markets", root: "quant" },
      { text: "Running my own business or a fast-growing company", root: "quant" },
      { text: "At a consulting or accounting firm, turning numbers into decisions", root: "quant" },
      { text: "On a data team, predicting what will happen next", root: "tech" },
    ],
  },
];

const SPEC_PROMPT = "You get one year to work on any project you like. Which would you pick?";

const SPEC_QUESTIONS: Record<RootId, Question> = {
  tech: {
    id: "spec-tech",
    stage: 2,
    prompt: SPEC_PROMPT,
    options: [
      { text: "Build an app or website that people in your city use every day", leaf: "software" },
      { text: "Teach a computer to recognise images, speech or language", leaf: "ai" },
      { text: "Find the weak points in a system before hackers do", leaf: "security" },
      { text: "Build a robot or smart device that senses and moves", leaf: "robotics" },
    ],
  },
  engineering: {
    id: "spec-engineering",
    stage: 2,
    prompt: SPEC_PROMPT,
    options: [
      { text: "Design a bridge, tower or district for a growing city", leaf: "building" },
      {
        text: "Develop a faster aircraft, a cleaner engine or a better electric motor",
        leaf: "machines",
      },
      { text: "Invent a stronger, lighter or cleaner material", leaf: "materials" },
      { text: "Crack an open problem in physics or mathematics", leaf: "physmath" },
    ],
  },
  life: {
    id: "spec-life",
    stage: 2,
    prompt: SPEC_PROMPT,
    options: [
      { text: "Treat patients as their doctor, nurse or dentist", leaf: "medicine" },
      { text: "Find the gene or molecule behind a disease", leaf: "biomed" },
      { text: "Understand how people think and feel, and keep communities healthy", leaf: "mind" },
      { text: "Restore a coral reef, protect a species or improve harvests", leaf: "nature" },
    ],
  },
  humanities: {
    id: "spec-humanities",
    stage: 2,
    prompt: SPEC_PROMPT,
    options: [
      { text: "Defend a client in court or help write a new law", leaf: "law" },
      { text: "Uncover how a society or culture changed over the centuries", leaf: "society" },
      { text: "Explore how language and ideas shape the way we think", leaf: "ideas" },
      { text: "Design a lesson that changes how a whole class learns", leaf: "teaching" },
    ],
  },
  creative: {
    id: "spec-creative",
    stage: 2,
    prompt: SPEC_PROMPT,
    options: [
      { text: "Design a brand, a poster or a product people love to use", leaf: "design" },
      { text: "Plan a building or a public space people will gather in", leaf: "spaces" },
      { text: "Investigate and tell a story that gets everyone talking", leaf: "media" },
      { text: "Compose, record or perform music", leaf: "music" },
    ],
  },
  quant: {
    id: "spec-quant",
    stage: 2,
    prompt: SPEC_PROMPT,
    options: [
      { text: "Build an investment portfolio and follow the markets", leaf: "finance" },
      { text: "Launch a product and grow a company around it", leaf: "business" },
      { text: "Find patterns in numbers to predict what customers will do", leaf: "stats" },
      { text: "Make a global supply chain faster and cheaper", leaf: "ops" },
    ],
  },
};

const STYLE_QUESTION: Question = {
  id: "style",
  stage: 3,
  prompt: "Last question: how do you like to work?",
  options: [
    { text: "Alone and deeply, until I fully understand it", trait: "researcher" },
    { text: "With my hands, building and testing again and again", trait: "builder" },
    { text: "Leading a team and making the final call", trait: "leader" },
    { text: "Explaining ideas and connecting with people", trait: "communicator" },
  ],
};

export const QUESTION_COUNT = STAGES.length;

/** Every question of the test, for translation checks. */
export const ALL_QUESTIONS: readonly Question[] = [
  Q1,
  ...FIELD_QUESTIONS,
  ...Object.values(SPEC_QUESTIONS),
  STYLE_QUESTION,
];

/* ------------------------------------------------------------------ */
/* Flow                                                                */
/* ------------------------------------------------------------------ */

/** Option picked at each answered step, as an index 0..3. */
export type Answers = readonly number[];

function pick(q: Question, i: number | undefined): Option | undefined {
  return i === undefined ? undefined : q.options[i];
}

/** Root direction chosen by the field question, once answered. */
function rootOf(answers: Answers): RootId | undefined {
  const fq = FIELD_QUESTIONS[answers[0] ?? -1];
  return fq ? pick(fq, answers[1])?.root : undefined;
}

/** The question to ask after `answers`, or null when the test is finished. */
export function nextQuestion(answers: Answers): Question | null {
  switch (answers.length) {
    case 0:
      return Q1;
    case 1:
      return FIELD_QUESTIONS[answers[0] ?? 0] ?? null;
    case 2: {
      const root = rootOf(answers);
      return root ? SPEC_QUESTIONS[root] : null;
    }
    case 3:
      return STYLE_QUESTION;
    default:
      return null;
  }
}

export type DirectionResult = {
  root: RootInfo;
  leaf: Leaf;
  trait: TraitId;
  /** A second root direction that also scored well, if any. */
  alsoClose: RootInfo | null;
  majors: readonly string[];
};

/** Result of a finished test (all four questions answered), or null for incomplete answers. */
export function resolveDirection(answers: Answers): DirectionResult | null {
  if (answers.length < QUESTION_COUNT) return null;
  const q1 = pick(Q1, answers[0]);
  const root = rootOf(answers);
  if (!q1 || !root) return null;
  const spec = SPEC_QUESTIONS[root];
  const leafId = pick(spec, answers[2])?.leaf;
  const leaf = LEAVES.find((l) => l.id === leafId);
  const trait = pick(STYLE_QUESTION, answers[3])?.trait;
  if (!leaf || !trait) return null;

  const score: Record<RootId, number> = {
    tech: 0,
    engineering: 0,
    life: 0,
    humanities: 0,
    creative: 0,
    quant: 0,
  };
  for (const [id, w] of Object.entries(q1.weights ?? {}) as Array<[RootId, number]>) score[id] += w;
  score[root] += 5;
  let close: RootId | null = null;
  for (const id of ROOT_IDS)
    if (id !== root && score[id] > 0 && (close === null || score[id] > score[close])) close = id;

  return {
    root: ROOTS[root],
    leaf,
    trait,
    alsoClose: close ? ROOTS[close] : null,
    majors: leaf.majors,
  };
}

/** Every English sentence the test can show, so translations can be checked. */
export function directionStrings(): string[] {
  const out = new Set<string>(STAGES);
  for (const q of ALL_QUESTIONS) {
    out.add(q.prompt);
    for (const o of q.options) out.add(o.text);
  }
  for (const r of Object.values(ROOTS)) {
    out.add(r.label);
    out.add(r.tagline);
    out.add(r.description);
    out.add(r.careers);
  }
  for (const l of LEAVES) out.add(l.title);
  for (const t of Object.values(TRAITS)) {
    out.add(t.title);
    out.add(t.description);
  }
  return [...out];
}

/**
 * "Find my direction": an adaptive test. Every question has four options and each answer
 * decides the next question, so the test gets more specific, and more tailored, as it goes:
 *   1. interests      one shared question          -> a family of fields
 *   2. field          one question per family      -> a root direction
 *   3. specialisation one question per root        -> a specialisation inside that root
 *   4. focus          one question per speciality  -> the major that fits best
 *   5. motivation     one question per root        -> what drives the student
 *   6. work style     one question per root        -> how the student likes to work
 *   7. priorities     one shared question          -> what matters in a university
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

export type DriverId = "discovery" | "people" | "craft" | "freedom";
export const DRIVER_IDS: readonly DriverId[] = ["discovery", "people", "craft", "freedom"];

export type PriorityId = "research" | "career" | "life" | "cost";
export const PRIORITY_IDS: readonly PriorityId[] = ["research", "career", "life", "cost"];

/** Names of the four levels, shown in the progress rail. */
export const STAGES = [
  "Interests",
  "Field",
  "Specialization",
  "Focus",
  "Motivation",
  "Work style",
  "Priorities",
] as const;

type Weights = Partial<Record<RootId, number>>;

export type Option = {
  text: string;
  /** Soft weights toward root directions (first question). */
  weights?: Weights;
  /** Root direction this answer leads to (second question). */
  root?: RootId;
  /** Specialisation this answer leads to (third question). */
  leaf?: string;
  /** Major this answer points to (focus question); it must be one of the leaf's majors. */
  major?: string;
  /** What drives the student (motivation question). */
  driver?: DriverId;
  /** Work style this answer shows (work style question). */
  trait?: TraitId;
  /** What the student wants most from a university (last question). */
  priority?: PriorityId;
};

export type Question = {
  id: string;
  stage: 0 | 1 | 2 | 3 | 4 | 5 | 6;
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

/* ---- 4. focus: one question per specialisation ---- */

const FOCUS_PROMPT = "Let's zoom in. Which of these would you most like to do?";

const m = (text: string, major: string): Option => ({ text, major });

function focusQuestion(leaf: string, a: Option, b: Option, c: Option, d: Option): Question {
  return { id: `focus-${leaf}`, stage: 3, prompt: FOCUS_PROMPT, options: [a, b, c, d] };
}

/** Keyed by leaf id. Every option points to one of that leaf's majors. */
const FOCUS_QUESTIONS: Record<string, Question> = {
  software: focusQuestion(
    "software",
    m("Plan, design and build a complete app from scratch", "Software Engineering"),
    m("Invent a smarter, faster way for programs to solve a problem", "Computer Science"),
    m("Keep a big product running reliably for millions of users", "Software Engineering"),
    m("Explore how computers and programming languages really work", "Computer Science"),
  ),
  ai: focusQuestion(
    "ai",
    m("Train a model that learns from examples on its own", "Artificial Intelligence"),
    m("Dig through huge datasets to find what they reveal", "Data Science"),
    m("Work out the theory of how machines can learn and reason", "Computer Science"),
    m("Build a voice assistant that understands people", "Artificial Intelligence"),
  ),
  security: focusQuestion(
    "security",
    m("Test a bank's defences by trying to break in, legally", "Cybersecurity"),
    m("Design encryption that keeps private messages safe", "Computer Science"),
    m("Write software that is secure from the very first line", "Software Engineering"),
    m("Track down who attacked a network and how", "Cybersecurity"),
  ),
  robotics: focusQuestion(
    "robotics",
    m("Build a robot arm that works on a factory line", "Robotics"),
    m("Design the circuits and sensors inside a smart device", "Electrical Engineering"),
    m("Give a drone the intelligence to fly by itself", "Artificial Intelligence"),
    m("Program a robot to walk, grasp and keep its balance", "Robotics"),
  ),
  building: focusQuestion(
    "building",
    m("Calculate how a bridge or tower carries its weight", "Civil Engineering"),
    m("Decide where roads, parks and homes go in a new district", "Urban Planning"),
    m("Find a concrete that lasts a hundred years longer", "Materials Science"),
    m("Run a construction site from foundation to finish", "Civil Engineering"),
  ),
  machines: focusQuestion(
    "machines",
    m("Design an engine or machine that wastes less energy", "Mechanical Engineering"),
    m("Shape a wing or a rocket that flies faster and farther", "Aerospace Engineering"),
    m("Build the motors and batteries of electric vehicles", "Electrical Engineering"),
    m("Test prototypes in a workshop until they perform", "Mechanical Engineering"),
  ),
  materials: focusQuestion(
    "materials",
    m("Scale a lab discovery up to a full factory process", "Chemical Engineering"),
    m("Understand chemical reactions at the level of molecules", "Chemistry"),
    m("Create a lighter, tougher material for aircraft or phones", "Materials Science"),
    m("Turn waste into fuel or useful products", "Chemical Engineering"),
  ),
  physmath: focusQuestion(
    "physmath",
    m("Explain how the universe works, from atoms to galaxies", "Physics"),
    m("Prove a beautiful theorem that nobody has proven before", "Mathematics"),
    m("Model weather, traffic or markets with equations", "Applied Mathematics"),
    m("Run experiments with lasers, particles or quantum devices", "Physics"),
  ),
  medicine: focusQuestion(
    "medicine",
    m("Diagnose illnesses and lead a patient's treatment", "Medicine"),
    m("Stay at the bedside and care for patients every day", "Nursing"),
    m("Restore smiles and treat teeth and gums", "Dentistry"),
    m("Develop and prepare the medicines people take", "Pharmacy"),
  ),
  biomed: focusQuestion(
    "biomed",
    m("Study the chemistry that keeps cells alive", "Biochemistry"),
    m("Read DNA to understand inherited diseases", "Genetics"),
    m("Use living cells to make new medicines or foods", "Biotechnology"),
    m("Design devices such as prosthetics, implants or scanners", "Biomedical Engineering"),
  ),
  mind: focusQuestion(
    "mind",
    m("Understand why people think, feel and act as they do", "Psychology"),
    m("Map how the brain produces memory and emotion", "Neuroscience"),
    m("Prevent disease across a whole community or country", "Public Health"),
    m("Support people through hard times as a counsellor", "Psychology"),
  ),
  nature: focusQuestion(
    "nature",
    m("Fight pollution and climate change with science", "Environmental Science"),
    m("Dive to study the animals and plants of the ocean", "Marine Biology"),
    m("Grow more food with less water and fewer chemicals", "Agricultural Science"),
    m("Treat animals, from family pets to farm herds", "Veterinary Medicine"),
  ),
  law: focusQuestion(
    "law",
    m("Argue a case and protect people's rights", "Law"),
    m("Understand how governments win power and make decisions", "Political Science"),
    m("Negotiate for a country at the table of world affairs", "International Relations"),
    m("Shape public policy that changes millions of lives", "Political Science"),
  ),
  society: focusQuestion(
    "society",
    m("Study old documents to reconstruct what really happened", "History"),
    m("Find out why social groups, classes and trends form", "Sociology"),
    m("Live among a community to understand its culture", "Anthropology"),
    m("Connect events of the past to today's problems", "History"),
  ),
  ideas: focusQuestion(
    "ideas",
    m("Discover how languages are built and how they change", "Linguistics"),
    m("Debate the big questions: truth, freedom and meaning", "Philosophy"),
    m("Compare how different cultures see the world", "Anthropology"),
    m("Decode how children learn to speak", "Linguistics"),
  ),
  teaching: focusQuestion(
    "teaching",
    m("Plan lessons and guide a class every day", "Education"),
    m("Study how schools and society shape each other", "Sociology"),
    m("Teach a language to learners from around the world", "Linguistics"),
    m("Design better ways for students to learn", "Education"),
  ),
  design: focusQuestion(
    "design",
    m("Create a logo and visual identity that people remember", "Graphic Design"),
    m("Shape a chair, a gadget or a car that people can hold", "Industrial Design"),
    m("Make people want a product with a clever campaign", "Marketing"),
    m("Lay out a book, an app or a poster beautifully", "Graphic Design"),
  ),
  spaces: focusQuestion(
    "spaces",
    m("Draw a house or a landmark, starting from the first sketch", "Architecture"),
    m("Rethink how a neighbourhood or a square is used", "Urban Planning"),
    m("Design furniture and interiors for everyday life", "Industrial Design"),
    m("Combine beauty and structure in a public building", "Architecture"),
  ),
  media: focusQuestion(
    "media",
    m("Investigate a story and report it to the public", "Journalism"),
    m("Build an audience for a brand on social media", "Marketing"),
    m("Study how words in news and ads influence people", "Linguistics"),
    m("Present the news on camera, radio or a podcast", "Journalism"),
  ),
  music: focusQuestion(
    "music",
    m("Compose original pieces and arrange them for others", "Music"),
    m("Perform on stage as a singer or instrumentalist", "Music"),
    m("Produce and record sound in a studio", "Music"),
    m("Teach music and inspire young players", "Education"),
  ),
  finance: focusQuestion(
    "finance",
    m("Pick investments and manage a portfolio", "Finance"),
    m("Understand why economies grow, crash and recover", "Economics"),
    m("Keep a company's books accurate and honest", "Accounting"),
    m("Advise a company on how to raise and spend money", "Finance"),
  ),
  business: focusQuestion(
    "business",
    m("Start a company and make the key decisions", "Business Administration"),
    m("Find out what customers want and how to reach them", "Marketing"),
    m("Run a hotel, restaurant or event that guests love", "Hospitality Management"),
    m("Lead teams and organise a growing business", "Business Administration"),
  ),
  stats: focusQuestion(
    "stats",
    m("Design surveys and experiments that give trustworthy answers", "Statistics"),
    m("Explain real-world choices with economic data", "Economics"),
    m("Build prediction models from messy data", "Data Science"),
    m("Measure risk and chance for insurers and banks", "Statistics"),
  ),
  ops: focusQuestion(
    "ops",
    m("Get goods from a factory to shelves around the world", "Supply Chain Management"),
    m("Improve how the daily work of a company flows", "Business Administration"),
    m("Track costs and find where a company loses money", "Accounting"),
    m("Plan warehouses, routes and delivery times", "Supply Chain Management"),
  ),
};

/* ---- 5. motivation: one question per root, options always in the order of DRIVER_IDS ---- */

const DRIVER_PROMPT = "Picture yourself proud of your work at 40. What is the reason?";

function driverQuestion(root: RootId, texts: readonly [string, string, string, string]): Question {
  const [a, b, c, d] = texts;
  return {
    id: `driver-${root}`,
    stage: 4,
    prompt: DRIVER_PROMPT,
    options: [
      { text: a, driver: "discovery" },
      { text: b, driver: "people" },
      { text: c, driver: "craft" },
      { text: d, driver: "freedom" },
    ],
  };
}

const DRIVER_QUESTIONS: Record<RootId, Question> = {
  tech: driverQuestion("tech", [
    "I solved a problem that nobody had solved before",
    "Millions of people use something I built",
    "My work is elegant, fast and built to last",
    "I can work from anywhere on projects I choose",
  ]),
  engineering: driverQuestion("engineering", [
    "I worked out why something fails and how to fix it",
    "My work keeps people safe and cities running",
    "I built something solid that I can point to",
    "I lead projects in my own way",
  ]),
  life: driverQuestion("life", [
    "I uncovered something new about how life works",
    "I made a real difference to someone's health",
    "I became truly skilled at a demanding craft",
    "I have the independence to practise on my own terms",
  ]),
  humanities: driverQuestion("humanities", [
    "I found out why things happened the way they did",
    "I helped people get justice, a voice or an education",
    "My arguments and my writing are sharp and respected",
    "I speak my mind and nobody tells me what to say",
  ]),
  creative: driverQuestion("creative", [
    "I found a fresh idea that nobody had seen before",
    "My work moved or helped a lot of people",
    "I perfected my skill and have a style of my own",
    "I make what I want, on my own terms",
  ]),
  quant: driverQuestion("quant", [
    "I spotted a trend before everyone else did",
    "My decisions helped a team or a community grow",
    "I became the expert that people trust with big numbers",
    "I am financially independent and my own boss",
  ]),
};

export const DRIVERS: Record<DriverId, { title: string; description: string }> = {
  discovery: {
    title: "Discovery",
    description:
      "You are driven by curiosity. Look for universities with strong research output and open labs for undergraduates.",
  },
  people: {
    title: "Helping people",
    description:
      "You want your work to matter to others. Look for programmes with real-world placements and community projects.",
  },
  craft: {
    title: "Mastery",
    description:
      "You want to become truly good at something. Look for demanding programmes with small classes and expert teachers.",
  },
  freedom: {
    title: "Freedom",
    description:
      "You value independence. Look for flexible programmes with entrepreneurship support and a strong global network.",
  },
};

/* ---- 6. work style: one question per root, options always in the order of TRAIT_IDS ---- */

const STYLE_PROMPT = "At work, which situation sounds best to you?";

function styleQuestion(root: RootId, texts: readonly [string, string, string, string]): Question {
  const [a, b, c, d] = texts;
  return {
    id: `style-${root}`,
    stage: 5,
    prompt: STYLE_PROMPT,
    options: [
      { text: a, trait: "researcher" },
      { text: b, trait: "builder" },
      { text: c, trait: "leader" },
      { text: d, trait: "communicator" },
    ],
  };
}

const STYLE_QUESTIONS: Record<RootId, Question> = {
  tech: styleQuestion("tech", [
    "Quietly debugging a hard problem for hours until it clicks",
    "Prototyping a feature fast and improving it with every test",
    "Running the sprint, setting priorities and deciding what ships",
    "Walking users and teammates through how the product works",
  ]),
  engineering: styleQuestion("engineering", [
    "Analysing test data alone until I understand the failure",
    "Working in the workshop, building and adjusting a prototype",
    "Coordinating the crew and making the final call on site",
    "Presenting the design to clients and explaining the trade-offs",
  ]),
  life: styleQuestion("life", [
    "Running careful experiments and reading every paper on the topic",
    "Doing hands-on procedures and learning by practice",
    "Leading the team through a busy shift",
    "Explaining a diagnosis in words that a worried person understands",
  ]),
  humanities: styleQuestion("humanities", [
    "Reading sources for days to build an airtight argument",
    "Drafting texts, motions or lesson plans and refining them",
    "Chairing the debate and steering everyone to a decision",
    "Speaking to a full room and winning people over",
  ]),
  creative: styleQuestion("creative", [
    "Working alone on a piece until every detail is right",
    "Making models and prototypes with my own hands",
    "Directing a team of creatives toward one vision",
    "Pitching my idea and telling its story to an audience",
  ]),
  quant: styleQuestion("quant", [
    "Studying the data alone until the pattern is clear",
    "Building a model or a business and testing it in the real world",
    "Leading the meeting and making the investment call",
    "Explaining the numbers to clients until they trust the plan",
  ]),
};

/* ---- 7. priorities: shared ---- */

const PRIORITY_QUESTION: Question = {
  id: "priority",
  stage: 6,
  prompt: "Last question: what matters most to you in a university?",
  options: [
    { text: "Strong research and top academics", priority: "research" },
    { text: "Great internships and job prospects after graduating", priority: "career" },
    { text: "A lively campus and an international community", priority: "life" },
    { text: "Low tuition fees and scholarships", priority: "cost" },
  ],
};

export const PRIORITIES: Record<PriorityId, { title: string; hint: string }> = {
  research: {
    title: "Research strength",
    hint: "Rank programmes by research output, lab facilities and faculty citations.",
  },
  career: {
    title: "Career launch",
    hint: "Rank programmes by internships, employer links and graduate salaries.",
  },
  life: {
    title: "Campus life",
    hint: "Rank programmes by campus life, student diversity and the appeal of the city.",
  },
  cost: {
    title: "Affordability",
    hint: "Rank programmes by tuition fees, scholarships and living costs.",
  },
};

export const QUESTION_COUNT = STAGES.length;

/** Every question of the test, for translation checks. */
export const ALL_QUESTIONS: readonly Question[] = [
  Q1,
  ...FIELD_QUESTIONS,
  ...Object.values(SPEC_QUESTIONS),
  ...Object.values(FOCUS_QUESTIONS),
  ...Object.values(DRIVER_QUESTIONS),
  ...Object.values(STYLE_QUESTIONS),
  PRIORITY_QUESTION,
];

/* ------------------------------------------------------------------ */
/* Flow                                                                */
/* ------------------------------------------------------------------ */

/** Option picked at each answered step, as an index 0..3. */
export type Answers = readonly number[];

function pick(q: Question | undefined, i: number | undefined): Option | undefined {
  return q === undefined || i === undefined ? undefined : q.options[i];
}

/** Root direction chosen by the field question, once answered. */
function rootOf(answers: Answers): RootId | undefined {
  return pick(FIELD_QUESTIONS[answers[0] ?? -1], answers[1])?.root;
}

/** Specialisation chosen by the third question, once answered. */
function leafOf(answers: Answers): Leaf | undefined {
  const root = rootOf(answers);
  const id = root ? pick(SPEC_QUESTIONS[root], answers[2])?.leaf : undefined;
  return LEAVES.find((l) => l.id === id);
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
    case 3: {
      const leaf = leafOf(answers);
      return leaf ? (FOCUS_QUESTIONS[leaf.id] ?? null) : null;
    }
    case 4: {
      const root = rootOf(answers);
      return root ? DRIVER_QUESTIONS[root] : null;
    }
    case 5: {
      const root = rootOf(answers);
      return root ? STYLE_QUESTIONS[root] : null;
    }
    case 6:
      return PRIORITY_QUESTION;
    default:
      return null;
  }
}

/** The root and specialisation chosen so far, to show as context above a question. */
export function pathSoFar(answers: Answers): { root: RootInfo | null; leaf: Leaf | null } {
  const root = rootOf(answers);
  return { root: root ? ROOTS[root] : null, leaf: leafOf(answers) ?? null };
}

export type DirectionResult = {
  root: RootInfo;
  leaf: Leaf;
  /** The major that the focus question pointed to; also the first entry of `majors`. */
  focus: string;
  driver: DriverId;
  trait: TraitId;
  priority: PriorityId;
  /** A second root direction that also scored well, if any. */
  alsoClose: RootInfo | null;
  majors: readonly string[];
};

/** Result of a finished test (all questions answered), or null for incomplete answers. */
export function resolveDirection(answers: Answers): DirectionResult | null {
  if (answers.length < QUESTION_COUNT) return null;
  const q1 = pick(Q1, answers[0]);
  const root = rootOf(answers);
  const leaf = leafOf(answers);
  if (!q1 || !root || !leaf) return null;
  const focus = pick(FOCUS_QUESTIONS[leaf.id], answers[3])?.major;
  const driver = pick(DRIVER_QUESTIONS[root], answers[4])?.driver;
  const trait = pick(STYLE_QUESTIONS[root], answers[5])?.trait;
  const priority = pick(PRIORITY_QUESTION, answers[6])?.priority;
  if (!focus || !driver || !trait || !priority || !leaf.majors.includes(focus)) return null;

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
    focus,
    driver,
    trait,
    priority,
    alsoClose: close ? ROOTS[close] : null,
    majors: [focus, ...leaf.majors.filter((x) => x !== focus)],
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
  for (const d of Object.values(DRIVERS)) {
    out.add(d.title);
    out.add(d.description);
  }
  for (const p of Object.values(PRIORITIES)) {
    out.add(p.title);
    out.add(p.hint);
  }
  return [...out];
}

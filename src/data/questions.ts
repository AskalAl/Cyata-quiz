export type Question = {
  prompt: string;
  answers: { text: string; correct: boolean }[];
};

export const questions: Question[] = [
  {
    prompt: "Where can AI agents exist across an enterprise environment?",
    answers: [
      { text: "SaaS and collaboration apps", correct: false },
      { text: "Endpoints and browsers", correct: false },
      { text: "Internal LLMs and APIs", correct: false },
      { text: "Network and traffic layers", correct: false },
      { text: "All of the above", correct: true },
    ],
  },
  {
    prompt: "Which existing posture frameworks govern AI agents effectively?",
    answers: [
      { text: "CSPM", correct: false },
      { text: "DSPM", correct: false },
      { text: "CIEM", correct: false },
      { text: "None of the above - agents require a new agentic posture layer", correct: true },
    ],
  },
  {
    prompt: "What defines a 'shadow agent'?",
    answers: [
      { text: "An unregistered agent acting without oversight", correct: true },
      { text: "A test script in development", correct: false },
      { text: "A user account with AI privileges", correct: false },
      { text: "A chatbot UI with no backend", correct: false },
    ],
  },
  {
    prompt: "How should AI agents be treated from an identity perspective?",
    answers: [
      { text: "As human users", correct: false },
      { text: "As non-human identities (NHI)", correct: false },
      { text: "As autonomous entities requiring dedicated identity control", correct: true },
      { text: "As temporary API tokens", correct: false },
    ],
  },
  {
    prompt: "What causes agent drift?",
    answers: [
      { text: "Hallucination or context misalignment", correct: false },
      { text: "Integration or permission creep", correct: false },
      { text: "Emergent behavior from chained actions", correct: false },
      { text: "All of the above", correct: true },
    ],
  },
  {
    prompt: "Which layer becomes most exposed through agentic behavior?",
    answers: [
      { text: "Data", correct: false },
      { text: "Access", correct: false },
      { text: "Behavior", correct: false },
      { text: "All of the above - because agents move across layers dynamically", correct: true },
    ],
  },
  {
    prompt: "What does runtime governance mean in an agentic context?",
    answers: [
      { text: "Set permissions once at deployment", correct: false },
      { text: "Continuous authorization and revocation during execution", correct: true },
      { text: "Manual review after an incident", correct: false },
      { text: "Rotate credentials on a schedule", correct: false },
    ],
  },
  {
    prompt: "What is the most common blind spot in agent security today?",
    answers: [
      { text: "Lack of visibility into where agents operate", correct: false },
      { text: "Unclear ownership of responsibility", correct: false },
      { text: "No continuous behavioral monitoring", correct: false },
      { text: "All of the above", correct: true },
    ],
  },
  {
    prompt: "Can AI agents autonomously spawn or delegate to other agents?",
    answers: [
      { text: "Yes - multi-agent orchestration already exists", correct: true },
      { text: "No - still theoretical", correct: false },
      { text: "Only in research labs", correct: false },
      { text: "Only with explicit human approval every time", correct: false },
    ],
  },
  {
    prompt: "What does an 'agentic control plane' enable?",
    answers: [
      { text: "Unified visibility across agents", correct: false },
      { text: "Policy enforcement and posture assessment", correct: false },
      { text: "Runtime trust and governance", correct: false },
      { text: "All of the above", correct: true },
    ],
  },
]



// ============================================================
//  EDIT QUESTIONS HERE. Wording and options can change anytime.
//  Avoid adding/removing cards once people start submitting.
// ============================================================

window.EVENT = {
  brand: "SOFTER NYC × DFOS",
  date: "Dec 1 · Metalabel HQ",
  introTitle: "Collaborative creative futures, in the spirit of knowledge sharing.",
  introText: "Creative work rarely happens alone. Three cards: before, during and after a project. Take 2 minutes to answer, then share with the person next to you.",
  introNote: "Answers may show up anonymously on the screen tonight.",
  spaceLink: "https://softer.dfos.com"
};

window.CARDS = [
  {
    key: "before",
    label: "Before",
    share: "Who are you, what do you make, and where does your work happen?",
    choices: [
      { q: "How do your collaborations usually start?",
        options: ["DMs", "Mutual friends", "Group chats", "Open calls or residencies", "Events", "Commissions"] }
    ],
    text: "How do you start a collaboration, and how do you tell people about a project?"
  },
  {
    key: "during",
    label: "During",
    share: "What role do you usually take in a collaboration?",
    choices: [
      { q: "Where do you coordinate?",
        options: ["Group chats", "DMs", "Email", "Shared docs and folders", "Project management tools", "Video calls", "In person"] },
      { q: "And money?",
        options: ["Usually unpaid", "One person holds the budget", "We split it", "Grant or commission", "We sell the work", "We don't talk about it"] }
    ],
    text: "How do you keep a project coordinated once it's going? What works, and what falls apart?"
  },
  {
    key: "after",
    label: "After",
    share: "What are you working on right now?",
    choices: [
      { q: "How does a project get out into the world?",
        options: ["Social media", "Newsletter", "Launch event", "Website", "Shop or release platform", "Press", "It goes quiet"] }
    ],
    text: "Do you keep talking about it after? Where does the archive live?"
  }
];

window.END = {
  title: "Collaborate in 2027",
  text: "Tick a box and we'll reach out.",
  boxes: [
    { id: "directory", label: "Add me to the SOFTER collaborators directory" },
    { id: "project", label: "I want to submit a project to DFOS" },
    { id: "beta", label: "I'd like to beta test what DFOS is building next" }
  ],
  workingOn: "What are you working on now, and what would help?",
  thanksTitle: "Thank you.",
  thanksText: "Stay for drinks. We'll share what everyone wrote."
};

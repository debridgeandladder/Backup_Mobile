export const CREAETE_LEAD_QUESTIONS = [
  {
    name: "serviceType",
    question: "What type of service are you looking for?",
    options: [
    ],
  },
  // {
  //   name: "environment",
  //   question: "At what environment do you need the service?",
  //   options: ["Home", "Office", "Farm", "Industrial space"],
  // },
  {
    name: "urgency",
    question: "Is this an urgent situation?",
    options: ["Yes", "No"],
  },
  {
    name: "description",
    question: "Describe what you need",
  },
] as const;


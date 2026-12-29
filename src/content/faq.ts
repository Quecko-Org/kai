// The homepage's "Questions about Kai platform" section. One list for both the
// visible section (components/home/Faq.tsx) and the FAQPage structured data
// (lib/structured-data.ts), so the two are always the same text, word for
// word, as search engines require.
// Answers 2 to 6 are the final copy from the V1 fixes doc (N10, 3 Dec 2026).
// The last answer's quotation marks are curly on purpose.

export type FaqItem = { question: string; answer: string };

export const FAQ: FaqItem[] = [
  {
    question: "What is Kai platform?",
    answer:
      "Kai platform (kai.xyz) is one account for fiat, crypto and cards, with one balance to spend, trade and move. It is for individuals and for businesses.",
  },
  {
    question: "Which currencies can I hold with Kai?",
    answer:
      "Kai platform is built for multiple fiat currencies, including EUR, GBP and USD, with personal IBANs to receive, hold and send money. Major crypto and stablecoins sit in the same Kai account.",
  },
  {
    question: "Can I invest in stocks with Kai?",
    answer: "Stocks are part of Kai platform, in the same account as fiat and crypto.",
  },
  {
    question: "How do Kai cards work?",
    answer:
      "Kai platform includes prepaid virtual cards to spend online and in store. Each card is funded from the balances in the Kai account.",
  },
  {
    question: "What does Kailo do with my money?",
    answer:
      "Kailo, the Kai agent, answers questions about the money in the account, by text or voice, and prepares payments and moves. Nothing moves until the account owner approves. Personal data and documents are never sent to the AI model, and Kailo does not give investment advice.",
  },
  {
    question: "How do I join Kai?",
    answer:
      "Press “Become the First” to join the waitlist. Businesses can join the business waitlist for Kai Business.",
  },
];

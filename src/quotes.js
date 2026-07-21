// A small, built-in collection of public-domain quotes.
// Kept in-process on purpose: no database, no external API calls.
export const quotes = [
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { quote: "Premature optimization is the root of all evil.", author: "Donald Knuth" },
  { quote: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
  { quote: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { quote: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { quote: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { quote: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { quote: "Perfection is achieved when there is nothing left to take away.", author: "Antoine de Saint-Exupéry" },
];

// Return a uniformly random quote from the collection.
export function randomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

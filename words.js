export const WORDS = [
  "REACT", "WORDS", "GAMES", "LOGIC", "STATE",
  "HOOKS", "CLICK", "BOARD", "GREEN", "YELLOW",
  "MOUSE", "TILES", "INPUT", "VALID", "CODES"
];

export const getRandomWord = () => {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
};
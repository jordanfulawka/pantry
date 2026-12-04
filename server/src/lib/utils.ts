const validLetters = 'ABCDEFGHJKMNPQRSTUVWXYZ';
const validNumbers = '23456789';

function getRandomIndex(max: number) {
  return Math.floor(Math.random() * max);
}

function getRandomLetter() {
  return validLetters.charAt(getRandomIndex(validLetters.length));
}

function getRandomNumber() {
  return validNumbers.charAt(getRandomIndex(validNumbers.length));
}

function generateInviteCode() {
  return ''.concat(
    getRandomLetter(),
    getRandomLetter(),
    getRandomLetter(),
    getRandomLetter(),
    '-',
    getRandomNumber(),
    getRandomNumber(),
    getRandomNumber(),
  );
}

export { generateInviteCode };

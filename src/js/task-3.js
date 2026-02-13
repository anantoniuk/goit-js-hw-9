// Завдання 3
// Напиши функцію findLongestWord(string), яка приймає параметром довільний рядок (в рядку будуть тільки слова і прогалини) і повертає найдовше слово в цьому рядку.
function findLongestWord(string) {
  const words = string.split(" ");
  let theLongestWord = "";
  for (const word of words) {
    if (word.length > theLongestWord.length) {
      theLongestWord = word;
    }
  }
  return theLongestWord;
}

console.log(
  "Найбільше слово в реченні:",
  findLongestWord(
    "Єдина людина з якою ви повинні порівнювати себе це ви в минулому",
  ),
);

// Завдання 5
// Напиши функцію checkForSpam(message), приймаючу 1 параметр message — рядок. Функція перевіряє її на вміст слів spam і sale. Якщо знайшли заборонене слово, то функція повертає true, якщо заборонених слів немає функція повертає false. Слова в рядку можуть бути в довільному регістрі.

function checkForSpam(message) {
  const spamWords = ["spam", "sale"];
  const lowerMessage = message.toLowerCase();
  for (const word of spamWords) {
    if (lowerMessage.includes(word)) {
      return true;
    }
  }
  return false;
}
console.log(checkForSpam("edfkjg ldkfg djfhg SAle sjdh"));

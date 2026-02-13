// Завдання 1
// Напиши функцію logItems(array), яка отримує масив і використовує цикл for, який для кожного елемента масиву буде виводити в консоль повідомлення в форматі [номер елемента] - [значення елемента].
// Нумерація повинна починатися з 1. Наприклад, для першого елемента масиву ['Mango', 'Poly', 'Ajax'] з індексом 0 буде виведено '1 - Mango', а для індексу 2 виведе '3 - Ajax'.

const logItems = function (array) {
  for (let i = 0; i < array.length; i++) {
    const element = array[i];
    const number = i + 1;
    console.log(`${number} - ${element}`);
  }
};

const arr = ["Mango", "Poly", "Ajax"];
logItems(arr);

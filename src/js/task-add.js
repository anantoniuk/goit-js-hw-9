// task 3
// Напишіть функцію mul(n, m), яка приймає два аргументи і повертає добуток, суму і різницю цих аргументів. Перевірте її роботу.
function mul(n, m) {
  let resMul = 0;
  let resAdd = 0;
  let resSub = 0;
  resMul = n * m;
  resAdd = n + m;
  resSub = n - m;
  return `Добуток: ${resMul}; сума: ${resAdd}; різниця: ${resSub};`;
}

console.log(mul(2, 5));

// Творчі завдання~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// task 1
// Напиши функцію яка повертає середнє значення з масиву чисел:
//  У цій функції ми передаємо масив чисел в якості параметру, обчислюємо їхню суму та повертаємо середнє значення.
const numberArray = [2, 39, 4, 65, 59, 41, 1];
const average = function (array) {
  let sum = 0;
  for (const number of array) {
    sum += number;
  }
  return sum / array.length;
};

console.log(average(numberArray));

// task 2
// Напиши функцію яка повертає буль як результат перевірки числа на парність:
// console.log(isEven(4)); // true
// console.log(isEven(3)); // false
//  У цій функції ми перевіряємо, чи є передане число парним, повертаючи true якщо так, та false у протилежному випадку.
function isEven(number) {
  if (number % 2 !== 0) {
    return false;
  }
  return true;
}
console.log(isEven(4));
console.log(isEven(3));

// task 3
// Напиши функцію яка повертає найбільше число в масиві:
// let array = [1, 3, 2, 5, 4];
// let max = findMaxNumber(array);
// console.log(max); // 5
//  У цій функції ми проходимо по масиву чисел та знаходимо найбільше число. Його повертаємо як результат функції.
let array = [1, 3, 2, 5, 4];
function findMaxNumber(arr) {
  let maxNum = arr[0];
  for (const num of arr) {
    if (maxNum < num) {
      maxNum = num;
    }
  }
  return maxNum;
}
let max = findMaxNumber(array);
console.log(max);
// task4
// Напиши функцію яка повертає факторіал числа:

const factorial = function (number) {
  let resFuctorial = 1;
  for (let i = 1; i <= number; i++) {
    resFuctorial = resFuctorial * i;
  }
  return resFuctorial;
};

console.log(factorial(5));

// Супертворчі завдання~~~~~~~~~~~~~~~~~~~~~~
// // task 1
// Напиши функцію logItems(items) для перебора і логування массива
function logItems(items) {
  for (const item of items) {
    console.log(item);
  }
}

logItems(["Mango", "Kiwi", "Poly", "Ajax"]);
logItems([1, 2, 3, 4, 5]);
logItems(["клавиатура", "наушники", "часы"]);

// // task 2
// Напиши функцію пошуку логіна
//  - Якщо логіна немає, вивести повідомлення 'Користувач [логін] не знайдено.'
//  - Якщо знайшли логін, вивести повідомлення 'Користувач [логін] знайдено.'
const logins = ["m4ngoDoge", "k1widab3st", "poly1scute", "aj4xth3m4n"];
const loginToFind = "aj4xth3m4n";
const isLoginExist = function (arrLogins, login) {
  for (const userLogen of arrLogins) {
    if (userLogen === login) {
      return `Користувач ${login} знайдено`;
    }
  }
  return `Користувач ${login} не знайдено`;
};
console.log(isLoginExist(logins, loginToFind));
// task 3
// Напиши функцию findSmallesNumber(numbers) пошуку самого маленького числа в масиві, при умові, що числа унікальні (не повторюються).

function findSmallesNumber(numbers) {
  let smallerNum = numbers[0];
  for (const num of numbers) {
    if (smallerNum > num) {
      smallerNum = num;
    }
  }
  return smallerNum;
}
console.log(findSmallesNumber([3, 8, 12, -2, 15]));
console.log(findSmallesNumber([100, 54, 8, 12, 47]));
console.log(findSmallesNumber([7, 21, 84, 15, 4]));

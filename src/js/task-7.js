// Завдання 7 — додаткове, виконувати не обов'язково
// Є масив logins з логінами користувачів. Напиши скрипт додавання логіна в масив logins. Логін, який додається повинен:
// проходити перевірку на довжину від 4 до 16-ти символів включно
// бути унікальним, тобто бути відсутнім в масиві logins
// Розбий завдання на підзадачі за допомогою функцій.
// Напиши функцію isLoginValid(login), в якій перевір кількість символів параметра login і поверни true або false в залежності від того, чи потрапляє довжина параметра в заданий діапазон від 4-х до 16-ти символів включно.
// Напиши функцію isLoginUnique(allLogins, login), яка приймає список всіх логінів і логін, який додається, як параметри і перевіряє наявність login в массиве allLogins, повертає true якщо такого логіна ще немає і false якщо логін вже використовується.
// Напиши функцію addLogin(allLogins, login) яка:
// Приймає новий логін і масив всіх логінів як параметри
// Перевіряє валідність логіна використовуючи допоміжну функцію isLoginValid
// Якщо логін не валідний, припинити виконання функції addLogin і повернути радок 'Помилка! Логін повинен бути від 4 до 16 символів'
// Якщо логін валідний, функція addLogin перевіряє унікальність логіна за допомогою функції isLoginUnique
// Якщо isLoginUnique поверне false, тоді addLogin Не додає логін в массив масив і повертає рядок 'Такий логін уже використовується!'
// Якщо isLoginUnique поверне true, addLogin додає новий логін в logins і повертає рядок 'Логін успішно доданий!'
// 🔔 Принцип єдиної відповідальності функції — кожна функція робить щось одне. Це дозволяє перевикористати код і змінювати логіку роботи функції тільки в одному місці, не зачіпаючи роботу програми в цілому.
// Предикатні функції повертають тільки true або false. Такі функції прийнято називати починаючи з is: isLoginUnique і isLoginValid в нашому випадку.
// isLoginUnique тільки перевіряє чи є такий логін в масиві і повертає true або false.
// isLoginValid тільки перевіряє чи валідний логін і повертає true або false.
// addLogin додають чи не додають логін в масив. При цьому для перевірок умови додавання використовує результати викликів інших функцій — isLoginUnique і isLoginValid.

const logins = [
  "SunnyDay",
  "TechMaster",
  "Code1234",
  "GreenLeaf",
  "HappyUser16",
];

// варіант без циклу~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// const login = prompt("Введіть логін");

// // 01
// function isLoginValid(login) {
//   if (login.length < 4 || login.length > 16) {
//     return false;
//   }
//   return true;
// }

// // 02
// function isLoginUnique(allLogins, login) {
//   for (const userLogin of allLogins) {
//     if (login === userLogin) {
//       return false;
//     }
//   }
//   return true;
// }

// // 03
// function addLogin(allLogins, login) {
//   const valid = isLoginValid(login);
//   if (!valid) {
//     return "Помилка! Логін повинен бути від 4 до 16 символів";
//   }
//   const unique = isLoginUnique(allLogins, login);
//   if (!unique) {
//     return "Такий логін уже використовується!";
//   }
//   if (valid && unique) {
//     logins.push(login);
//     return "Логін успішно доданий!";
//   }
// }

// const result = addLogin(logins, login);
// console.log(result);

// варіант з циклу~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
while (true) {
  const login = prompt("Введіть логін");
  if (login === null) {
    alert("Ви відмінили введення логіну");
    break;
  }
  const result = addLogin(logins, login);
  alert(result);
  if (result === "Логін успішно доданий!") {
    break;
  }
}
// 01
function isLoginValid(login) {
  if (login.length < 4 || login.length > 16) {
    return false;
  }
  return true;
}

// 02
function isLoginUnique(allLogins, login) {
  for (const userLogin of allLogins) {
    if (login === userLogin) {
      return false;
    }
  }
  return true;
}

// 03
function addLogin(allLogins, login) {
  const valid = isLoginValid(login);
  if (!valid) {
    return "Помилка! Логін повинен бути від 4 до 16 символів";
  }
  const unique = isLoginUnique(allLogins, login);
  if (!unique) {
    return "Такий логін уже використовується!";
  }
  if (valid && unique) {
    logins.push(login);
    return "Логін успішно доданий!";
  }
}

// Задание 2
const langs = ['js', 'css', 'jq', 'python', 'c++', 'React'];
console.log("Задание 2 (первый):", langs[0]);
console.log("Задание 2 (последний):", langs[langs.length - 1]);

// Задание 3
const fruits = ["Apple", "Orange", "Banana", "Pineapple", "Cherry"];
fruits.sort((a, b) => b.length - a.length);
console.log("Задание 3 (самое длинное):", fruits[0]);
console.log("Задание 3 (массив):", fruits);

// Задание 4
const nums = [1, 2, 3, 4, 5];
const newNums = nums.slice(1, 4); // используем slice, чтобы не испортить массив, или splice
console.log("Задание 4:", newNums);

// Задание 5
const words = ["один", "два", "три", "четыре"];
words.push(words.shift());
console.log("Задание 5:", words);

// Задание 6
const arrNum = [0, -11, 121, 3, 18];
console.log("Задание 6 (макс):", Math.max(...arrNum));

// EXTRA
const extra = ['a', 'b', 'c'];
const first = extra[0];
const len = extra.length;
for (let i = 0; i < len; i++) {
  extra.push(first);
}
console.log("EXTRA:", extra);
const langs = ['js', 'css', 'jq', 'python', 'c++', 'React'];

console.log(langs[0]); // Выведет 'js'

const last = langs[langs.length - 1]; // Берем длину (6) и минус 1, получаем индекс 5
console.log(last); // Выведет 'React'


const fruits = ["Apple", "Orange", "Banana", "Pineapple", "Cherry"];

// Сортируем: b.length - a.length заставит длинные слова встать в начало
fruits.sort((a, b) => b.length - a.length);

console.log(fruits[0]); // Самое длинное (теперь оно первое)
console.log(fruits);    // Весь список по убыванию



const nums = [1, 2, 3, 4, 5];
// Начинаем с индекса 1 (это цифра 2) и вырезаем 3 элемента подряд
const part = nums.splice(1, 3); 

console.log(part); // [2, 3, 4]



const items = ["один", "два", "три", "четыре"];

// shift() удаляет самый первый элемент и "отдает" его нам
const firstItem = items.shift(); 

// push() добавляет то, что мы забрали, в самый конец
items.push(firstItem);

console.log(items); // ["два", "три", "четыре", "один"]




const arr = [0, -11, 121, 3, 18];
const max = Math.max(...arr); // Три точки обязательны!

console.log(max); // 121



const symbols = ['a', 'b', 'c'];
const first = symbols[0]; // Запомнили 'a'
const count = symbols.length; // Запомнили, что их было 3

for (let i = 0; i < count; i++) {
    symbols.push(first); // Добавляем 'a' три раза
}

console.log(symbols); // ['a', 'b', 'c', 'a', 'a', 'a']

console.log()
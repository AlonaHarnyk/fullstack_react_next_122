/**
 * Узагальнені типи (generics)
 */

/* ---------- 1. Базова generic-функція ---------- */
function identity<T>(value: T): T {
  return value;
}

const n = identity<number>(42); // T виводиться як number
const s = identity<string>("hello"); // T виводиться як string

const logger = <T, Y>(a: T, b: Y): T | Y => {
  console.log(a);
  console.log(b);
  return a;
};

logger<number, string>(5, "a");
logger<string, boolean>("test", true);

/* ---------- 2. Generics з масивами ---------- */
function firstElement<T>(arr: T[]): T {
  return arr[0];
}

const firstNum = firstElement<number>([10, 20, 30]);

const firstStr = firstElement<string>(["Alice", "Bob"]);
console.log(firstNum, firstStr);

/* ---------- 3. Обмеження ---------- */

// interface Teacher {
//   name: string;
//   students: string[];
// }

// interface Student {
//   name: string;
//   teacher: string;
// }

// function createHelloMessage<T extends { name: string }>(user: T) {
//   console.log(`Hello, ${user.name}`);
// }

// createHelloMessage<Teacher>({ name: "Olha", students: ["John", "Ann"] });
// createHelloMessage<Student>({ name: "Olha", teacher: "Olha" });

// function logLength<T extends { length: number }>(arg: T): number {
//   console.log("length:", arg.length);
//   return arg.length;
// }

// logLength([1, 2, 3]);
// logLength("hello world");
// logLength(42); // помилка: number не має length

/* ---------- 4. Дженерик інтерфейс: узагальнений тип API відповіді ---------- */
interface ApiResponse<T> {
  data: T;
  status: number;
}

interface Todo {
  id: number;
  title: string;
}

const todosResponse: ApiResponse<Todo[]> = {
  data: [
    { id: 1, title: "Learn generics" },
    { id: 2, title: "Learn enums" },
  ],
  status: 200,
};

// todosResponse.data[0].id;

const oneTodoResponse: ApiResponse<Todo> = {
  data: { id: 1, title: "Learn generics" },
  status: 200,
};

// oneTodoResponse.data.title

const oneTodoImageUrlResponse: ApiResponse<string> = {
  data: "https://i.imgur.com/OvMZBs9.jpeg",
  status: 200,
};

// /* ---------- 4. Practice ---------- */

// function saveToStorage<T>(key: string, value: T): void {
//   localStorage.setItem(key, JSON.stringify(value));
// }

// saveToStorage("user", "Jacob Peterson");
// saveToStorage("clicks", 8);
// saveToStorage("clicks", [8]);

// function loadFromStorage<T>(key: string): null | T {
//   const item = localStorage.getItem(key);
//   if (item !== null) {
//     return JSON.parse(item);
//   }
//   return null;
// }

// const user = loadFromStorage<string>("user");
// const clicks = loadFromStorage<number>("clicks");

function max<T>(array: T[], selector: (item: T) => number): T {
  return array.reduce((prev, curr) =>
    selector(curr) > selector(prev) ? curr : prev
  );
}

interface Product {
  name: string;
  price: number;
}

const products = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 800 },
];

const mostExpensive = max<Product>(products, (p) => p.price);
// → { name: "Laptop", price: 1000 }

interface User {
  displayName: string;
  age: number;
}

const users = [
  { displayName: "Poly", age: 5 },
  { displayName: "Jacob", age: 20 },
];

const oldestUser = max<User>(users, (u) => u.age);
// → { displayName: "Jacob", age: 20 }

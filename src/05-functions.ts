/**
 * - Типізація функцій
 * - Типізація аргументів
 * - Тип значення, яке повертає функція
 * - Опціональні параметри
 * - Типізація методів
 */

// function add(a: number, b: number): number {
//   return a + b;
// }

// add(1, 2);

// function add1(a: number, b: number): void {
//   console.log(a + b);
// }

// add1(1, 2);

/***************** 1 *****************/

interface User {
  username: string;
  age: number;
}

const userCollection: User[] = [
  { username: "poly", age: 20 },
  { username: "jacob", age: 30 },
  { username: "mango", age: 25 },
];

function getUserNames(users: User[]): number[] {
  return users.map((user) => user.age);
}

const names = getUserNames(userCollection);

/***************** 2 *****************/
function greet(username: string, age?: number): void {
  if (age !== undefined) {
    console.log(`hello, ${username}, who is ${age} years old`);
  } else {
    console.log(`hello, ${username}`);
  }
}

greet("poly", 15);

greet("jacob");

/***************** 3 *****************/
interface User2 {
  username: string;
  greet: (message: string) => void;
}

const jacob: User2 = {
  username: "Jacob",
  greet(message) {
    console.log(message);
  },
  // greet: (message) => {
  //   console.log(message);
  // },
};

jacob.greet("Welcome");

/***************** 4 *****************/
interface Player {
  username: string;
  isOnline: boolean;
}

const allPlayers: Player[] = [
  { username: "poly", isOnline: false },
  { username: "jacob", isOnline: true },
  { username: "adrian", isOnline: false },
];

interface GamePlatform {
  getOnlinePlayers: (players: Player[]) => Player[];
  getPlayerNames: (players: Player[]) => string[];
}

const platform: GamePlatform = {
  getOnlinePlayers(players) {
    return players.filter((player) => player.isOnline);
  },
  getPlayerNames(players) {
    return players.map((player) => player.username);
  },
};

platform.getOnlinePlayers(allPlayers);
platform.getPlayerNames(allPlayers);

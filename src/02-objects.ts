/**
 * - Типізація об'єктів
 * - Використання interface
 * - Опціональні (?) та readonly поля
 */

interface User {
  isOnline: boolean;
  friendsCount?: number;
  age: number;
  readonly id: string;
  username: string;
  email: string;
}

// type User = {
//   isOnline: boolean;
//   friendsCount?: number;
//   age: number;
//   readonly id: string;
//   username: string;
//   email: string;
// };

const jacob: User = {
  id: "id-123", // тільки для читання
  username: "Jacob",
  email: "j.mercer@mail.com",
  isOnline: false,
  friendsCount: 100, // опціональне поле
  age: 30,
};

const poly: User = {
  id: "id-456", // тільки для читання
  username: "Poly",
  email: "p.makko@mail.com",
  isOnline: true,
  age: 20,
};

poly.age = 50;
// poly.id = "123";

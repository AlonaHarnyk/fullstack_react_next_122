// let a: null = null;

// console.log(typeof a); // object

// interface TestUser {
//   isOnline: boolean;
//   friendsCount?: number;
//   age: number;
//   readonly id: string;
//   username: string;
//   email: string;
// }

// interface SuperTestUser extends TestUser {
//   hobbies: string[];
// }

// interface TestUser {
//   hobbies: string[];
// }

// const olga: TestUser = {
//   // id: "id-123", // тільки для читання
//   // username: "Jacob",
//   email: "j.mercer@mail.com",
//   isOnline: false,
//   friendsCount: 100, // опціональне поле
//   age: 30,
//   hobbies: ["reading"],
// };

// type TestUser = {
//   isOnline: boolean;
//   friendsCount?: number;
//   age: number;
//   readonly id: string;
//   username: string;
//   email: string;
// };

// type TestUser1 = {
//   hobbies: string[];
// };

// type SuperTestUser = TestUser & TestUser1;

// const olga: SuperTestUser = {
//   id: "id-123", // тільки для читання
//   username: "Jacob",
//   email: "j.mercer@mail.com",
//   isOnline: false,
//   friendsCount: 100, // опціональне поле
//   age: 30,
//   hobbies: ["reading"],
// };

// interface ExtraUser {
//   isOnline: boolean;
//   friendsCount?: number;
//   age: number;
//   readonly id: string;
//   username: string;
//   email: string;
// }

// interface ExtraUser1 {
//   age: number;
//   readonly id: string;
//   username: string;
//   email: string;
// }

// type A = Omit<ExtraUser, "isOnline" | "friendsCount">;

// const ann: Omit<ExtraUser, "isOnline" | "friendsCount"> = {
//   email: "j.mercer@mail.com",
//   age: 30,
//   id: "id-123", // тільки для читання
//   username: "Jacob",
// };

// const olena: Pick<ExtraUser, "email" | "age" | "id" | "username"> = {
//   email: "j.mercer@mail.com",
//   age: 30,
//   id: "id-123", // тільки для читання
//   username: "Jacob",
// };

// interface User100 {
//   email: string;
//   age: number;
//   id: string;
//   username: string;
// }

// let key: keyof User100;

// key = "email";

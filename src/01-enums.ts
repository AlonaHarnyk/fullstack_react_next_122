/**
 * Перелічення (enum) - це список іменованих констант, які можна використовувати як змінні.
 *
/* ---------- 1. Union type vs Enum (строкові значення) ---------- */
// Рекомендується починати з union type:
type StatusUnion = "pending" | "fulfilled" | "rejected";

// Якщо потрібен runtime-об'єкт (наприклад для перебору або передачі в коді):
enum Status {
  Pending = "pending",
  Fulfilled = "fulfilled",
  Rejected = "rejected",
}

// Використання union type (тип лише для перевірки компілятором):
let s1: StatusUnion = "pending";
// s1 = "unknown"; // помилка: невалідне значення

// Використання enum (є значення в runtime):
let s2: Status = Status.Pending;
// console.log(StatusEnum.Pending) // => "pending"

/* ---------- 2. Numeric enums і зворотне відображення ---------- */
type CodeUnion = 200 | 201 | 400 | 500;

enum HTTPCode {
  Success = 200,
  Created = 201,
  BadRequest = 400,
  ServerError = 500,
}

const code1: CodeUnion = 200;

const code2: HTTPCode = HTTPCode.Success;

// Numeric enums мають двостороннє відображення: HTTPCode[200] === "Success"
// console.log(HTTPCode[200]);

/* ---------- 3. String enums (стабільні і зрозумілі) ---------- */
// type RoleUnion = "admin" | "user" | "guest";

enum Role {
  Admin = "admin",
  User = "user",
  Guest = "guest",
}

// let role: Role = Role.User;

// role = Role.Admin;

// interface User {
//   username: string;
//   role: Role; // використовуємо enum як тип і як значення
// }

// const user: User = {
//   username: "jacob",
//   role: Role.Guest,
// };

/* ---------- 4. Enum у switch/case ---------- */
function handleStatus(s: Status) {
  switch (s) {
    case Status.Pending:
      return "Waiting";
    case Status.Fulfilled:
      return "Done";
    case Status.Rejected:
      return "Failed";
  }
}

const statusText = handleStatus(Status.Pending);
console.log(statusText);

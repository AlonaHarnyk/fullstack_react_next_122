/**
 * - Union
 * - Літеральні типи
 */

interface User {
  username: string;
}

let user: User | null = null;

user = { username: "Ann" };

/***************** 1 *****************/
// "pending", "shipped", "delivered", "canceled"

type OrderDelivery = "pending" | "shipped" | "delivered" | "canceled";

let status: OrderDelivery = "pending";
status = "delivered";

/***************** 2 *****************/
// delivery: "drone", "courier", "pickup"
// deliveryTime: "morning", "afternoon", "evening"

type DeliveryTime = "morning" | "afternoon" | "evening";

interface Order {
  username: string;
  email: string;
  total: number;
  delivery: "drone" | "courier" | "pickup";
  deliveryTime: DeliveryTime;
  status: string;
}

const order: Order = {
  username: "Jacob",
  email: "j.mercer@mail.com",
  total: 120,
  delivery: "courier",
  deliveryTime: "morning",
  status: "shipped",
};

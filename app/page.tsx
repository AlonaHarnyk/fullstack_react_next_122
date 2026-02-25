import axios from "axios";

axios.defaults.baseURL = "http://localhost:3000/api";

export default async function Home() {
  // const res = await axios.get("/my-first-route");

  return (
    <div>
      <p>Welcome to tasks app!</p>
    </div>
  );
}

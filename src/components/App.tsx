// import axios from "axios";
// import { useState, useEffect } from "react";
import { useLocalStorage } from "usehooks-ts";
import Sidebar from "./Sidebar";
// import Timer from "./Timer";

export default function App() {
  // const [user, setUser] = useState(null);
  // const [count, setCount] = useState(1);
  // const [date, setDate] = useState(Date.now());

  // const [isTimerVisible, setIsTimerVisible] = useState(false);

  // const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
  //   const savedState = localStorage.getItem('sidebar-state')
  //   if (savedState) {
  //      return JSON.parse(savedState)
  //   }
  //  return false
  // });

  // useEffect(() => {
  //   localStorage.setItem("sidebar-state", JSON.stringify(isSidebarOpen));
  // }, [isSidebarOpen]);

  // console.log("render");

  // useEffect(() => {
  //   console.log("useEffect");
  //   const fetchUser = async () => {
  //     const res = await axios.get(`https://swapi.info/api/people/${count}`);
  //     setUser(res.data);
  //   };
  //   fetchUser();
  //   // axios.get('https://swapi.info/api/people/1').then(res => setUser(res.data))

  //   // return () => {
  //   //   console.log('here')
  //   // }
  // }, [count]);

  const [isSidebarOpen, setIsSidebarOpen] = useLocalStorage('sidebar-state', false)

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      <h1>Side effects</h1>
      <button onClick={openSidebar}>Open sidebare</button>
      {isSidebarOpen && <Sidebar onClose={closeSidebar} />}
      {/* <button onClick={() => setIsTimerVisible(!isTimerVisible)}>Toggle timer</button>
      {isTimerVisible && <Timer />} */}
      {/* <button onClick={() => setCount(count + 1)}>Count: {count}</button> */}
      {/* <button onClick={() => setDate(Date.now())}>Date: {date}</button> */}
      {/* {user && <pre>{JSON.stringify(user, null, 2)}</pre>} */}
    </>
  );
}

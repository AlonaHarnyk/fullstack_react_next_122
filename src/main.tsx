import { createRoot } from "react-dom/client";
import "./index.css";
import App from './components/App'
// import avatar from './assets/app-logo.png'

// const userName = "Jackies";

// const isOnline = false;

// const numbers = [1, 2, 3];

// const jsxMarkup = (
//   <>
//     {/* <ul>
//       {numbers.map((value) => (
//         <li key={value}>
//           <p>{value}</p>
//         </li>
//       ))}
//     </ul> */}
//     {/* {isOnline && <p>Hello</p>} */}
//     {/* {isOnline ? <p>Hello!</p> : <div>Inactive</div>}
//     <p>{isOnline ? 'Hello' : 'Inactive'}</p> */}
//     {/* {null}
//     {undefined}
//     {true}
//     {false} */}
//     {/* <img src="https://i.imgflip.com/5glqrg.jpg" alt={userName} width={320} />
//     <img src={avatar} width={80}/>
//     <p>HTML in JS? What kind of black magic is this? 🧙‍♂️</p>
//     <p>
//       This is <strong>JSX (JavaScript XML)</strong> — and yes, you really get
//       used to it.
//     </p> */}
//   </>
// );

// createRoot(document.getElementById("root") as HTMLDivElement).render(jsxMarkup);


createRoot(document.getElementById("root") as HTMLDivElement).render(<App/>);

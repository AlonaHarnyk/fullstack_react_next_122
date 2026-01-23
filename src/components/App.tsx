import OrderForm from "./OrderForm";


export default function App() {
  return (
    <>
      <OrderForm />
      {/* <Parent>{(value) => {
        return <div>Hello, {value}</div>
      }}</Parent> */}
    </>
  );
}


// function Parent({ children }) {
//   console.log(children)
//   const value = 'Ann'
//   return <section>{ children(value)}</section>
// }

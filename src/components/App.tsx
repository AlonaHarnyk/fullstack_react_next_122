import Header from "./Header/Header";
import Section from "./Section";
// import CatInfo from "./CatInfo";
import CatsList from "./CatsList";
import Footer from "./Footer";

import cats from "../cats.json";

export default function App() {
  return (
    <>
      <Header />
      <main>
        {/* <CatInfo cat={cats[0]} />
        <CatInfo cat={cats[1]} />
        <CatInfo cat={cats[2]} /> */}
        {/* <ul>
          {cats.map((cat) => (
            <li key={cat.id}>
              <CatInfo cat={cat} />
            </li>
          ))}
        </ul> */}
        <Section title='Available cats'>
          <CatsList cats={cats.filter((cat) => cat.available)} />
        </Section>
        <Section title="Taken cats">
          <CatsList cats={cats.filter((cat) => !cat.available)} />
        </Section>
        <Section>
          <p>Test</p>
        </Section>
      </main>
      <Footer/>
    </>
  );
}

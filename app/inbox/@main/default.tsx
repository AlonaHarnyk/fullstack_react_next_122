export default async function Inbox() {
  await new Promise((r) => setTimeout(r, 3000));
  return <p>Inbox</p>;
}

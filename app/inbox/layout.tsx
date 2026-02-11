export default function InboxLayout({
  // children,
  sidebar,
  main,
}: Readonly<{
  // children: React.ReactNode;
  sidebar: React.ReactNode;
  main: React.ReactNode;
}>) {
  return (
    <div style={{ display: "flex", gap: 12, border: "1px solid red" }}>
      <aside style={{ backgroundColor: "lightblue" }}>{sidebar}</aside>
      <div style={{ backgroundColor: "teal" }}>{main}</div>
      {/* <div style={{backgroundColor: 'teal'}}>{children}</div> */}
    </div>
  );
}

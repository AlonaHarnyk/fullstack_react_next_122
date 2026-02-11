interface InfoProps {
  params: Promise<{ slug: string[] }>;
}

export default async function Info({ params }: InfoProps) {
  const { slug } = await params;
  console.log(slug);
  const mark = slug[0];
  const model = slug[1];
  const engine = slug[2];

  return (
    <>
      <p>Mark: {mark}</p>
      <p>Model: {model}</p>
      <p>Engine: {engine}</p>
    </>
  );
}

export const Article = (prop: { title: string; date: string; content: React.ReactNode }) => (
  <main className="bg-background text-foreground w-11/12 lg:w-10/12 xl:w-7/12 mx-auto">
    <section className="mt-32 space-y-10">
      <div className="space-y-1">
        <h1 className="text-4xl font-grotesk">{prop.title}</h1>
        <p>{prop.date}</p>
        <div className="font-sans mt-5">{prop.content}</div>
      </div>
    </section>
  </main>
);

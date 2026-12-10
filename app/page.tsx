export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center gap-6 px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance">Vinci Eco Drive</h1>
      <p className="text-lg text-muted-foreground text-pretty">
        Our new website is under construction. Meanwhile, you can reach the team at{" "}
        <a className="underline underline-offset-4 hover:text-foreground" href="mailto:contact@vinciecodrive.fr">
          contact@vinciecodrive.fr
        </a>
        .
      </p>
    </main>
  );
}

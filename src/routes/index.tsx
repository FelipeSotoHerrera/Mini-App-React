import { createFileRoute } from "@tanstack/react-router";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TaskList } from "@/components/TaskList";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Lista de tareas · Mi Primera App React" },
      {
        name: "description",
        content:
          "Mini app React con useState: lista de tareas interactiva y cambiador de tema claro/oscuro.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-10 px-5 py-10 sm:py-16">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[image:var(--gradient-hero)] text-2xl shadow-[var(--shadow-playful)]"
          >
            ✨
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Semana 4 · IPG
            </p>
            <p className="font-display text-lg font-black text-foreground">Lista de Tareas</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <section className="text-center sm:text-left">
        <h1 className="font-display text-4xl font-black leading-[1.05] text-foreground sm:text-6xl">
          Tu Lista,{" "}
          <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">
            tu mente creativa!!
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:mx-0 sm:text-lg">
          Una pequeña app construida con React, componentes y{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
            useState
          </code>
          . Añade tareas, márcalas como completadas y cambia el tema cuando quieras.
        </p>
      </section>

      <TaskList />

      <footer className="pb-4 text-center text-xs text-muted-foreground">
        Hecho con 💖 en React · Desarrollado por Felipe Soto
      </footer>
    </main>
  );
}
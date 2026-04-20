import { useState, type FormEvent } from "react";

type Task = {
  id: string;
  text: string;
  done: boolean;
  color: string;
};

const COLORS = [
  "oklch(0.85 0.18 350)",
  "oklch(0.85 0.16 200)",
  "oklch(0.88 0.18 100)",
  "oklch(0.85 0.18 30)",
  "oklch(0.82 0.18 280)",
];

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", text: "Estudiar React y useState", done: true, color: COLORS[0] },
    { id: "2", text: "Construir mi primera app ✨", done: true, color: COLORS[1] },
    { id: "3", text: "Subir el proyecto a GitHub", done: true, color: COLORS[2] },
    { id: "4", text: "Ejecutar proyecto de manera Local", done: true, color: COLORS[3] },
    { id: "5", text: "Que el Profesor revise el proyecto también en ejecución de manera local", done: false, color: COLORS[4] }
  ]);
  const [input, setInput] = useState("");

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text,
        done: false,
        color: COLORS[prev.length % COLORS.length],
      },
    ]);
    setInput("");
  };

  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const removeTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <section
      aria-labelledby="tasks-heading"
      className="rounded-[var(--radius)] border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8"
    >
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="tasks-heading" className="text-2xl font-black text-card-foreground sm:text-3xl">
            Mis tareas
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {remaining === 0
              ? "¡Todo hecho! 🎉"
              : `Te quedan ${remaining} ${remaining === 1 ? "tarea" : "tareas"}`}
          </p>
        </div>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
          {tasks.length} en total
        </span>
      </header>

      <form onSubmit={addTask} className="mb-6 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="new-task" className="sr-only">
          Nueva tarea
        </label>
        <input
          id="new-task"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="¿Qué quieres lograr hoy?"
          className="flex-1 rounded-full border border-border bg-input px-5 py-3 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-[color-mix(in_oklab,var(--primary)_25%,transparent)]"
        />
        <button
          type="submit"
          className="rounded-full bg-[image:var(--gradient-hero)] px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-playful)] transition-transform hover:scale-105 active:scale-95"
        >
          Añadir +
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border py-10 text-center text-muted-foreground">
          Sin tareas todavía. ¡Añade la primera!
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="group flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-3 transition-all hover:translate-x-1 hover:shadow-[var(--shadow-soft)]"
            >
              <button
                onClick={() => toggleTask(task.id)}
                aria-label={task.done ? "Marcar como pendiente" : "Marcar como completada"}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold transition-transform hover:scale-110"
                style={{
                  backgroundColor: task.color,
                  color: "oklch(0.22 0.05 280)",
                }}
              >
                {task.done ? "✓" : ""}
              </button>
              <span
                className={`flex-1 text-base transition-all ${
                  task.done
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }`}
              >
                {task.text}
              </span>
              <button
                onClick={() => removeTask(task.id)}
                aria-label="Eliminar tarea"
                className="rounded-full px-3 py-2 text-xs font-semibold text-destructive opacity-60 transition-all hover:bg-destructive hover:text-destructive-foreground hover:opacity-100"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

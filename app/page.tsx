"use client";

import { useRouter } from "next/navigation";
import { Button } from "../components/Button";
import { TaskGrid } from "../components/TaskGrid";
import React from "react";
import { Task } from "@/lib/types";

export default function Home() {
  const router = useRouter();

  const [tasks, setTasks] = React.useState<Array<Task>>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    try {
      fetch("http://localhost:4000/tasks")
        .then((res) => res.json())
        .then((data) => setTasks(data))
        .finally(() => setLoading(false));
    } catch (e) {
      console.log("error while fetching: ", e);
    }
  }, []);

  const handleDelete = async (id: string) => {
    await fetch(`http://localhost:4000/tasks/${id}`, { method: "DELETE" });
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleToggleComplete = async (id: string) => {
    const task = tasks.find((t) => t.id === id);

    if (!task) return;

    const updated = { ...task, completed: !task.completed };

    await fetch(`http://localhost:4000/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });

    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="relative w-full flex flex-col justify-center items-center">
      <Button className="mt-9" onClick={() => router.push("/create")}>
        Create Task
      </Button>

      <TaskGrid
        tasks={tasks}
        handleDelete={handleDelete}
        handleComplete={handleToggleComplete}
        className="mt-[66px]"
      />
    </div>
  );
}

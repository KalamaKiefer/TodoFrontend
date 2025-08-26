"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowIcon } from "@/icons/Arrow";
import { Button } from "@/components/Button";
import Link from "next/link";
import clsx from "clsx";
import { Task } from "@/lib/types";

type ColorType =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "indigo"
  | "purple"
  | "pink"
  | "brown";

export default function EditTaskPage() {
  const router = useRouter();
  const params = useParams();
  const taskId = params.id as string;

  const [task, setTask] = React.useState<Task | null>(null);
  const [title, setTitle] = React.useState("");
  const [activeColor, setActiveColor] = React.useState<ColorType>("red");
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchTask() {
      const res = await fetch(`http://localhost:4000/tasks/${taskId}`);

      if (res.ok) {
        const data = await res.json();

        setTask(data);
        setTitle(data.title);
        setActiveColor(data.color);
      } else {
        console.log("error fetching task in edit page");
      }

      setLoading(false);
    }
    fetchTask();
  }, [taskId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch(`http://localhost:4000/tasks/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title,
        color: activeColor,
        completed: task?.completed,
      }),
    });

    router.push("/");
  };

  if (loading) return <p>Loading...</p>;
  if (!task) return <p>Task not found</p>;

  return (
    <div className="relative w-3/4 lg:w-1/2 flex flex-col items-start justify-start gap-12 pt-28 lg:pt-[171px]">
      <Link href={"/"}>
        <ArrowIcon />
      </Link>

      <form onSubmit={handleSave} className="flex flex-col gap-6 w-full">
        <label className="flex flex-col gap-3">
          <p className="font-bold text-[14px] text-blue">Title</p>
          <input
            type="text"
            placeholder="Ex: Brush your teeth"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-lg bg-inputbg placeholder:text-lightGray placeholder:text-[14px] placeholder:font-[400] placeholder:opacity-40 w-full p-4 ring-0 outline-none text-white"
          />
        </label>

        <label className="flex flex-col gap-3">
          <p className="font-bold text-[14px] text-blue">Color</p>

          <div className="flex flex-wrap gap-4 items-center">
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-red-500 rounded-full cursor-pointer",
                activeColor === "red" && "border border-white"
              )}
              onClick={() => setActiveColor("red")}
            />
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-orange-500 rounded-full cursor-pointer",
                activeColor === "orange" && "border border-white"
              )}
              onClick={() => setActiveColor("orange")}
            />
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-yellow-500 rounded-full cursor-pointer",
                activeColor === "yellow" && "border border-white"
              )}
              onClick={() => setActiveColor("yellow")}
            />
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-green-500 rounded-full cursor-pointer",
                activeColor === "green" && "border border-white"
              )}
              onClick={() => setActiveColor("green")}
            />
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-blue-500 rounded-full cursor-pointer",
                activeColor === "blue" && "border border-white"
              )}
              onClick={() => setActiveColor("blue")}
            />
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-indigo-500 rounded-full cursor-pointer",
                activeColor === "indigo" && "border border-white"
              )}
              onClick={() => setActiveColor("indigo")}
            />
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-purple-500 rounded-full cursor-pointer",
                activeColor === "purple" && "border border-white"
              )}
              onClick={() => setActiveColor("purple")}
            />
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-pink-500 rounded-full cursor-pointer",
                activeColor === "pink" && "border border-white"
              )}
              onClick={() => setActiveColor("pink")}
            />
            <button
              type="button"
              className={clsx(
                "w-[52px] h-[52px] bg-yellow-800 rounded-full cursor-pointer",
                activeColor === "brown" && "border border-white"
              )}
              onClick={() => setActiveColor("brown")}
            />
          </div>
        </label>

        <Button icon="check" type="submit" className="w-full! mt-9">
          Save
        </Button>
      </form>
    </div>
  );
}

"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { ArrowIcon } from "@/icons/Arrow";
import { Button } from "@/components/Button";
import Link from "next/link";
import clsx from "clsx";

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

export default function CreateTaskPage() {
  const [title, setTitle] = React.useState("");
  const [activeColor, setActiveColor] = React.useState<ColorType>("red");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // await fetch("http://localhost:4000/tasks", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ title, color }),
    // });

    // router.push("/");
  };

  return (
    <div className="relative w-3/4 lg:w-1/2 flex flex-col items-start justify-start gap-12 pt-28 lg:pt-[171px]">
      <Link href={"/"}>
        <ArrowIcon />
      </Link>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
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
              className={clsx(
                "w-[52px] h-[52px] bg-red-500 rounded-full",
                activeColor === "red" && "border border-white"
              )}
              onClick={() => setActiveColor("red")}
            />
            <button
              className={clsx(
                "w-[52px] h-[52px] bg-orange-500 rounded-full",
                activeColor === "orange" && "border border-white"
              )}
              onClick={() => setActiveColor("orange")}
            />
            <button
              className={clsx(
                "w-[52px] h-[52px] bg-yellow-500 rounded-full",
                activeColor === "yellow" && "border border-white"
              )}
              onClick={() => setActiveColor("yellow")}
            />
            <button
              className={clsx(
                "w-[52px] h-[52px] bg-green-500 rounded-full",
                activeColor === "green" && "border border-white"
              )}
              onClick={() => setActiveColor("green")}
            />
            <button
              className={clsx(
                "w-[52px] h-[52px] bg-blue-500 rounded-full",
                activeColor === "blue" && "border border-white"
              )}
              onClick={() => setActiveColor("blue")}
            />
            <button
              className={clsx(
                "w-[52px] h-[52px] bg-indigo-500 rounded-full",
                activeColor === "indigo" && "border border-white"
              )}
              onClick={() => setActiveColor("indigo")}
            />
            <button
              className={clsx(
                "w-[52px] h-[52px] bg-purple-500 rounded-full",
                activeColor === "purple" && "border border-white"
              )}
              onClick={() => setActiveColor("purple")}
            />
            <button
              className={clsx(
                "w-[52px] h-[52px] bg-pink-500 rounded-full",
                activeColor === "pink" && "border border-white"
              )}
              onClick={() => setActiveColor("pink")}
            />
            <button
              className={clsx(
                "w-[52px] h-[52px] bg-yellow-800 rounded-full",
                activeColor === "brown" && "border border-white"
              )}
              onClick={() => setActiveColor("brown")}
            />
          </div>
        </label>

        <Button className="w-full! mt-9">Add Task</Button>
      </form>
    </div>
  );
}

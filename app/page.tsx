"use client";

import { useRouter } from "next/navigation";
import { Background } from "../components/Background";
import { Button } from "../components/Button";
import { Header } from "../components/Header";
import { TaskGrid } from "../components/TaskGrid";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative w-full flex flex-col justify-center items-center">
      <Button className="mt-9" onClick={() => router.push("/create")}>
        Create Task
      </Button>

      <TaskGrid className="mt-[66px]" />
    </div>
  );
}

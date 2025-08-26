import { CheckmarkIcon } from "@/icons/Checkmark";
import { TrashIcon } from "@/icons/Trash";
import { Task } from "@/lib/types";
import clsx from "clsx";
import Link from "next/link";
import React from "react";

export interface TaskCardProps extends Task {
  onDelete: (id: string) => Promise<void>;
  handleComplete: (id: string) => Promise<void>;
}

export const TaskCard = ({
  id,
  color,
  completed,
  title,
  handleComplete,
  onDelete,
}: TaskCardProps) => {
  const [isCompleted, setIsCompleted] = React.useState(completed);

  return (
    <div className="w-full bg-secondaryGrayBg grid grid-cols-[auto_1fr_auto] gap-5 items-start py-4 px-5 rounded-lg">
      <button
        className={clsx(
          "w-[18px] h-[18px] rounded-full flex items-center justify-center bg-secondary cursor-pointer",
          isCompleted ? "bg-secondary" : "border border-blue bg-transparent"
        )}
        onClick={() => {
          setIsCompleted(!isCompleted);
          handleComplete(id);
        }}
      >
        {isCompleted && <CheckmarkIcon />}
      </button>

      <Link href={`/edit/${id}`}>
        <p
          className={clsx(
            "font-normal text-sm",
            isCompleted ? "line-through text-darkGray" : "text-white"
          )}
        >
          {title}
        </p>
      </Link>

      <button onClick={() => onDelete(id)} className="cursor-pointer">
        <TrashIcon />
      </button>
    </div>
  );
};

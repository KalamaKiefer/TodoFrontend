import clsx from "clsx";
import { PlusIcon } from "../icons/Plus";
import { CheckmarkIcon } from "@/icons/Checkmark";

type IconType = "plus" | "check";

export interface ButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  icon?: IconType;
}

export const Button = ({
  icon = "plus",
  children,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        "w-3/4 lg:w-1/2 bg-primary flex items-center justify-center gap-2 py-[18px] rounded-lg relative cursor-pointer",
        className
      )}
      {...props}
    >
      <p className="text-lightGray text-[14px] font-bold">{children}</p>
      {icon === "plus" ? <PlusIcon /> : <CheckmarkIcon />}
    </button>
  );
};

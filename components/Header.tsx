import Link from "next/link";
import { RocketIcon } from "../icons/Rocket";

export const Header = () => {
  return (
    <Link
      className="flex justify-center items-center gap-3 relative"
      href={"/"}
    >
      <RocketIcon />
      <div className="flex items-center justify-center gap-2">
        <h1 className="font-black text-2xl lg:text-[40px] text-blue">Todo</h1>
        <h1 className="font-black text-2xl lg:text-[40px] text-secondary">
          App
        </h1>
      </div>
    </Link>
  );
};

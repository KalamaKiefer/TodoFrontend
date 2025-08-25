import clsx from "clsx";
import { ClipboardIcon } from "../icons/Clipboard";

export const TaskGrid = ({
  className,
}: React.ComponentPropsWithoutRef<"div">) => {
  const tasks = [];

  return (
    <div className={clsx("relative w-3/4 lg:w-1/2", className)}>
      <div className="w-full flex justify-between items-center">
        <div className="flex justify-center items-center gap-2">
          <p className="font-bold text-[14px] text-blue">Tasks</p>
          <div className="flex items-center justify-center py-0.5 px-2 bg-secondaryGrayBg rounded-full">
            <p className="text-lightGray font-bold text-[12px]">0</p>
          </div>
        </div>

        <div className="flex justify-center items-center gap-2">
          <p className="font-bold text-[14px] text-secondary">Completed</p>
          <div className="flex items-center justify-center py-0.5 px-2 bg-secondaryGrayBg rounded-full">
            <p className="text-lightGray font-bold text-[12px]">0</p>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-secondaryGrayBg rounded-lg pt-16 flex flex-col gap-4 justify-center items-center">
        <ClipboardIcon />

        <p className="font-bold text-darkGray text-[16px]">
          You don't have any tasks registered yet.
        </p>

        <p className="text-darkGray text-[16px] mt-2">
          Create tasks and organize your to-do items
        </p>
      </div>
    </div>
  );
};

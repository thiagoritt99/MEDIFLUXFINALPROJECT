'use client'

import clsx from "clsx";
import Image from "next/image";

type StatCardProps = {
  type?: "scheduled" | "pending" | "cancelled" | "completed";
  count: number;
  label?: string;
  icon: string;
  onClick?: () => void;
  hover?: boolean;
};

export const StatCard = ({ 
  count = 0, 
  label, 
  icon, 
  type, 
  onClick
}: StatCardProps) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className={clsx("stat-card ease-in-out transition", 
      "stat-card",
      onClick && "cursor-pointer ease-in-out transition hover:shadow-md hover:shadow-neutral-200",
      {
        "bg-scheduled": type === "scheduled",
        "bg-completed": type === "completed",
        "bg-pending": type === "pending",
        "bg-cancelled": type === "cancelled",
      })}
      onClick={handleClick}
    >
      <div className={"flex items-center gap-4"}>
        <Image
          src={icon}
          height={32}
          width={32}
          alt="appointments"
          className="size-8 w-fit"
        />
        <h2 className="text-32-bold text-white">{count}</h2>
      </div>
    {icon &&
      <p className="text-14-regular">{label}</p>
    }
    </div>
  );
};

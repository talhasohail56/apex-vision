import clsx from "clsx";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "main";
}

export default function Container({
  children,
  className,
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag className={clsx("mx-auto w-full max-w-[1200px] px-5 md:px-8", className)}>
      {children}
    </Tag>
  );
}

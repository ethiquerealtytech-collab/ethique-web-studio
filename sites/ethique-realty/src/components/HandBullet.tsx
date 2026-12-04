import { ReactNode } from "react";
import { FoldedHandsIcon } from "@/components/FoldedHandsIcon";

type Props = {
  children: ReactNode;
  className?: string;
  /** Extra classes for the text column */
  textClassName?: string;
  iconClassName?: string;
};

/** List row with folded-hands mark instead of a dash or border rule. */
export function HandBullet({
  children,
  className = "",
  textClassName = "",
  iconClassName = "mt-0.5 h-4 w-4 shrink-0 text-cognac",
}: Props) {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <FoldedHandsIcon className={iconClassName} />
      <div className={textClassName}>{children}</div>
    </div>
  );
}

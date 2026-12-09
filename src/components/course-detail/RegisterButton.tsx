"use client";

import { ArrowRight } from "lucide-react";
import { useCourseRegister } from "@/components/course-detail/CourseRegisterProvider";

type RegisterButtonProps = {
  label: string;
  batchId?: string;
  tone?: "gold" | "dark";
  size?: "md" | "sm";
  className?: string;
};

export function RegisterButton({
  label,
  batchId,
  tone = "dark",
  size = "md",
  className = "",
}: RegisterButtonProps) {
  const { requestRegister } = useCourseRegister();
  const sizing = size === "sm" ? "h-9 px-4 text-xs" : "h-12 px-6 text-sm";
  const toneClass =
    tone === "gold"
      ? "bg-gold-gradient text-black hover:brightness-105 focus-visible:outline-gold-light"
      : "border border-transparent bg-black text-white hover:border-gold focus-visible:outline-gold";

  return (
    <button
      type="button"
      onClick={() => requestRegister(batchId)}
      className={`group inline-flex items-center justify-center gap-2 rounded-[6px] font-medium transition-[border-color,filter,transform] duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${sizing} ${toneClass} ${className}`}
    >
      {label}
      <ArrowRight
        aria-hidden
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </button>
  );
}

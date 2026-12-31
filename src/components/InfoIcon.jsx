import { cn } from "@/lib/utils";

export default function InfoIcon({ className }) {
  return (
    <span
      className={cn("inline-flex items-center justify-center font-semibold leading-none", className)}
      aria-hidden="true"
    >
      ?
    </span>
  );
}

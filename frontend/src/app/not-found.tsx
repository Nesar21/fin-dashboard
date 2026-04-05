import Link from "next/link";
import { NotFoundAnimation } from "@/components/animations";

export default function NotFound() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-8 px-4"
      style={{ background: "var(--color-cream)" }}
    >
      <NotFoundAnimation />

      <Link
        href="/dashboard"
        className="btn-sage"
        style={{ fontSize: "0.875rem", padding: "0.625rem 1.75rem" }}
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

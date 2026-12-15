import Link from "next/link";
import { site } from "@/lib/site";
import { cx } from "@/lib/cx";

export default function Logo({ size = "md", className }) {
  const lg = size === "lg";

  return (
    <Link
      href="/"
      className={cx(
        "flex items-center no-underline text-default hover:text-default",
        lg ? "gap-2.5" : "gap-1.5",
        className,
      )}
    >
      <img
        src="/images/logo-icon.svg"
        alt=""
        width={33}
        height={33}
        className={lg ? "size-[3.125rem]" : "size-[2.0625rem]"}
      />
      <span className={cx("font-semibold tracking-[-0.06em]", lg ? "text-[2.25rem]" : "text-2xl")}>
        {site.name}
      </span>
    </Link>
  );
}

import Link from "next/link";
import { site as fallbackSite } from "@/lib/site";
import { cx } from "@/lib/cx";

export default function Logo({ size = "md", className, site = fallbackSite, href = "/" }) {
  const lg = size === "lg";

  return (
    <Link
      href={href}
      className={cx(
        "flex items-center no-underline text-default hover:text-default",
        lg ? "gap-2.5" : "gap-1.5",
        className,
      )}
    >
      <img
        src={site.logo || "/images/logo.png"}
        alt=""
        width={33}
        height={33}
        className={lg ? "size-[3.125rem] rounded-lg" : "size-[2.0625rem] rounded-md"}
      />
      <span className={cx("font-semibold tracking-[-0.06em]", lg ? "text-[2.25rem]" : "text-2xl")}>
        {site.name}
      </span>
    </Link>
  );
}

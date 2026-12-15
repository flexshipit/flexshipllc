import { icons } from "@/lib/icons";
import { cx } from "@/lib/cx";

export default function Icon({
  name,
  size = 24,
  className,
  strokeWidth = 1.75,
  fill = false,
}) {
  const icon = icons[name];
  if (!icon) return null;

  const paint = icon.stroke
    ? {
        fill: fill ? "currentColor" : "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }
    : { fill: "currentColor" };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={icon.viewBox}
      className={cx("shrink-0", className)}
      aria-hidden="true"
      {...paint}
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}

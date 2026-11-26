export type IconName =
  | "info" | "check" | "check-circle" | "minus-circle" | "phone" | "qr" | "arrow" | "reset" | "user"
  | "clock" | "lock" | "accessibility" | "easy-read" | "sign-language" | "text-size" | "chevron-down"
  | "chevron-right" | "globe" | "wallet" | "calendar";

/** Decorative icon from public/icons, painted in the current text colour. */
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const url = `url(/icons/${name}.svg)`;
  return (
    <span
      className="icon"
      aria-hidden="true"
      style={{ width: size, height: size, maskImage: url, WebkitMaskImage: url }}
    />
  );
}

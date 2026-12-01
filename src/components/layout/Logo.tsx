import Image from "next/image";
import { cx } from "../ui";

/* Two copies of the logo: navy text for the light theme, white text for dark. */
export function Logo({ eager, className }: { eager?: boolean; className?: string }) {
  const loading = eager ? "eager" : undefined;
  return (
    <>
      <Image src="/payserve-logo.png" alt="PayServe" width={469} height={126} loading={loading} className={cx("h-11 w-auto dark:hidden", className)} />
      <Image src="/payserve-logo-light.png" alt="PayServe" width={469} height={126} loading={loading} className={cx("hidden h-11 w-auto dark:block", className)} />
    </>
  );
}

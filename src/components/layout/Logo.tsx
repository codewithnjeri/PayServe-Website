import Image from "next/image";
import { cx } from "../ui";

/* Two copies of the logo: navy text for light backgrounds, white text for dark ones.
   light: always use the white-text logo (for navy backgrounds such as the header). */
export function Logo({ eager, light, className }: { eager?: boolean; light?: boolean; className?: string }) {
  const loading = eager ? "eager" : undefined;
  if (light) return <Image src="/payserve-logo-light.png" alt="PayServe" width={469} height={126} loading={loading} className={cx("h-11 w-auto", className)} />;
  return (
    <>
      <Image src="/payserve-logo.png" alt="PayServe" width={469} height={126} loading={loading} className={cx("h-11 w-auto dark:hidden", className)} />
      <Image src="/payserve-logo-light.png" alt="PayServe" width={469} height={126} loading={loading} className={cx("hidden h-11 w-auto dark:block", className)} />
    </>
  );
}

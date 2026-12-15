import Link from "next/link";
import Image from "next/image";

/**
 * The supplied KMD logo, cut out of its beige paper background so it can
 * sit on white (bronze) or on the dark bands (light).
 */
export function BrandMark({ tone = "bronze" }: { tone?: "bronze" | "light" }) {
  return (
    <Image
      src={tone === "light" ? "/brand/kmd-logo-light.png" : "/brand/kmd-logo-bronze.png"}
      width={505}
      height={353}
      alt="KMD Interiors Pvt. Ltd."
      unoptimized
      className="brand-logo"
    />
  );
}

export function Logo({ tone = "bronze" }: { tone?: "bronze" | "light" }) {
  return (
    <Link href="/" aria-label="KMD Interiors Pvt. Ltd., home page" className="block w-fit">
      <BrandMark tone={tone} />
    </Link>
  );
}

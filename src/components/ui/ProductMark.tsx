import type { ProductMark } from "@/types";

type ProductMarkProps = {
  mark: ProductMark;
};

export function ProductMark({ mark }: ProductMarkProps) {
  const symbol = mark === "r" ? "®" : "™";
  return (
    <sup className="text-[14px] leading-none text-muted-foreground/70 ml-0.5">
      {symbol}
    </sup>
  );
}

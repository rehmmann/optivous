import Image from "next/image";

// Drop each client's logo into public/logos/<slug>.<ext> and set the filename here.
// Until a file is set, the client's name is shown as plain text instead.
const LOGOS: Record<string, string | undefined> = {
  "helpcare-ai": "careforce.svg",
  "elate-staffing": "elate-staffing.png",
  vention: "vention.png",
  "crawford-thomas": "crawford-thomas.png",
  "regent-peak": "regent-peak.png",
  "connect-group": "connect-group.png",
};

const SIZES = {
  sm: { height: "h-10", maxW: "max-w-[180px]", text: "text-sm" },
  lg: { height: "h-14", maxW: "max-w-[260px]", text: "text-xl" },
};

export default function ClientLogo({
  slug,
  name,
  size = "sm",
}: {
  slug: string;
  name: string;
  size?: "sm" | "lg";
}) {
  const file = LOGOS[slug];
  const { height, maxW, text } = SIZES[size];
  if (file) {
    const treatment =
      size === "sm"
        ? "grayscale opacity-70 contrast-125 transition-all duration-200 group-hover:grayscale-0 group-hover:opacity-100"
        : "";
    return (
      <Image
        src={`/logos/${file}`}
        alt={name}
        width={260}
        height={56}
        unoptimized
        className={`${height} w-auto ${maxW} object-contain object-left ${treatment}`}
      />
    );
  }
  return (
    <span
      className={`font-mono ${text} uppercase tracking-widest ${
        size === "sm" ? "text-stone-500 group-hover:text-ink transition-colors" : "text-ink"
      } font-semibold`}
    >
      {name}
    </span>
  );
}

import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <div className="relative flex items-center justify-center w-10 h-10 transition-transform duration-500 group-hover:scale-110">
        <Image
          src="/logo-chromepark.png"
          alt="Chromopark Logo"
          width={40}
          height={38}
          priority
          className="object-contain"
        />
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-bold leading-none tracking-tight text-primary-text transition-colors duration-300 group-hover:text-primary">
          CHROMOPARK
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-accent leading-none mt-0.5">
          Research Centre
        </span>
      </div>
    </Link>
  );
}

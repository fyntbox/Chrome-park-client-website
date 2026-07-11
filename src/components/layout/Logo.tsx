import Link from "next/link";
import { Microscope } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="relative flex items-center justify-center w-10 h-10 rounded-md bg-primary text-white shadow-md shadow-primary/10 transition-all duration-300 group-hover:bg-accent group-hover:shadow-accent/10">
        <Microscope className="w-5.5 h-5.5 transition-transform duration-500 group-hover:rotate-12" />
        <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-accent border-2 border-primary group-hover:bg-primary group-hover:border-accent transition-colors duration-300" />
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

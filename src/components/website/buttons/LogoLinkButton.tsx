import Link from "next/link";

export default function LogoLinkButton() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <img
        src={"/assets/inter-logo.png"}
        alt="Inter del Valle"
        className="h-12 w-12 object-contain group-hover:scale-110 transition-transform duration-300"
      />
      <div className="hidden sm:block">
        <span className="font-heading text-xl font-bold text-white tracking-wider">
          INTER DEL VALLE
        </span>
        <span className="block text-primary text-[10px] font-mono tracking-[0.3em] uppercase">
          Speak · Play · Repeat
        </span>
      </div>
    </Link>
  );
}

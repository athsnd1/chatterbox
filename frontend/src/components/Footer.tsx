import signature from "../assets/signature-white.png";

export default function Footer() {
  return (
    <footer className="flex shrink-0 items-center justify-center gap-2 py-3 text-sm text-slate-500 pt-8">
      <span>© 2026</span>
      <img
        src={signature}
        alt="Attah Sunday"
        draggable={false}
        className="h-8 w-auto select-none"
      />
    </footer>
  );
}
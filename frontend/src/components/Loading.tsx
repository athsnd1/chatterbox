import { ClipLoader } from "react-spinners";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="flex flex-col items-center gap-3" role="status" aria-live="polite">
        <ClipLoader color="#60a5fa" size={48} />
        <p className="text-sm font-medium text-slate-300">Loading messages...</p>
      </div>
    </div>
  );
}

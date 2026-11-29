import { FaExclamationTriangle } from "react-icons/fa";

interface ErrorProps {
  message?: string;
}

export default function Error({ message = "Something went wrong" }: ErrorProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="flex max-w-md flex-col items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-8 py-6 text-center" role="alert">
        <FaExclamationTriangle className="text-4xl text-red-400" aria-hidden="true" />
        <h1 className="text-lg font-semibold text-red-100">Unable to load messages</h1>
        <p className="text-sm text-red-300">{message}</p>
      </div>
    </div>
  );
}

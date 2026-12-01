import type { FormEvent } from "react";
import { FaUser } from "react-icons/fa";

interface NameInputProps {
  name: string;
  onNameChange: (name: string) => void;
  onSave: () => void;
}

export default function NameInput({ name, onNameChange, onSave }: NameInputProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex gap-2 flex-wrap justify-left">
      <label className="flex-1">
        <span className="sr-only">Your name</span>
        <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3">
          <FaUser className="shrink-0 text-slate-500" aria-hidden="true" />
          <input
            type="text"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="Your name (anonymous by default)"
            className="min-w-0 flex-1 bg-transparent py-2.5 text-slate-100 outline-none placeholder:text-slate-500"
          />
        </div>
      </label>
      <button
        type="submit"
        className="rounded-lg bg-slate-700 px-4 py-2 font-semibold text-white transition hover:bg-slate-600"
      >
        Save
      </button>
    </form>
  );
}

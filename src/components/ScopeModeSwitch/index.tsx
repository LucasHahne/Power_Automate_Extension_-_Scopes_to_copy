import type { ScopeMode } from "../../hooks/useScopeMode";

const OPTIONS: { value: ScopeMode; label: string }[] = [
  { value: "prebuilt", label: "Prebuilt" },
  { value: "custom", label: "Custom" },
];

interface ScopeModeSwitchProps {
  mode: ScopeMode;
  onModeChange: (mode: ScopeMode) => void;
}

export default function ScopeModeSwitch({ mode, onModeChange }: ScopeModeSwitchProps) {

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="divide-y divide-gray-100">
        <div className="py-1.5 px-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">
            Scope source
          </span>
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1" role="radiogroup" aria-label="Scope source">
            {OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={mode === opt.value}
                title={opt.label}
                onClick={() => onModeChange(opt.value)}
                className={`
                  flex-1 cursor-pointer py-1.5 px-3 rounded-md text-sm font-medium transition-colors
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500
                  ${
                    mode === opt.value
                      ? "bg-white text-blue-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }
                `}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

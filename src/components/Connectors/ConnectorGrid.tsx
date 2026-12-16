import type { SnippetCategory } from "../../types";
import { DEFAULT_GRADIENT } from "../../constants";

interface ConnectorGridProps {
  connectors: SnippetCategory[];
  openIds: string[];
  onToggle: (connectorId: string) => void;
}

function scopeCountLabel(count: number): string {
  return count === 1 ? "1 scope" : `${count} scopes`;
}

export default function ConnectorGrid({
  connectors,
  openIds,
  onToggle,
}: ConnectorGridProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {connectors.map((connector) => {
        const isOpen = openIds.includes(connector.id);
        return (
        <button
          key={connector.id}
          type="button"
          onClick={() => onToggle(connector.id)}
          aria-pressed={isOpen}
          aria-label={`${connector.title}, ${scopeCountLabel(connector.items.length)}`}
          title={isOpen ? "Close this connector" : "Open this connector"}
          className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
            isOpen
              ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
              : "border-slate-200 bg-white hover:border-blue-300"
          }`}
        >
          <div
            className={`h-1.5 w-full shrink-0 bg-linear-to-r ${connector.gradient || DEFAULT_GRADIENT}`}
          />
          <div className="flex flex-1 items-center gap-2.5 p-3">
            <div className="shrink-0 rounded-lg bg-slate-50 p-1.5 ring-1 ring-slate-200/70">
              {connector.icon}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold leading-tight text-slate-900 group-hover:text-blue-700">
                {connector.title}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                {scopeCountLabel(connector.items.length)}
              </div>
            </div>
          </div>
        </button>
        );
      })}
    </div>
  );
}

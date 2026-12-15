import type { SnippetCategory } from "../../types";

interface ConnectorGridProps {
  connectors: SnippetCategory[];
  onSelect: (connectorId: string) => void;
}

function scopeCountLabel(count: number): string {
  return count === 1 ? "1 scope" : `${count} scopes`;
}

export default function ConnectorGrid({
  connectors,
  onSelect,
}: ConnectorGridProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {connectors.map((connector) => (
        <button
          key={connector.id}
          type="button"
          onClick={() => onSelect(connector.id)}
          aria-label={`${connector.title}, ${scopeCountLabel(connector.items.length)}`}
          className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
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
        </button>
      ))}
    </div>
  );
}

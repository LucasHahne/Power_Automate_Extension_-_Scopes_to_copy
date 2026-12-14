import type { SnippetCategory } from "../../types";
import { DEFAULT_GRADIENT } from "../../constants";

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
          className="group flex cursor-pointer flex-col overflow-hidden rounded-sm bg-white text-left shadow-md transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
        >
          <div
            className={`h-1.5 w-full bg-linear-to-r ${connector.gradient || DEFAULT_GRADIENT}`}
          />
          <div className="flex flex-1 items-center gap-2 px-3 py-3">
            <div className="shrink-0">{connector.icon}</div>
            <div className="min-w-0">
              <div className="text-sm font-semibold leading-tight text-gray-900 group-hover:text-blue-700">
                {connector.title}
              </div>
              <div className="mt-0.5 text-xs text-gray-500">
                {scopeCountLabel(connector.items.length)}
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

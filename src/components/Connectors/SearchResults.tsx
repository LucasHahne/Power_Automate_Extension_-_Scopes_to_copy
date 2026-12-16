import type { ListItem, SnippetCategory } from "../../types";
import ListContent from "../List/Content";

interface SearchResultsProps {
  connectors: SnippetCategory[];
  query: string;
  onCopyClick: (item: ListItem) => void;
  onOpenConnector: (connectorId: string) => void;
}

/** Scopes from every connector whose name (or connector title) matches the query. */
export default function SearchResults({
  connectors,
  query,
  onCopyClick,
  onOpenConnector,
}: SearchResultsProps) {
  const needle = query.trim().toLowerCase();
  const groups = connectors
    .map((connector) => {
      const titleMatches = connector.title.toLowerCase().includes(needle);
      const items = titleMatches
        ? connector.items
        : connector.items.filter((item) =>
            item.name.toLowerCase().includes(needle),
          );
      return { connector, items };
    })
    .filter((group) => group.items.length > 0);

  if (groups.length === 0) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
        No scopes match “{query.trim()}”.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {groups.map(({ connector, items }) => (
        <div
          key={connector.id}
          className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <button
            type="button"
            onClick={() => onOpenConnector(connector.id)}
            className="flex w-full cursor-pointer items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-1.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-600 hover:text-blue-700"
          >
            <span>{connector.title}</span>
            <span>{items.length}</span>
          </button>
          <ListContent items={items} onCopyClick={onCopyClick} />
        </div>
      ))}
    </div>
  );
}

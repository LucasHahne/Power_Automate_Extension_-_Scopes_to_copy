import type { ListItem, SnippetCategory } from "../../types";
import { DEFAULT_GRADIENT } from "../../constants";
import ListContent from "../List/Content";

interface ConnectorDetailProps {
  connector: SnippetCategory;
  onBack: () => void;
  onCopyClick: (item: ListItem) => void;
}

const BackIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className="h-5 w-5"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
  </svg>
);

export default function ConnectorDetail({
  connector,
  onBack,
  onCopyClick,
}: ConnectorDetailProps) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div
        className={`h-1.5 w-full bg-linear-to-r ${connector.gradient || DEFAULT_GRADIENT}`}
      />
      <div className="flex items-center gap-2 border-b border-slate-200 px-2 py-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to all connectors"
          title="Back to all connectors"
          className="shrink-0 cursor-pointer rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <BackIcon />
        </button>
        <div className="shrink-0 rounded-lg bg-slate-50 p-1 ring-1 ring-slate-200/70">
          {connector.icon}
        </div>
        <h2 className="min-w-0 flex-1 text-base font-semibold text-slate-900">
          {connector.title}
        </h2>
        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          {connector.items.length}
        </span>
      </div>
      {connector.items.length > 0 ? (
        <ListContent items={connector.items} onCopyClick={onCopyClick} />
      ) : (
        <p className="px-4 py-3 text-sm text-gray-500">No scopes yet.</p>
      )}
    </div>
  );
}

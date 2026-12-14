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
    <div className="w-full overflow-hidden rounded-sm bg-white shadow-md">
      <div
        className={`flex items-center gap-2 bg-linear-to-r ${connector.gradient || DEFAULT_GRADIENT} px-2 py-2`}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to all connectors"
          title="Back to all connectors"
          className="shrink-0 cursor-pointer rounded-sm p-1 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <BackIcon />
        </button>
        <div className="shrink-0 rounded-sm bg-white p-1">{connector.icon}</div>
        <h2 className="min-w-0 flex-1 text-lg font-semibold text-white">
          {connector.title}
        </h2>
        <span className="shrink-0 text-sm text-white/90">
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

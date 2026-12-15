import { useState } from "react";
import "./App.css";
import ConnectorGrid from "./components/Connectors/ConnectorGrid";
import ConnectorDetail from "./components/Connectors/ConnectorDetail";
import SearchResults from "./components/Connectors/SearchResults";
import OptionsSection from "./components/Options";
import ExpandPanelSettingsRow from "./components/Options/ExpandPanelSettingsRow";
import ExpandExpressionWindowSettingsRow from "./components/Options/ExpandExpressionWindowSettingsRow";
import CopyJsonExpressionSettingsRow from "./components/Options/CopyJsonExpressionSettingsRow";
import ScopeModeSwitch from "./components/ScopeModeSwitch";
import CustomScopesSection from "./components/CustomScopesSection";
import WhatsNewDialog from "./components/WhatsNewDialog";
import { availableSnippets } from "./config/snippetLoader";
import { githubIssueUrls, getReportBugUrl } from "./config/githubIssues";
import { browserAPI, isExtensionContext } from "./utils/browserAPI";
import type { ListItem } from "./types";
import { useSelectedConnector } from "./hooks/useSelectedConnector";
import { useScopeMode } from "./hooks/useScopeMode";
import { useWhatsNew } from "./hooks/useWhatsNew";

function getExtensionVersion(): string {
  if (!isExtensionContext()) return "unknown";
  try {
    const manifest = browserAPI.runtime.getManifest() as { version?: string };
    return manifest?.version ?? "unknown";
  } catch {
    return "unknown";
  }
}

const reportBugUrl = getReportBugUrl(getExtensionVersion());

const InfoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="h-3.5 w-3.5"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
    />
  </svg>
);

function App() {
  const { mode, setMode, hydrated: scopeModeHydrated } = useScopeMode();
  const {
    selectedId: selectedConnectorId,
    setSelectedId: setSelectedConnectorId,
    hydrated: selectedConnectorHydrated,
  } = useSelectedConnector();
  const [searchQuery, setSearchQuery] = useState("");
  const isSearching = searchQuery.trim().length > 0;
  const selectedConnector =
    availableSnippets.find((c) => c.id === selectedConnectorId) ?? null;

  const openConnector = (connectorId: string) => {
    setSearchQuery("");
    setSelectedConnectorId(connectorId);
  };
  const {
    shouldShow: showWhatsNew,
    dismiss: dismissWhatsNew,
    open: openWhatsNew,
    currentVersion: whatsNewVersion,
  } = useWhatsNew();

  const handleCopyClick = (item: ListItem) => {
    if (item.data) {
      if (item.fileType === "txt") {
        navigator.clipboard.writeText(item.data as string);
      } else {
        const jsonString = JSON.stringify(item.data, null, 2);
        navigator.clipboard.writeText(jsonString);
      }
    }
  };

  return (
    <div
      className="flex min-h-full w-full flex-col bg-slate-100 p-2 box-border"
      style={{ minHeight: "100vh" }}
    >
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="space-y-2">
          <header className="flex items-center gap-3 rounded-xl bg-linear-to-br from-slate-900 via-slate-800 to-blue-900 px-3 py-3 shadow-sm">
            <img
              src="/icons/icon128.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-lg ring-1 ring-white/15"
            />
            <div className="min-w-0">
              <h1 className="text-lg font-semibold leading-tight tracking-tight text-white">
                Power Automate Scopes
              </h1>
              <p className="text-xs text-slate-300">
                Copy-ready actions for your flows
              </p>
            </div>
          </header>
          <OptionsSection>
            <ExpandPanelSettingsRow />
            <ExpandExpressionWindowSettingsRow />
            <CopyJsonExpressionSettingsRow />
          </OptionsSection>
          {!scopeModeHydrated && (
            <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
              Loading…
            </p>
          )}
          {scopeModeHydrated && (
            <>
              <ScopeModeSwitch mode={mode} onModeChange={setMode} />
              {mode === "prebuilt" && !selectedConnectorHydrated && (
                <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
                  Loading…
                </p>
              )}
              {mode === "prebuilt" && selectedConnectorHydrated && (
                <>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search all scopes…"
                    aria-label="Search all scopes"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                  {isSearching ? (
                    <SearchResults
                      connectors={availableSnippets}
                      query={searchQuery}
                      onCopyClick={handleCopyClick}
                      onOpenConnector={openConnector}
                    />
                  ) : selectedConnector ? (
                    <ConnectorDetail
                      connector={selectedConnector}
                      onBack={() => setSelectedConnectorId(null)}
                      onCopyClick={handleCopyClick}
                    />
                  ) : (
                    <ConnectorGrid
                      connectors={availableSnippets}
                      onSelect={openConnector}
                    />
                  )}
                </>
              )}
              {mode === "custom" && <CustomScopesSection />}
            </>
          )}
        </div>
      </div>
      <footer className="mt-auto shrink-0 pt-3 border-t border-slate-200 text-sm text-slate-600 flex items-center justify-between gap-2">
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
          <a
            href={reportBugUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Report an issue
          </a>
          <a
            href={githubIssueUrls.suggestFeature}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 hover:underline"
          >
            Suggest a feature
          </a>
        </div>
        <button
          type="button"
          onClick={openWhatsNew}
          aria-label={`What's new in v${whatsNewVersion}`}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-sm text-gray-500 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-500"
        >
          <InfoIcon />
          <span>v{whatsNewVersion}</span>
        </button>
      </footer>
      {showWhatsNew && (
        <WhatsNewDialog version={whatsNewVersion} onDismiss={dismissWhatsNew} />
      )}
    </div>
  );
}

export default App;

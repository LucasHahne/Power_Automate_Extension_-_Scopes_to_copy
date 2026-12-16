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
import { useOpenConnectors } from "./hooks/useOpenConnectors";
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

const GearIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="h-5 w-5"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
  </svg>
);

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
    openIds: openConnectorIds,
    open: openConnectorId,
    close: closeConnector,
    toggle: toggleConnectorId,
    closeAll: closeAllConnectors,
    hydrated: openConnectorsHydrated,
  } = useOpenConnectors();
  const [searchQuery, setSearchQuery] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const isSearching = searchQuery.trim().length > 0;
  const openConnectors = openConnectorIds
    .map((id) => availableSnippets.find((c) => c.id === id))
    .filter((c): c is (typeof availableSnippets)[number] => c !== undefined);

  const scrollToConnector = (connectorId: string) => {
    requestAnimationFrame(() => {
      document
        .getElementById(`connector-panel-${connectorId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openConnector = (connectorId: string) => {
    setSearchQuery("");
    openConnectorId(connectorId);
    scrollToConnector(connectorId);
  };

  const toggleConnector = (connectorId: string) => {
    const opening = !openConnectorIds.includes(connectorId);
    toggleConnectorId(connectorId);
    if (opening) scrollToConnector(connectorId);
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
            <div className="min-w-0 flex-1">
              <h1 className="text-lg font-semibold leading-tight tracking-tight text-white">
                Power Automate Scopes
              </h1>
              <p className="text-xs text-slate-300">
                Copy-ready actions for your flows
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSettingsOpen((open) => !open)}
              aria-expanded={settingsOpen}
              aria-controls="settings-panel"
              aria-label={settingsOpen ? "Hide settings" : "Show settings"}
              title="Settings"
              className={`shrink-0 cursor-pointer self-start rounded-lg p-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                settingsOpen
                  ? "bg-white/20 text-white"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <GearIcon />
            </button>
          </header>
          {settingsOpen && (
            <div id="settings-panel">
              <OptionsSection title="Settings">
                <ExpandPanelSettingsRow />
                <ExpandExpressionWindowSettingsRow />
                <CopyJsonExpressionSettingsRow />
              </OptionsSection>
            </div>
          )}
          {!scopeModeHydrated && (
            <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
              Loading…
            </p>
          )}
          {scopeModeHydrated && (
            <>
              <ScopeModeSwitch mode={mode} onModeChange={setMode} />
              {mode === "prebuilt" && !openConnectorsHydrated && (
                <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
                  Loading…
                </p>
              )}
              {mode === "prebuilt" && openConnectorsHydrated && (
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
                  ) : (
                    <>
                      {openConnectors.map((connector) => (
                        <ConnectorDetail
                          key={connector.id}
                          connector={connector}
                          onClose={() => closeConnector(connector.id)}
                          onCopyClick={handleCopyClick}
                        />
                      ))}
                      {openConnectors.length > 0 && (
                        <div className="flex items-center justify-between px-1 pt-1">
                          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            All connectors
                          </span>
                          <button
                            type="button"
                            onClick={closeAllConnectors}
                            className="cursor-pointer rounded-sm text-xs font-medium text-blue-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            Close all
                          </button>
                        </div>
                      )}
                      <ConnectorGrid
                        connectors={availableSnippets}
                        openIds={openConnectorIds}
                        onToggle={toggleConnector}
                      />
                    </>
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

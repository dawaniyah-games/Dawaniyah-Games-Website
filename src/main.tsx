import { createRoot } from "react-dom/client";
import { i18nReady } from "./app/i18n";
import App from "./app/App.tsx";
import { ErrorBoundary } from "./app/components/layout/ErrorBoundary";
import "./styles/index.css";

/*
  index.html ships the whole page as plain HTML inside #root (scripts/static-seo-content.ts), hidden
  while the app starts. If the app cannot start, that copy is what people and search engines must see.
  Never write an error into the page: Google once indexed "App failed to start" as the Arabic home page.
*/
function showStaticPage(error: unknown) {
  console.error("App failed to start", error);
  document.documentElement.classList.remove("js");
}

const RELOAD_KEY = "chunk-reload-attempted";

// A tab left open across a deploy asks for files that no longer exist. One reload picks up the new ones.
window.addEventListener("vite:preloadError", () => {
  try {
    if (sessionStorage.getItem(RELOAD_KEY)) return;
    sessionStorage.setItem(RELOAD_KEY, "1");
  } catch {
    return; // without storage there is no way to stop a reload loop
  }
  window.location.reload();
});

const rootEl = document.getElementById("root");
if (rootEl) {
  const staticHtml = rootEl.innerHTML;
  const app = (
    <ErrorBoundary onError={showStaticPage} fallback={<div dangerouslySetInnerHTML={{ __html: staticHtml }} />}>
      <App />
    </ErrorBoundary>
  );
  i18nReady.then(() => createRoot(rootEl).render(app)).catch(showStaticPage);
}

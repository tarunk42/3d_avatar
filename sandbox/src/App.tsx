import React, { useCallback, useState } from "react";
import {
  AvatarCreator,
  AvatarExportedEvent,
  AvatarCreatorConfig,
} from "@readyplayerme/react-avatar-creator";

/**
 * Save a Ready Player Me avatar GLB to the user’s machine.
 * We *don’t* touch the query‑params by default – some combinations will
 * return a 403 in the public `demo` environment. If you need to tweak
 * quality / pose / LOD, uncomment the examples below and use your own
 * (non‑demo) sub‑domain.
 */
async function downloadAvatar(glbUrl: string, fileBase = "rpm-avatar"): Promise<void> {
  const url = new URL(glbUrl);

  // ── Optional overrides ─────────────────────────────────────────────
  url.searchParams.set("quality", "high"); // low | medium | high
  // url.searchParams.set("pose", "T");      // A | T
  // url.searchParams.set("lod", "0");        // 0 | 1 | 2
  // ───────────────────────────────────────────────────────────────────

  const res = await fetch(url.toString()); // default CORS mode is fine here
  if (!res.ok) {
    // In the unlikely case the public endpoint refuses the fetch (e.g. 403),
    // open the link in a new tab so the user can save it manually.
    window.open(url.toString(), "_blank");
    throw new Error(`Download failed: ${res.status} ${res.statusText}`);
  }

  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = `${fileBase}.glb`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(blobUrl);
}

// Creator parameters – bodyType lives in the config object
const editorConfig: AvatarCreatorConfig = {
  bodyType: "fullbody",
  quickStart: false,
  clearCache: true,
  language: "en",
};

const iframeStyle: React.CSSProperties = {
  width: "100vw",
  height: "100vh",
  border: "none",
};

const App: React.FC = () => {
  const [exportedUrl, setExportedUrl] = useState<string | null>(null);

  const handleOnAvatarExported = useCallback(async (event: AvatarExportedEvent) => {
    const { url } = event.data;
    setExportedUrl(url);

    // Derive a sensible base filename from the url path "{avatarId}.glb"
    const fileBase = url.split("/").pop()?.replace(/\.glb.*/, "") || "rpm-avatar";

    try {
      await downloadAvatar(url, fileBase);
      console.info("✅ Avatar downloaded");
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <div className="fixed inset-0"> {/* forces the iframe to truly fill the viewport */}
      {/* Replace `demo` with your own sub‑domain from Ready Player Me Studio to remove the DEMO watermark and lift API limits */}
      <AvatarCreator
        subdomain="demo"
        config={editorConfig}
        style={iframeStyle}
        onAvatarExported={handleOnAvatarExported}
      />

      {/* Optional fallback button if an automatic download was blocked */}
      {exportedUrl && (
        <div className="fixed bottom-4 right-4 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg flex flex-col items-start gap-2 text-sm">
          <span>Avatar ready – didn’t get the file?</span>
          <button
            onClick={() => downloadAvatar(exportedUrl)}
            className="px-4 py-2 rounded-xl border hover:bg-gray-100 transition"
          >
            Download again
          </button>
        </div>
      )}
    </div>
  );
};

export default App;

import { useEffect, useState } from "react";
import { APK_URL, RELEASE_API } from "../config";

type Release = { assets?: { name: string; browser_download_url: string }[] };

/** The newest release's APK file, or the releases page while that is unknown. */
export function useApkUrl() {
  const [url, setUrl] = useState(APK_URL);
  useEffect(() => {
    fetch(RELEASE_API)
      .then((r) => (r.ok ? (r.json() as Promise<Release>) : undefined))
      .then((release) => {
        const apk = release?.assets?.find((a) => a.name.endsWith(".apk"));
        if (apk) setUrl(apk.browser_download_url);
      })
      // Offline or rate limited: the releases page still works.
      .catch(() => {});
  }, []);
  return url;
}

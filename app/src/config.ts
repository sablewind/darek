/** Where investors and partners write. The contact button stays hidden while this is empty. */
export const CONTACT_EMAIL: string = "";

export const APK_URL = "https://github.com/sablewind/darek/releases/latest";
/** Asked by the showcase for the file of the newest release; APK_URL stays if it has no answer. */
export const RELEASE_API = "https://api.github.com/repos/sablewind/darek/releases/latest";

/** Address of the app as seen from the showcase page; publishing renames index.html to demo.html. */
export const DEMO_URL: string = import.meta.env.VITE_DEMO_URL || "index.html";

import { useSyncExternalStore } from "react";

const never = () => () => {};

/** False while the page is prerendered, true in the browser. */
export const useMounted = () => useSyncExternalStore(never, () => true, () => false);

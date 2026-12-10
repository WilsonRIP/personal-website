import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True once rendering on the client, false during server rendering and hydration.
 * Replaces the `useState(false)` + `useEffect(() => setMounted(true))` pattern without an extra render pass.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

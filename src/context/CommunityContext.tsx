import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) || "null");
      return stored &&
        (Array.isArray(initial)
          ? Array.isArray(stored)
          : typeof stored === typeof initial)
        ? stored
        : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue] as const;
}
function useCommunityState() {
  const [followed, setFollowed] = useLocalState<number[]>(
    "teranga-followed-v21",
    [],
  );
  const [compare, setCompare] = useLocalState<number[]>(
    "teranga-compare-v21",
    [],
  );
  const toggleFollow = (id: number) =>
    setFollowed((v) =>
      v.includes(id) ? v.filter((x) => x !== id) : [...v, id],
    );
  const toggleCompare = (id: number) =>
    setCompare((v) =>
      v.includes(id)
        ? v.filter((x) => x !== id)
        : v.length < 4
          ? [...v, id]
          : v,
    );
  return {
    followed,
    compare,
    toggleFollow,
    toggleCompare,
    clearCompare: () => setCompare([]),
  };
}
const Context = createContext<ReturnType<typeof useCommunityState> | null>(
  null,
);
export function CommunityProvider({ children }: { children: ReactNode }) {
  const value = useCommunityState();
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useCommunity() {
  const value = useContext(Context);
  if (!value) throw new Error("CommunityProvider manquant");
  return value;
}

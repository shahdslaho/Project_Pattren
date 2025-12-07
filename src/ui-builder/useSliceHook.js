export default function useSlice(stateHook) {
  const [value, set] = stateHook;
  const update = (v) => set(v);
  const clear = () => set(null);
  return { value, set, update, clear };
}

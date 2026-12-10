export function createHistory(initialState, onChange) {
  let past = [];
  let present = structuredClone(initialState);
  let future = [];
  function commit(nextState) {
    past.push(structuredClone(present));
    if (past.length > 60) past.shift();
    present = structuredClone(nextState);
    future = [];
    onChange(structuredClone(present));
  }
  return {
    getState: () => structuredClone(present),
    commit,
    undo() {
      if (!past.length) return;
      future.unshift(structuredClone(present));
      present = past.pop();
      onChange(structuredClone(present));
    },
    redo() {
      if (!future.length) return;
      past.push(structuredClone(present));
      present = future.shift();
      onChange(structuredClone(present));
    },
    canUndo: () => past.length > 0,
    canRedo: () => future.length > 0
  };
}

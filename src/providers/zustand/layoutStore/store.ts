import { createStore } from "zustand/vanilla";
import { persist } from "zustand/middleware";

export type CounterState = {
  count: number;
};

export type CounterActions = {
  decrementCount: () => void;
  incrementCount: () => void;
};

//LEARN https://www.npmjs.com/package/zustand#typescript-usage
//https://blog.stackademic.com/zustand-with-nextjs-13-app-router-2d1778c21a33

export type CounterStore = CounterState & CounterActions;

export const initCounterStore = (): CounterState => {
  return { count: 22 };
};

export const defaultInitState: CounterState = {
  count: 0,
};

export const createCounterStore = (initState: CounterState = defaultInitState) => {
  return createStore<CounterStore>()((set) => ({
    ...initState,
    decrementCount: () => set((state) => ({ count: state.count - 1 })),
    incrementCount: () => set((state) => ({ count: state.count + 1 })),
  }));
};

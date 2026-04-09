import { create } from 'zustand'

export const useCountStore = create(set => ({
  count: 0,
  double: 0,
  max: 10,
  increase: () => set(state => ({ count: state.count + 1 })),
  decrease: () => set(state => ({ count: state.count - 1 }))
}))

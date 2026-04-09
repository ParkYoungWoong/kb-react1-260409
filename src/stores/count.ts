import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCountStore = create(
  persist(
    set => ({
      count: 0,
      double: 0,
      max: 10,
      increase: () => set(state => ({ count: state.count + 1 })),
      decrease: () => set(state => ({ count: state.count - 1 }))
    }),
    {
      name: 'Hello World!!!!'
    }
  )
)

"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type Screen =
  | "onboarding"
  | "home"
  | "compete"
  | "matchmaking"
  | "race"
  | "wallet"
  | "rankings"
  | "profile"
  | "premium"

interface AppState {
  screen: Screen
  setScreen: (screen: Screen) => void
  user: UserData
  setUser: (user: UserData) => void
}

export interface UserData {
  name: string
  level: string
  xp: number
  maxXp: number
  balance: number
  wins: number
  races: number
  avgPace: string
  ranking: number
  weight: number
  height: number
  age: number
  verified: boolean
}

const defaultUser: UserData = {
  name: "Carlos M.",
  level: "Intermedio",
  xp: 2400,
  maxXp: 4000,
  balance: 1250.0,
  wins: 23,
  races: 38,
  avgPace: "4:32",
  ranking: 147,
  weight: 72,
  height: 178,
  age: 28,
  verified: true,
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>("onboarding")
  const [user, setUser] = useState<UserData>(defaultUser)

  return (
    <AppContext.Provider value={{ screen, setScreen, user, setUser }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used inside AppProvider")
  return ctx
}

"use client"
import React, { createContext, useState, useContext, ReactNode } from "react";

type MyContextType = {
  Open: boolean;
  setOpen: (val: boolean) => void;
};

const MyContext = createContext<MyContextType | undefined>(undefined);

export function MyContextProvider({ children }: { children: ReactNode }) {
  const [Open, setOpen] = useState(false);

  return (
    <MyContext.Provider value={{ Open, setOpen }}>
      {children}
    </MyContext.Provider>
  );
}

// Custom hook for easier usage
export function useMyContext() {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error("useMyContext must be used within a MyContextProvider");
  }
  return context;
}

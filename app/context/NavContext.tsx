/* eslint-disable react-hooks/set-state-in-effect */
"use client"
import { createContext, useEffect, useState, ReactNode, Dispatch, SetStateAction } from "react"
import { usePathname } from "next/navigation"

export const NavbarContext = createContext<[boolean, Dispatch<SetStateAction<boolean>>] | null>(null)
export const NavbarColorContext = createContext<[string, Dispatch<SetStateAction<string>>] | null>(null)

const NavContext = ({ children }: { children: ReactNode }) => {
  const [navColor, setNavColor] = useState("white")
  const [navOpen, setNavOpen] = useState(false)

  const pathname = usePathname()

  useEffect(() => {
    if (pathname === "/projects" || pathname === "/agence") {
      setNavColor("black")
    } else {
      setNavColor("white")
    }
  }, [pathname])

  return (
    <NavbarContext.Provider value={[navOpen, setNavOpen]}>
      <NavbarColorContext.Provider value={[navColor, setNavColor]}>
        {children}
      </NavbarColorContext.Provider>
    </NavbarContext.Provider>
  )
}

export default NavContext

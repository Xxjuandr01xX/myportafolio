import { type ReactNode } from "react"
import HeaderTop from "../components/HeaderTop"
import Footer from "../components/Footer"

interface MainLayoutProps {
  children: ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div>
        <HeaderTop />
        {children}
        <Footer />
    </div>
  )
}

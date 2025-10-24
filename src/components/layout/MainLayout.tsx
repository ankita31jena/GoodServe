import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BottomNav from "./BottomNav";

interface MainLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
  userType?: "restaurant" | "ngo";
}

const MainLayout = ({ children, showBottomNav = false, userType = "restaurant" }: MainLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <Footer />
      {showBottomNav && <BottomNav userType={userType} />}
    </div>
  );
};

export default MainLayout;

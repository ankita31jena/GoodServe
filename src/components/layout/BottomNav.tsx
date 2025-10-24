import { Link, useLocation } from "react-router-dom";
import { Home, Search, History, Map, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

const restaurantNav: NavItem[] = [
  { icon: Home, label: "Home", path: "/restaurant/dashboard" },
  { icon: Search, label: "Donate", path: "/restaurant/donate" },
  { icon: History, label: "History", path: "/restaurant/donations" },
  { icon: Map, label: "Map", path: "/ngo/map" },
  { icon: User, label: "Profile", path: "/restaurant/profile" },
];

const ngoNav: NavItem[] = [
  { icon: Home, label: "Home", path: "/ngo/dashboard" },
  { icon: Search, label: "Browse", path: "/ngo/browse" },
  { icon: History, label: "Requests", path: "/ngo/requests" },
  { icon: Map, label: "Map", path: "/ngo/map" },
  { icon: User, label: "Profile", path: "/ngo/profile" },
];

const BottomNav = ({ userType = "restaurant" }: { userType?: "restaurant" | "ngo" }) => {
  const location = useLocation();
  const navItems = userType === "restaurant" ? restaurantNav : ngoNav;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t md:hidden">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center flex-1 gap-1 py-2 rounded-lg transition-colors",
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;

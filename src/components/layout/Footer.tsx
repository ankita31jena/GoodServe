import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">GoodServe</h3>
            <p className="text-sm text-muted-foreground">
              Connecting restaurants with surplus food to communities in need.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">For Restaurants</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/login" className="text-muted-foreground hover:text-primary">Dashboard</Link></li>
              <li><Link to="/restaurant/donate" className="text-muted-foreground hover:text-primary">Donate Food</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">For NGOs</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/ngo/browse" className="text-muted-foreground hover:text-primary">Browse Donations</Link></li>
              <li><Link to="/ngo/map" className="text-muted-foreground hover:text-primary">Map View</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/settings" className="text-muted-foreground hover:text-primary">Settings</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary">Help & Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 GoodServe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

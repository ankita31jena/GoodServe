import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MainLayout from "@/components/layout/MainLayout";
import { Package, TrendingUp, Calendar, Heart, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { GamificationDisplay } from "@/components/gamification/GamificationDisplay";
import { Leaderboard } from "@/components/gamification/Leaderboard";
import { useAuth } from "@/contexts/AuthContext";
import { useNGOProfile } from "@/hooks/useNGOProfile";
import { useDonations } from "@/hooks/useDonations";
import { useDonationRequests } from "@/hooks/useDonationRequests";
import { format, isToday, isBefore, addHours } from "date-fns";

const NGODashboard = () => {
  const { user } = useAuth();
  const { profile } = useNGOProfile(user?.id);
  const { donations } = useDonations();
  const { requests } = useDonationRequests(profile?.id);

  const availableDonations = donations?.filter((d) => d.status === "available") || [];
  const urgentDonations = availableDonations.filter((d) => 
    isBefore(new Date(d.expiry_datetime), addHours(new Date(), 6))
  );
  const todayPickups = requests?.filter((r) => 
    r.pickup_time && isToday(new Date(r.pickup_time))
  ) || [];
  const thisWeekMeals = requests?.filter((r) => r.status === "completed").length || 0;

  return (
    <MainLayout showBottomNav userType="ngo">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Hello, {profile?.organization_name || "NGO"} 🌼</h1>
          <p className="text-muted-foreground">Welcome back! Here's your impact dashboard.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Package className="h-4 w-4 text-blue-600" />
                Donations Available Nearby
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700">{availableDonations.length}</div>
              <p className="text-xs text-muted-foreground mt-1">In your area</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-purple-600" />
                Pickups Scheduled Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-700">{todayPickups.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Ready for collection</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                Meals Received this Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-700">{thisWeekMeals}</div>
              <p className="text-xs text-muted-foreground mt-1">Serving communities</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-rose-500/10 to-rose-600/5 border-rose-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Heart className="h-4 w-4 text-rose-600" />
                Impact Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-rose-700">92/100</div>
              <p className="text-xs text-muted-foreground mt-1">Excellent work</p>
            </CardContent>
          </Card>
        </div>

        {urgentDonations.length > 0 && (
          <Card className="mb-8 border-orange-500/50 bg-orange-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-700">
                <AlertCircle className="h-5 w-5" />
                Urgent Donations - Expiring Soon!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {urgentDonations.slice(0, 3).map((donation) => (
                  <div key={donation.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-orange-200">
                    <div>
                      <p className="font-medium">{donation.food_name}</p>
                      <p className="text-sm text-muted-foreground">
                        {donation.quantity} {donation.unit} • Expires {format(new Date(donation.expiry_datetime), "h:mm a")}
                      </p>
                    </div>
                    <Button asChild size="sm" variant="default" className="bg-orange-600 hover:bg-orange-700">
                      <Link to={`/ngo/browse/${donation.id}`}>Request Now</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Recent Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {requests && requests.length > 0 ? (
                requests.slice(0, 5).map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium">Request #{request.id.slice(0, 8)}</p>
                      <p className="text-sm text-muted-foreground">
                        {request.pickup_time ? format(new Date(request.pickup_time), "MMM dd, h:mm a") : "Time TBD"}
                      </p>
                    </div>
                    <Badge variant={
                      request.status === "approved" ? "default" :
                      request.status === "pending" ? "secondary" :
                      "outline"
                    }>
                      {request.status}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No requests yet</p>
              )}
              {requests && requests.length > 0 && (
                <Button asChild variant="outline" className="w-full">
                  <Link to="/ngo/requests">View All Requests</Link>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button asChild className="w-full">
                <Link to="/ngo/browse">Browse Donations</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/ngo/map">View Map</Link>
              </Button>
            </CardContent>
          </Card>
          
          <GamificationDisplay />
        </div>

        <Leaderboard />
      </div>
    </MainLayout>
  );
};

export default NGODashboard;

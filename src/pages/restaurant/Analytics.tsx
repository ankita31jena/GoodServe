import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import MainLayout from "@/components/layout/MainLayout";
import { TrendingUp, Package, Users, Award, Leaf } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const RestaurantAnalytics = () => {
  // Sample data for donations over time
  const donationData = [
    { month: "Jan", donations: 15 },
    { month: "Feb", donations: 22 },
    { month: "Mar", donations: 18 },
    { month: "Apr", donations: 28 },
    { month: "May", donations: 32 },
    { month: "Jun", donations: 27 },
  ];

  return (
    <MainLayout showBottomNav userType="restaurant">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Analytics & Impact</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                Total Meals Donated
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-700">240</div>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Package className="h-4 w-4 text-blue-600" />
                Total Donations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700">142</div>
              <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-purple-600" />
                NGOs Helped
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-700">18</div>
              <p className="text-xs text-muted-foreground mt-1">Active partnerships</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border-emerald-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Leaf className="h-4 w-4 text-emerald-600" />
                Carbon Saved
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-700">320kg</div>
              <p className="text-xs text-muted-foreground mt-1">CO₂ emissions prevented</p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Donations Over Time</CardTitle>
            <CardDescription>Monthly donation trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={donationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="donations" 
                  stroke="hsl(142, 76%, 36%)" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(142, 76%, 36%)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Top NGOs Served</CardTitle>
            <CardDescription>Organizations you've worked with most</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Hope Foundation", donations: 42, success: 98 },
                { name: "Community Food Bank", donations: 38, success: 96 },
                { name: "Meals for All", donations: 31, success: 95 },
              ].map((ngo, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div>
                    <p className="font-medium">{ngo.name}</p>
                    <p className="text-sm text-muted-foreground">{ngo.donations} donations received</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{ngo.success}% success rate</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 border-primary/20">
          <CardContent className="p-8 text-center">
            <Award className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">You've helped save 240 meals this month. Incredible work! 🎉</h3>
            <p className="text-muted-foreground">
              You've prevented 320kg of CO₂ emissions and helped 18 NGOs serve communities in need.
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default RestaurantAnalytics;

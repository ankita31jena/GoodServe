import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import MainLayout from "@/components/layout/MainLayout";
import { TrendingUp, Package, Users, Heart, MapPin } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const NGOAnalytics = () => {
  // Sample data for meals collected over time
  const mealsData = [
    { month: "Jan", meals: 120 },
    { month: "Feb", meals: 180 },
    { month: "Mar", meals: 150 },
    { month: "Apr", meals: 220 },
    { month: "May", meals: 280 },
    { month: "Jun", meals: 250 },
  ];

  // Data for area-wise collection
  const areaData = [
    { name: "Downtown", value: 400, color: "#22C55E" },
    { name: "Suburbs", value: 300, color: "#3B82F6" },
    { name: "Industrial", value: 200, color: "#F59E0B" },
    { name: "Residential", value: 278, color: "#8B5CF6" },
  ];

  return (
    <MainLayout showBottomNav userType="ngo">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">NGO Analytics & Impact</h1>
        
        {/* KPI Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                Total Meals Collected
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-700">1,428</div>
              <p className="text-xs text-muted-foreground mt-1">All-time total</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-600" />
                Restaurants Collaborated
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700">24</div>
              <p className="text-xs text-muted-foreground mt-1">Active partnerships</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Package className="h-4 w-4 text-purple-600" />
                Donations Fulfilled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-700">342</div>
              <p className="text-xs text-muted-foreground mt-1">Successfully completed</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-rose-500/10 to-rose-600/5 border-rose-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Heart className="h-4 w-4 text-rose-600" />
                Meals Served
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-rose-700">1,200</div>
              <p className="text-xs text-muted-foreground mt-1">People helped</p>
            </CardContent>
          </Card>
        </div>

        {/* Meals Collected Chart */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Meals Collected Over Time</CardTitle>
            <CardDescription>Monthly collection trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mealsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="meals" 
                  stroke="hsl(142, 76%, 36%)" 
                  strokeWidth={3}
                  dot={{ fill: "hsl(142, 76%, 36%)", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Area-wise Collection Map */}
          <Card>
            <CardHeader>
              <CardTitle>Area-wise Collection</CardTitle>
              <CardDescription>Distribution by location</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={areaData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {areaData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top Restaurants */}
          <Card>
            <CardHeader>
              <CardTitle>Top Restaurant Partners</CardTitle>
              <CardDescription>Most frequent donors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "GreenLeaf Café", donations: 68, meals: 340 },
                  { name: "Sunrise Bakery", donations: 52, meals: 260 },
                  { name: "Spice Garden", donations: 45, meals: 225 },
                  { name: "Fresh Mart", donations: 38, meals: 190 },
                ].map((restaurant, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{restaurant.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {restaurant.donations} donations • {restaurant.meals} meals
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Motivational Footer */}
        <Card className="bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 border-primary/20">
          <CardContent className="p-8 text-center">
            <Heart className="h-12 w-12 mx-auto mb-4 text-primary fill-primary animate-pulse" />
            <h3 className="text-2xl font-bold mb-2">
              Together, we've shared hope through 1,200 meals 🌟
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your dedication to fighting food waste and helping communities in need is making a real difference. 
              Every meal collected represents hope, care, and a better tomorrow.
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default NGOAnalytics;

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import MainLayout from "@/components/layout/MainLayout";
import { Utensils, Heart, TrendingUp, MapPin, Bell, Award, Map, BarChart3 } from "lucide-react";

const Index = () => {
  return (
    <MainLayout>
      {/* Hero Section with Gradient Background */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#A7F3D0] via-[#FDE68A] to-[#FCA5A5] relative overflow-hidden">
        {/* Floating Food Icons */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 text-4xl animate-float">🍛</div>
          <div className="absolute top-40 right-20 text-4xl animate-float" style={{ animationDelay: '1s' }}>🥗</div>
          <div className="absolute bottom-32 left-1/4 text-4xl animate-float" style={{ animationDelay: '2s' }}>🍕</div>
          <div className="absolute bottom-20 right-1/3 text-4xl animate-float" style={{ animationDelay: '1.5s' }}>🥘</div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          {/* Hero Illustration Placeholder */}
          <div className="mb-6 animate-fade-in">
            <div className="text-8xl mb-4">🌱</div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 animate-fade-in">
            Connecting Restaurants and NGOs to Reduce Food Waste 🌱
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            GoodServe bridges the gap between surplus food and those who need it most, 
            creating a sustainable solution for food waste and food insecurity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Button size="lg" asChild className="bg-green-600 hover:bg-green-700">
              <Link to="/signup?role=restaurant">Join as Restaurant</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-2 border-green-600 text-green-700 hover:bg-green-50">
              <Link to="/signup?role=ngo">Join as NGO</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Why Choose GoodServe?</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Powerful features designed to make food donation seamless and impactful
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="border-2 hover:border-green-500 transition-all hover:shadow-lg">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-green-600 mb-3" />
                <CardTitle className="text-lg">Donation Tracking</CardTitle>
                <CardDescription>
                  Track every donation from post to pickup with real-time status updates
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-2 hover:border-green-500 transition-all hover:shadow-lg">
              <CardHeader>
                <Bell className="h-10 w-10 text-green-600 mb-3" />
                <CardTitle className="text-lg">Real-time Updates</CardTitle>
                <CardDescription>
                  Get instant notifications for requests, confirmations, and pickups
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-2 hover:border-green-500 transition-all hover:shadow-lg">
              <CardHeader>
                <Map className="h-10 w-10 text-green-600 mb-3" />
                <CardTitle className="text-lg">Location-Based</CardTitle>
                <CardDescription>
                  Find nearby donations or NGOs with integrated mapping features
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-2 hover:border-green-500 transition-all hover:shadow-lg">
              <CardHeader>
                <Award className="h-10 w-10 text-green-600 mb-3" />
                <CardTitle className="text-lg">Gamification</CardTitle>
                <CardDescription>
                  Earn points, badges, and compete on leaderboards for making an impact
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-center text-muted-foreground mb-12">Simple 3-step process to reduce food waste</p>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-2 hover:scale-105 transition-transform">
              <CardHeader>
                <div className="mx-auto bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                  <Utensils className="h-10 w-10 text-green-600" />
                </div>
                <CardTitle className="text-xl">1. Donate</CardTitle>
                <CardDescription className="text-base">
                  Restaurants post surplus food with details about quantity, type, and pickup times
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center border-2 hover:scale-105 transition-transform">
              <CardHeader>
                <div className="mx-auto bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                  <MapPin className="h-10 w-10 text-blue-600" />
                </div>
                <CardTitle className="text-xl">2. Request</CardTitle>
                <CardDescription className="text-base">
                  NGOs browse and request donations based on their needs and location
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="text-center border-2 hover:scale-105 transition-transform">
              <CardHeader>
                <div className="mx-auto bg-orange-100 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                  <Heart className="h-10 w-10 text-orange-600" />
                </div>
                <CardTitle className="text-xl">3. Serve</CardTitle>
                <CardDescription className="text-base">
                  Food reaches communities in need, reducing waste and fighting hunger
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container mx-auto text-center">
          <TrendingUp className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Our Impact</h2>
          <p className="text-muted-foreground mb-8">Together, we're making a difference</p>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl font-bold text-green-600 mb-2">1,250+</div>
              <p className="text-gray-600 font-medium">Meals Shared</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl font-bold text-blue-600 mb-2">75+</div>
              <p className="text-gray-600 font-medium">Restaurants Joined</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl font-bold text-orange-600 mb-2">40+</div>
              <p className="text-gray-600 font-medium">NGOs Partnered</p>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Index;

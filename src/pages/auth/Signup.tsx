import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import MainLayout from "@/components/layout/MainLayout";
import { useAuth } from "@/contexts/AuthContext";

const Signup = () => {
  const [role, setRole] = useState<"restaurant" | "ngo">("restaurant");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      return;
    }
    
    if (!termsAccepted) {
      return;
    }

    setLoading(true);
    try {
      await signUp(email, password, fullName, role);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto items-center">
          {/* Illustration Side */}
          <div className="hidden md:block">
            <div className="bg-gradient-to-br from-green-100 to-blue-100 p-12 rounded-2xl">
              <div className="text-center">
                <div className="text-8xl mb-6">🤝</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Join Our Community
                </h3>
                <p className="text-gray-600 mb-6">
                  Connect with partners who share your commitment to reducing food waste and feeding communities.
                </p>
                <div className="flex justify-center gap-4 text-4xl">
                  <span>🍽️</span>
                  <span>❤️</span>
                  <span>🌍</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Create Account</CardTitle>
              <CardDescription>Join GoodServe and start making a difference</CardDescription>
            </CardHeader>
          <CardContent>
            <Tabs value={role} onValueChange={(v) => setRole(v as "restaurant" | "ngo")} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="restaurant">Restaurant</TabsTrigger>
                <TabsTrigger value="ngo">NGO</TabsTrigger>
              </TabsList>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    {role === "restaurant" ? "Restaurant Name" : "Organization Name"}
                  </Label>
                  <Input
                    id="name"
                    placeholder={role === "restaurant" ? "Your Restaurant" : "Your NGO"}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={termsAccepted}
                    onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                  />
                  <label htmlFor="terms" className="text-sm">
                    I agree to the terms and conditions
                  </label>
                </div>
                <Button className="w-full" type="submit" disabled={loading}>
                  {loading ? "Creating Account..." : "Create Account"}
                </Button>
              </form>
            </Tabs>
            
            <div className="mt-6 text-center text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-medium hover:underline">
                Sign in
              </Link>
            </div>

            {/* Motivational Quote */}
            <div className="mt-6 pt-6 border-t text-center">
              <p className="text-sm italic text-muted-foreground">
                "Every meal shared brings hope to someone." 💚
              </p>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default Signup;

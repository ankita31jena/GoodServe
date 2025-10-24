import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import MainLayout from "@/components/layout/MainLayout";
import { Mail } from "lucide-react";

const VerifyEmail = () => {
  return (
    <MainLayout>
      <div className="container max-w-lg mx-auto px-4 py-16">
        <Card>
          <CardHeader className="text-center">
            <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
            <CardTitle className="text-2xl">Verify Your Email</CardTitle>
            <CardDescription>
              We've sent a verification code to your email address
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">Verification Code</Label>
                <Input id="code" placeholder="Enter 6-digit code" maxLength={6} />
              </div>
              <Button className="w-full" type="submit">Verify Email</Button>
              <Button variant="ghost" className="w-full" type="button">
                Resend Code
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default VerifyEmail;

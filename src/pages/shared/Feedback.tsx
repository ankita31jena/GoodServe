import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import MainLayout from "@/components/layout/MainLayout";
import { Smile, Meh, Frown, Heart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Feedback = () => {
  const [emojiRating, setEmojiRating] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Show success animation
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setEmojiRating(null);
      setFeedback("");
    }, 3000);
  };

  const emojis = [
    { icon: Frown, label: "😞 Poor", value: "poor", color: "text-red-500" },
    { icon: Meh, label: "😐 Okay", value: "okay", color: "text-orange-500" },
    { icon: Smile, label: "😊 Good", value: "good", color: "text-green-500" },
  ];

  if (isSubmitted) {
    return (
      <MainLayout>
        <div className="container max-w-2xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <Card className="w-full max-w-md text-center border-green-500/50 bg-green-500/5">
              <CardContent className="pt-12 pb-12">
                <div className="animate-scale-in">
                  <Heart className="h-20 w-20 mx-auto mb-6 text-green-600 fill-green-600 animate-pulse" />
                  <h2 className="text-3xl font-bold mb-4 text-green-700">
                    Thank you for making GoodServe better! 💚
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Your feedback helps us improve the platform and serve the community better.
                  </p>
                  <p className="text-sm text-green-600 font-medium">
                    Redirecting you back...
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-4" onClick={() => window.history.back()}>
          ← Back
        </Button>
        
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">How was your experience today?</CardTitle>
            <CardDescription>
              We'd love to hear your thoughts on using GoodServe
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Emoji Scale */}
              <div className="space-y-4">
                <Label className="text-base">Rate your experience</Label>
                <div className="flex justify-center gap-6">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji.value}
                      type="button"
                      onClick={() => setEmojiRating(emoji.value)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${
                        emojiRating === emoji.value
                          ? "bg-primary/10 scale-110 shadow-lg"
                          : "hover:bg-accent hover:scale-105"
                      }`}
                    >
                      <emoji.icon 
                        className={`h-14 w-14 ${
                          emojiRating === emoji.value 
                            ? emoji.color 
                            : "text-muted-foreground"
                        }`} 
                      />
                      <span className="text-sm font-medium">
                        {emoji.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback Text */}
              <div className="space-y-2">
                <Label htmlFor="feedback" className="text-base">
                  Tell us more (optional)
                </Label>
                <Textarea
                  id="feedback"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="How can we make GoodServe better for you?"
                  rows={5}
                  className="resize-none"
                />
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full h-12 text-base"
                disabled={!emojiRating}
              >
                Submit Feedback
              </Button>
              
              <p className="text-xs text-center text-muted-foreground">
                Your feedback helps us create a better experience for everyone in the GoodServe community
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Feedback;

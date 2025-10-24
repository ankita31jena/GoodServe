import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Award, Star } from "lucide-react";
import { useGamification } from "@/hooks/useGamification";

export const GamificationDisplay = () => {
  const { userPoints, userBadges, allBadges, isLoading } = useGamification();

  if (isLoading) {
    return <div>Loading gamification data...</div>;
  }

  const earnedBadgeIds = userBadges?.map((ub: any) => ub.badge_id) || [];
  const nextLevel = (userPoints?.level || 1) + 1;
  const pointsForNextLevel = nextLevel * 100;
  const progressToNextLevel = ((userPoints?.total_points || 0) % 100);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold">{userPoints?.total_points || 0}</p>
              <p className="text-sm text-muted-foreground">Total Points</p>
            </div>
            <div>
              <p className="text-2xl font-bold">Level {userPoints?.level || 1}</p>
              <p className="text-sm text-muted-foreground">Current Level</p>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Progress to Level {nextLevel}</span>
              <span>{progressToNextLevel}/100</span>
            </div>
            <Progress value={progressToNextLevel} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Your Badges ({userBadges?.length || 0}/{allBadges?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {allBadges?.map((badge: any) => {
              const isEarned = earnedBadgeIds.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-lg border text-center ${
                    isEarned ? "bg-primary/10 border-primary" : "bg-muted opacity-50"
                  }`}
                >
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <p className="font-semibold text-sm">{badge.name}</p>
                  <p className="text-xs text-muted-foreground">{badge.description}</p>
                  {!isEarned && (
                    <Badge variant="outline" className="mt-2">
                      {badge.points_required} pts
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

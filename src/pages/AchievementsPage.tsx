import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Navigation from "@/components/ui/navigation";
import { 
  Trophy, 
  Star, 
  Target, 
  Crown, 
  Medal, 
  Award, 
  Zap,
  Users,
  Building2,
  Heart,
  MessageSquare,
  CheckCircle,
  Flame,
  Sparkles
} from "lucide-react";

const AchievementsPage = () => {
  const userStats = {
    totalPoints: 2450,
    level: 8,
    nextLevelPoints: 2800,
    rank: "Gold Recruiter",
    completedChallenges: 24,
    totalChallenges: 30
  };

  const achievements = [
    {
      id: 1,
      title: "First Contact",
      description: "Send your first message to a candidate",
      icon: MessageSquare,
      points: 10,
      completed: true,
      rarity: "Common",
      progress: 100
    },
    {
      id: 2,
      title: "Perfect Match",
      description: "Successfully hire 5 candidates",
      icon: Target,
      points: 100,
      completed: true,
      rarity: "Rare",
      progress: 100
    },
    {
      id: 3,
      title: "Speed Demon",
      description: "Hire a candidate within 7 days",
      icon: Zap,
      points: 75,
      completed: true,
      rarity: "Uncommon",
      progress: 100
    },
    {
      id: 4,
      title: "Networking Pro",
      description: "Connect with 50 candidates",
      icon: Users,
      points: 150,
      completed: true,
      rarity: "Rare",
      progress: 100
    },
    {
      id: 5,
      title: "Quality Assessor",
      description: "Rate 25 candidate profiles",
      icon: Star,
      points: 50,
      completed: false,
      rarity: "Common",
      progress: 84
    },
    {
      id: 6,
      title: "Company Ambassador",
      description: "Complete your company profile with all details",
      icon: Building2,
      points: 25,
      completed: true,
      rarity: "Common",
      progress: 100
    },
    {
      id: 7,
      title: "Beloved Employer",
      description: "Receive 10 positive reviews from candidates",
      icon: Heart,
      points: 200,
      completed: false,
      rarity: "Epic",
      progress: 60
    },
    {
      id: 8,
      title: "Talent Hunter",
      description: "Hire candidates from 5 different industries",
      icon: Crown,
      points: 300,
      completed: false,
      rarity: "Legendary",
      progress: 40
    },
    {
      id: 9,
      title: "Streak Master",
      description: "Hire successfully for 30 consecutive days",
      icon: Flame,
      points: 500,
      completed: false,
      rarity: "Mythic",
      progress: 23
    }
  ];

  const leaderboard = [
    { rank: 1, name: "TechFlow Solutions", points: 15420, badge: "👑" },
    { rank: 2, name: "GreenTech Innovations", points: 13890, badge: "🥈" },
    { rank: 3, name: "HealthCore Systems", points: 12340, badge: "🥉" },
    { rank: 4, name: "FinanceFlow Pro", points: 11200, badge: "🏆" },
    { rank: 5, name: "EduTech Global", points: 10850, badge: "⭐" },
    { rank: 6, name: "CloudScale Infrastructure", points: 9760, badge: "💎" },
    { rank: 7, name: "DataDriven Analytics", points: 8940, badge: "🚀" },
    { rank: 8, name: "Your Company", points: 2450, badge: "🔥", isUser: true }
  ];

  const challenges = [
    {
      title: "Weekly Hiring Goal",
      description: "Hire 3 candidates this week",
      progress: 67,
      reward: "150 points",
      timeLeft: "3 days",
      difficulty: "Medium"
    },
    {
      title: "Multimedia Explorer",
      description: "Review 10 video profiles",
      progress: 40,
      reward: "75 points",
      timeLeft: "5 days",
      difficulty: "Easy"
    },
    {
      title: "Diversity Champion",
      description: "Hire from 3 different backgrounds",
      progress: 33,
      reward: "250 points",
      timeLeft: "2 weeks",
      difficulty: "Hard"
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common": return "text-gray-500";
      case "Uncommon": return "text-green-500";
      case "Rare": return "text-blue-500";
      case "Epic": return "text-purple-500";
      case "Legendary": return "text-yellow-500";
      case "Mythic": return "text-red-500";
      default: return "text-gray-500";
    }
  };

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case "Common": return "bg-gray-100 dark:bg-gray-800";
      case "Uncommon": return "bg-green-100 dark:bg-green-900";
      case "Rare": return "bg-blue-100 dark:bg-blue-900";
      case "Epic": return "bg-purple-100 dark:bg-purple-900";
      case "Legendary": return "bg-yellow-100 dark:bg-yellow-900";
      case "Mythic": return "bg-red-100 dark:bg-red-900";
      default: return "bg-gray-100 dark:bg-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            🏆 Gamification System
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Achievements & 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Rewards</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track your progress, earn achievements, and compete with other companies on our platform.
          </p>
        </div>

        {/* User Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-primary to-primary-glow text-primary-foreground border-0">
            <CardContent className="p-6 text-center">
              <Trophy className="w-8 h-8 mx-auto mb-3" />
              <div className="text-2xl font-bold">{userStats.totalPoints}</div>
              <div className="text-sm opacity-90">Total Points</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent to-primary text-primary-foreground border-0">
            <CardContent className="p-6 text-center">
              <Medal className="w-8 h-8 mx-auto mb-3" />
              <div className="text-2xl font-bold">Level {userStats.level}</div>
              <div className="text-sm opacity-90">{userStats.rank}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-success to-accent text-primary-foreground border-0">
            <CardContent className="p-6 text-center">
              <CheckCircle className="w-8 h-8 mx-auto mb-3" />
              <div className="text-2xl font-bold">{userStats.completedChallenges}</div>
              <div className="text-sm opacity-90">Completed</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-warning to-accent text-primary-foreground border-0">
            <CardContent className="p-6 text-center">
              <Sparkles className="w-8 h-8 mx-auto mb-3" />
              <div className="text-2xl font-bold">#8</div>
              <div className="text-sm opacity-90">Global Rank</div>
            </CardContent>
          </Card>
        </div>

        {/* Progress to Next Level */}
        <Card className="mb-12 bg-card border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Progress to Level {userStats.level + 1}</h3>
              <span className="text-sm text-muted-foreground">
                {userStats.totalPoints} / {userStats.nextLevelPoints} points
              </span>
            </div>
            <Progress 
              value={(userStats.totalPoints / userStats.nextLevelPoints) * 100} 
              className="h-3"
            />
            <p className="text-sm text-muted-foreground mt-2">
              {userStats.nextLevelPoints - userStats.totalPoints} points needed for next level
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Achievements */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <Card 
                    key={achievement.id} 
                    className={`hover:shadow-hover transition-smooth border-0 ${
                      achievement.completed 
                        ? getRarityBg(achievement.rarity)
                        : 'bg-card opacity-75'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${
                          achievement.completed 
                            ? 'bg-white/20' 
                            : 'bg-secondary'
                        }`}>
                          <Icon className={`w-5 h-5 ${
                            achievement.completed 
                              ? getRarityColor(achievement.rarity)
                              : 'text-muted-foreground'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-sm">{achievement.title}</h4>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${getRarityColor(achievement.rarity)}`}
                            >
                              {achievement.rarity}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">
                            {achievement.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium">
                              {achievement.points} points
                            </span>
                            {achievement.completed ? (
                              <Badge className="text-xs">Completed</Badge>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                {achievement.progress}%
                              </span>
                            )}
                          </div>
                          {!achievement.completed && (
                            <Progress 
                              value={achievement.progress} 
                              className="h-1 mt-2"
                            />
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard */}
            <Card className="bg-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Crown className="w-5 h-5 text-primary" />
                  <span>Leaderboard</span>
                </CardTitle>
                <CardDescription>Top performing companies this month</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
                  {leaderboard.map((entry) => (
                    <div 
                      key={entry.rank} 
                      className={`flex items-center justify-between p-3 ${
                        entry.isUser ? 'bg-primary/10 border-l-4 border-primary' : 'hover:bg-secondary/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{entry.badge}</span>
                        <div>
                          <div className={`text-sm font-medium ${
                            entry.isUser ? 'text-primary' : ''
                          }`}>
                            {entry.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            #{entry.rank}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm font-medium">
                        {entry.points.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Challenges */}
            <Card className="bg-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-primary" />
                  <span>Active Challenges</span>
                </CardTitle>
                <CardDescription>Limited time opportunities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {challenges.map((challenge, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">{challenge.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {challenge.difficulty}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {challenge.description}
                    </p>
                    <Progress value={challenge.progress} className="h-2" />
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{challenge.timeLeft} left</span>
                      <span className="font-medium text-primary">{challenge.reward}</span>
                    </div>
                  </div>
                ))}
                <Button className="w-full mt-4" size="sm">
                  View All Challenges
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsPage;
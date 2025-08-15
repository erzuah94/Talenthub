import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/ui/navigation";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Building2, 
  Target, 
  Award, 
  Calendar,
  Globe,
  Briefcase,
  Star
} from "lucide-react";

const StatisticsPage = () => {
  const mainStats = [
    {
      label: "Total Candidates",
      value: "12,847",
      change: "+23%",
      trend: "up",
      icon: Users,
      description: "Active job seekers"
    },
    {
      label: "Partner Companies",
      value: "1,543",
      change: "+18%",
      trend: "up",
      icon: Building2,
      description: "Actively hiring"
    },
    {
      label: "Successful Matches",
      value: "8,921",
      change: "+31%",
      trend: "up",
      icon: Target,
      description: "Jobs filled this year"
    },
    {
      label: "Average Match Time",
      value: "14 days",
      change: "-12%",
      trend: "down",
      icon: Calendar,
      description: "Time to hire"
    }
  ];

  const industryStats = [
    { name: "Technology", candidates: 3247, companies: 412, matchRate: "87%" },
    { name: "Healthcare", candidates: 2156, companies: 298, matchRate: "82%" },
    { name: "Finance", candidates: 1892, companies: 234, matchRate: "79%" },
    { name: "Education", candidates: 1634, companies: 189, matchRate: "85%" },
    { name: "Marketing", candidates: 1298, companies: 156, matchRate: "83%" },
    { name: "Sales", candidates: 1087, companies: 143, matchRate: "88%" },
    { name: "Design", candidates: 956, companies: 98, matchRate: "91%" },
    { name: "Operations", candidates: 577, companies: 67, matchRate: "76%" }
  ];

  const locationStats = [
    { city: "Accra", candidates: 2156, avgSalary: "₵45k", topSkill: "React" },
    { city: "Kumasi", candidates: 1892, avgSalary: "₵38k", topSkill: "Python" },
    { city: "Tema", candidates: 1634, avgSalary: "₵42k", topSkill: "AWS" },
    { city: "Takoradi", candidates: 1298, avgSalary: "₵35k", topSkill: "Node.js" },
    { city: "Tamale", candidates: 1087, avgSalary: "₵32k", topSkill: "Machine Learning" },
    { city: "Cape Coast", candidates: 956, avgSalary: "₵30k", topSkill: "Docker" }
  ];

  const performanceMetrics = [
    { 
      metric: "Platform Success Rate", 
      value: "85.3%", 
      description: "Candidates successfully placed",
      icon: Award,
      color: "text-success"
    },
    { 
      metric: "Company Satisfaction", 
      value: "4.7/5", 
      description: "Average company rating",
      icon: Star,
      color: "text-warning"
    },
    { 
      metric: "Time to First Response", 
      value: "2.3 hours", 
      description: "Average company response time",
      icon: Calendar,
      color: "text-primary"
    },
    { 
      metric: "Ghana Coverage", 
      value: "16 regions", 
      description: "Candidates across Ghana",
      icon: Globe,
      color: "text-accent"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            📊 Platform Analytics
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Employment 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Statistics</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time insights into our platform's performance and recruitment outcomes.
          </p>
        </div>

        {/* Main Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {mainStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-hover transition-smooth bg-card border-0">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Icon className="w-8 h-8 text-primary" />
                    <div className={`flex items-center text-sm ${
                      stat.trend === 'up' ? 'text-success' : 'text-primary'
                    }`}>
                      <TrendingUp className={`w-4 h-4 mr-1 ${
                        stat.trend === 'down' ? 'rotate-180' : ''
                      }`} />
                      {stat.change}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-foreground mb-1">{stat.label}</div>
                  <div className="text-xs text-muted-foreground">{stat.description}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Performance Metrics */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Performance Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <Card key={index} className="hover:shadow-hover transition-smooth bg-card border-0">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <Icon className={`w-6 h-6 ${metric.color}`} />
                      <div className="text-2xl font-bold">{metric.value}</div>
                    </div>
                    <div className="text-sm font-medium mb-1">{metric.metric}</div>
                    <div className="text-xs text-muted-foreground">{metric.description}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Industry Breakdown */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Industry Breakdown</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {industryStats.map((industry, index) => (
              <Card key={index} className="hover:shadow-hover transition-smooth bg-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">{industry.name}</h3>
                    <Badge variant="secondary" className="text-sm">
                      {industry.matchRate} match rate
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-primary">{industry.candidates.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Candidates</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-accent">{industry.companies}</div>
                      <div className="text-sm text-muted-foreground">Companies</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Location Statistics */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Top Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locationStats.map((location, index) => (
              <Card key={index} className="hover:shadow-hover transition-smooth bg-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">{location.city}</h3>
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Candidates</span>
                      <span className="font-medium">{location.candidates.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Avg Salary</span>
                      <span className="font-medium text-success">{location.avgSalary}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Top Skill</span>
                      <Badge variant="outline" className="text-xs">
                        {location.topSkill}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Search, 
  BarChart3, 
  Award, 
  MessageSquare, 
  Shield,
  Zap,
  Target
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Upload,
      title: "Multimedia Profiles",
      description: "Upload videos, audio recordings, and images to showcase your skills beyond traditional resumes.",
      badge: "Enhanced",
      gradient: "from-primary to-primary-glow"
    },
    {
      icon: Search,
      title: "Advanced Search",
      description: "AI-powered filtering helps companies find candidates that perfectly match their requirements.",
      badge: "AI-Powered",
      gradient: "from-accent to-primary"
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Track employment outcomes, company rankings, and key statistics with live dashboard insights.",
      badge: "Live Data",
      gradient: "from-success to-accent"
    },
    {
      icon: Award,
      title: "Gamification System",
      description: "Earn badges and rankings based on hiring success and platform engagement.",
      badge: "Engaging",
      gradient: "from-warning to-accent"
    },
    {
      icon: MessageSquare,
      title: "Direct Communication",
      description: "Seamless messaging system for companies to connect directly with potential candidates.",
      badge: "Instant",
      gradient: "from-primary to-success"
    },
    {
      icon: Shield,
      title: "Secure Platform",
      description: "Enterprise-grade security with user authentication and protected data processing.",
      badge: "Secure",
      gradient: "from-primary to-accent"
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: "For Job Seekers",
      description: "Present your skills dynamically, increase visibility, and connect with opportunities that match your talents.",
      color: "text-primary"
    },
    {
      icon: Zap,
      title: "For Companies",
      description: "Streamlined recruitment process, find qualified candidates efficiently, and build your employer brand.",
      color: "text-accent"
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            ✨ Platform Features
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Everything You Need for 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Smart Hiring</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our comprehensive platform bridges the gap between talented candidates and forward-thinking companies 
            through innovative technology and engaging experiences.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-hover transition-smooth bg-gradient-card border-0 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-smooth`} />
                <CardHeader className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.gradient}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-primary transition-smooth">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="p-8 hover:shadow-hover transition-smooth bg-card border-0">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-secondary ${benefit.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
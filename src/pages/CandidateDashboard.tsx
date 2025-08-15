import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { api, Application } from "@/lib/api";
import Navigation from "@/components/ui/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  Briefcase, 
  FileText, 
  TrendingUp, 
  Calendar,
  DollarSign,
  Eye,
  MessageSquare,
  Star,
  Plus,
  Filter,
  Search,
  BarChart3,
  Award,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  MapPin,
  Building2,
  Target,
  Zap
} from "lucide-react";

const CandidateDashboard = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [tabLoading, setTabLoading] = useState(false);

  // Handle tab parameter from URL
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['overview', 'applications', 'profile', 'insights'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  // Load applications when applications tab is active
  useEffect(() => {
    if (activeTab === 'applications') {
      loadApplications();
    }
  }, [activeTab]);

  const handleTabChange = async (value: string) => {
    setTabLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    setActiveTab(value);
    setTabLoading(false);
  };

  const loadApplications = async () => {
    setLoading(true);
    try {
      const data = await api.getApplications();
      setApplications(data);
    } catch (error) {
      console.error('Failed to load applications:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats from real data
  const userSkills = user?.type === 'candidate' ? (user as any).skills || [] : [];
  const candidateStats = {
    totalApplications: applications.length,
    pendingApplications: applications.filter(app => app.status === 'pending').length,
    interviewsScheduled: applications.filter(app => app.status === 'interviewed').length,
    offersReceived: applications.filter(app => app.status === 'offered').length,
    profileViews: 89, // This would come from profile view tracking
    averageRating: 4.8, // This would come from reviews
    skillsCompleted: userSkills.length,
    totalSkills: userSkills.length > 0 ? userSkills.length : 15
  };

  const recentApplications = [
    {
      id: 1,
      job: {
        title: "Senior React Developer",
        company: "TechFlow Solutions",
        location: "Accra, Ghana",
        salary: { min: 45000, max: 65000, currency: "GHS" }
      },
      appliedAt: "2024-01-15T10:00:00Z",
      status: "pending",
      companyLogo: "🚀"
    },
    {
      id: 2,
      job: {
        title: "Data Scientist",
        company: "GreenTech Innovations",
        location: "Kumasi, Ghana",
        salary: { min: 38000, max: 55000, currency: "GHS" }
      },
      appliedAt: "2024-01-14T15:30:00Z",
      status: "reviewed",
      companyLogo: "🌱"
    },
    {
      id: 3,
      job: {
        title: "UX/UI Designer",
        company: "HealthCore Systems",
        location: "Tema, Ghana",
        salary: { min: 32000, max: 45000, currency: "GHS" }
      },
      appliedAt: "2024-01-13T09:15:00Z",
      status: "interviewed",
      companyLogo: "⚕️"
    }
  ];

  // Get skills from user profile or use default skills
  const skills = userSkills.length > 0 ? userSkills.map((skill: string, index: number) => ({
    name: skill,
    level: Math.floor(Math.random() * 30) + 70, // Random level between 70-100 for demo
    category: index % 3 === 0 ? "Frontend" : index % 3 === 1 ? "Backend" : "Other"
  })) : [
    { name: "React", level: 90, category: "Frontend" },
    { name: "TypeScript", level: 85, category: "Frontend" },
    { name: "Node.js", level: 80, category: "Backend" },
    { name: "Python", level: 75, category: "Backend" },
    { name: "AWS", level: 70, category: "Cloud" },
    { name: "Docker", level: 65, category: "DevOps" }
  ];

  const achievements = [
    {
      id: 1,
      title: "First Application",
      description: "Submitted your first job application",
      icon: "🎯",
      completed: true,
      points: 10
    },
    {
      id: 2,
      title: "Profile Complete",
      description: "Completed your profile with all details",
      icon: "✅",
      completed: true,
      points: 25
    },
    {
      id: 3,
      title: "Interview Ready",
      description: "Scheduled your first interview",
      icon: "🎤",
      completed: false,
      points: 50
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'reviewed': return 'bg-blue-100 text-blue-800';
      case 'interviewed': return 'bg-purple-100 text-purple-800';
      case 'offered': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'reviewed': return <Eye className="w-4 h-4" />;
      case 'interviewed': return <MessageSquare className="w-4 h-4" />;
      case 'offered': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Welcome back, <span className="bg-gradient-primary bg-clip-text text-transparent">{user?.name}</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Track your applications, manage your profile, and grow your career
            </p>
          </div>
          
          <div className="flex gap-2 mt-4 md:mt-0">
            <Button 
              className="flex items-center gap-2"
              onClick={async () => {
                setTabLoading(true);
                await new Promise(resolve => setTimeout(resolve, 600));
                navigate('/jobs');
              }}
            >
              <Plus className="w-4 h-4" />
              Apply to Jobs
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 bg-gradient-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
                  <p className="text-2xl font-bold">{candidateStats.totalApplications}</p>
                </div>
                <FileText className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Profile Views</p>
                  <p className="text-2xl font-bold">{candidateStats.profileViews}</p>
                </div>
                <Eye className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
                  <p className="text-2xl font-bold">{candidateStats.averageRating}</p>
                </div>
                <Star className="w-8 h-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Skills Completed</p>
                  <p className="text-2xl font-bold">{candidateStats.skillsCompleted}/{candidateStats.totalSkills}</p>
                </div>
                <Target className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {tabLoading && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Loading overview...</p>
              </div>
            )}
            {!tabLoading && (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent Applications */}
                  <Card className="border-0 bg-gradient-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Recent Applications
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {applications.length === 0 ? (
                          <div className="text-center py-6">
                            <FileText className="w-8 w-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">No applications yet</p>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="mt-2"
                              onClick={() => navigate('/jobs')}
                            >
                              Browse Jobs
                            </Button>
                          </div>
                        ) : (
                          applications.slice(0, 3).map((application) => (
                            <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                              <div className="flex items-center space-x-3">
                                <Avatar className="w-10 h-10">
                                  <AvatarFallback className="bg-gradient-primary text-white">
                                    {application.candidate?.name?.split(' ').map(n => n[0]).join('') || 'JD'}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">Application #{application.id}</p>
                                  <p className="text-sm text-muted-foreground">Job ID: {application.jobId}</p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <Calendar className="w-3 h-3 text-muted-foreground" />
                                    <span className="text-xs">
                                      {new Date(application.appliedAt).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className={getStatusColor(application.status)}>
                                  {getStatusIcon(application.status)}
                                  <span className="ml-1">{application.status}</span>
                                </Badge>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {application.coverLetter ? 'With cover letter' : 'No cover letter'}
                                </p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Skills Progress */}
                  <Card className="border-0 bg-gradient-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        Skills Progress
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {skills.map((skill) => (
                          <div key={skill.name} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">{skill.name}</span>
                              <span className="text-sm text-muted-foreground">{skill.level}%</span>
                            </div>
                            <Progress value={skill.level} className="h-2" />
                            <div className="flex justify-between items-center">
                              <Badge variant="outline" className="text-xs">
                                {skill.category}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Achievements */}
                <Card className="border-0 bg-gradient-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {achievements.map((achievement) => (
                        <div key={achievement.id} className={`p-4 border rounded-lg ${achievement.completed ? 'bg-card' : 'bg-muted/50'}`}>
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{achievement.icon}</div>
                            <div>
                              <h4 className="font-medium">{achievement.title}</h4>
                              <p className="text-sm text-muted-foreground">{achievement.description}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant={achievement.completed ? "default" : "outline"} className="text-xs">
                                  {achievement.points} points
                                </Badge>
                                {achievement.completed && (
                                  <CheckCircle className="w-4 h-4 text-success" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            {tabLoading && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Loading applications...</p>
              </div>
            )}
            {!tabLoading && (
            <Card className="border-0 bg-gradient-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Application History</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                      <p className="mt-2 text-sm text-gray-600">Loading applications...</p>
                    </div>
                  ) : applications.length === 0 ? (
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
                      <p className="text-gray-600 mb-4">Start applying to jobs to see your application history here.</p>
                      <Button onClick={() => navigate('/jobs')}>
                        Browse Jobs
                      </Button>
                    </div>
                  ) : (
                    applications.map((application) => (
                      <div key={application.id} className="flex items-center justify-between p-6 border rounded-lg bg-card">
                        <div className="flex items-center space-x-4">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-gradient-primary text-white">
                              {application.candidate?.name?.split(' ').map(n => n[0]).join('') || 'JD'}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold">Application #{application.id}</h3>
                            <p className="text-sm text-muted-foreground">Job ID: {application.jobId}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-muted-foreground" />
                                <span className="text-sm">
                                  Applied {new Date(application.appliedAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <Badge className={getStatusColor(application.status)}>
                              {getStatusIcon(application.status)}
                              <span className="ml-1">{application.status}</span>
                            </Badge>
                            <p className="text-xs text-muted-foreground mt-1">
                              {application.coverLetter ? 'With cover letter' : 'No cover letter'}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            {tabLoading && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Loading profile...</p>
              </div>
            )}
            {!tabLoading && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 bg-gradient-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Profile Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback className="bg-gradient-primary text-white">
                          {user?.name?.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{user?.name}</h3>
                        <p className="text-muted-foreground">{user?.type === 'candidate' ? (user as any).title || (user as any).profession || 'Professional' : 'Professional'}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Star className="w-4 h-4 fill-warning text-warning" />
                          <span className="text-sm font-medium">{candidateStats.averageRating}</span>
                          <span className="text-sm text-muted-foreground">(89 reviews)</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium">Experience</p>
                        <p className="text-sm text-muted-foreground">{user?.type === 'candidate' ? (user as any).experience || 'Not specified' : 'Not specified'}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted-foreground">{user?.type === 'candidate' ? (user as any).location || 'Not specified' : 'Not specified'}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Availability</p>
                        <p className="text-sm text-muted-foreground">{user?.type === 'candidate' ? ((user as any).available ? 'Available' : 'Not available') : 'Not specified'}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Remote Work</p>
                        <p className="text-sm text-muted-foreground">{user?.type === 'candidate' ? ((user as any).preferredWorkType || 'Not specified') : 'Not specified'}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Skills & Expertise
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            )}
          </TabsContent>

          {/* Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            {tabLoading && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Loading insights...</p>
              </div>
            )}
            {!tabLoading && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 bg-gradient-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Application Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Application Success Rate</span>
                        <span className="text-sm text-muted-foreground">73%</span>
                      </div>
                      <Progress value={73} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Interview Rate</span>
                        <span className="text-sm text-muted-foreground">40%</span>
                      </div>
                      <Progress value={40} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Profile Completion</span>
                        <span className="text-sm text-muted-foreground">85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Career Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Profile Views This Month</span>
                      <span className="font-semibold">+15%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Applications Submitted</span>
                      <span className="font-semibold">+8%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Interview Invitations</span>
                      <span className="font-semibold">+12%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Skills in Demand</span>
                      <span className="font-semibold">React, TypeScript</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CandidateDashboard; 
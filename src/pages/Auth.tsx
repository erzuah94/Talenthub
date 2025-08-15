import { useState, useEffect } from "react";
import { useSearchParams, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Users, Building2, ArrowLeft, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

// Form validation schemas
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const candidateRegisterSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  profession: z.string().min(2, 'Profession is required'),
  location: z.string().min(2, 'Location is required'),
  skills: z.string().min(2, 'Skills are required'),
  bio: z.string().min(10, 'Bio must be at least 10 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const companyRegisterSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  industry: z.string().min(2, 'Industry is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const Auth = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { login, register, isLoading, isAuthenticated, user } = useAuth();
  const [userType, setUserType] = useState<'candidate' | 'company'>('candidate');
  
  // Redirect to specific dashboard if already authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    const target = user?.type === 'company' ? '/company-dashboard' : '/candidate-dashboard';
    navigate(target, { replace: true });
  }, [isAuthenticated, user, navigate]);
  
  useEffect(() => {
    const type = searchParams.get('type');
    if (type === 'company') {
      setUserType('company');
    }
  }, [searchParams]);

  // Form hooks
  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  });

  const candidateRegisterForm = useForm<z.infer<typeof candidateRegisterSchema>>({
    resolver: zodResolver(candidateRegisterSchema),
  });

  const companyRegisterForm = useForm<z.infer<typeof companyRegisterSchema>>({
    resolver: zodResolver(companyRegisterSchema),
  });

  // Form handlers
  const onLogin = async (data: z.infer<typeof loginSchema>) => {
    try {
      const loggedInUser = await login(data.email, data.password);
      // Wait a bit for the auth context to update
      setTimeout(() => {
        const target = (loggedInUser?.type === 'company') ? '/company-dashboard' : '/candidate-dashboard';
        navigate(target, { replace: true });
      }, 100);
    } catch (error) {
      // Error is handled by the auth context
    }
  };

  const onCandidateRegister = async (data: z.infer<typeof candidateRegisterSchema>) => {
    try {
      await register({
        email: data.email,
        password: data.password,
        name: `${data.firstName} ${data.lastName}`,
        type: 'candidate',
        profession: data.profession,
        location: data.location,
        skills: data.skills.split(',').map(skill => skill.trim()),
        bio: data.bio,
      });
      navigate('/candidate-dashboard', { replace: true });
    } catch (error) {
      // Error is handled by the auth context
    }
  };

  const onCompanyRegister = async (data: z.infer<typeof companyRegisterSchema>) => {
    try {
      await register({
        email: data.email,
        password: data.password,
        name: data.companyName,
        type: 'company',
        industry: data.industry,
      });
      navigate('/company-dashboard', { replace: true });
    } catch (error) {
      // Error is handled by the auth context
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back to Home */}
        <div className="mb-6">
          <Button variant="ghost" asChild className="text-muted-foreground">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <Card className="shadow-card border-0 bg-gradient-card">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="p-3 rounded-full bg-gradient-primary">
                {userType === 'candidate' ? (
                  <Users className="w-8 h-8 text-white" />
                ) : (
                  <Building2 className="w-8 h-8 text-white" />
                )}
              </div>
            </div>
            <div>
              <CardTitle className="text-2xl">Join TalentHub</CardTitle>
              <div className="flex justify-center mt-2">
                <Badge variant="outline">
                  {userType === 'candidate' ? 'Candidate Portal' : 'Company Portal'}
                </Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Sign In</TabsTrigger>
                <TabsTrigger value="register">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4 mt-6">
                <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input 
                      id="login-email" 
                      type="email" 
                      placeholder="Enter your email"
                      {...loginForm.register('email')}
                    />
                    {loginForm.formState.errors.email && (
                      <p className="text-sm text-destructive">
                        {loginForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input 
                      id="login-password" 
                      type="password" 
                      placeholder="Enter your password"
                      {...loginForm.register('password')}
                    />
                    {loginForm.formState.errors.password && (
                      <p className="text-sm text-destructive">
                        {loginForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full mt-6" 
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Signing In...
                      </>
                    ) : (
                      'Sign In'
                    )}
                  </Button>
                </form>
                <div className="text-center">
                  <Button variant="link" className="text-sm">
                    Forgot your password?
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="register" className="space-y-4 mt-6">
                {userType === 'candidate' ? (
                  <form onSubmit={candidateRegisterForm.handleSubmit(onCandidateRegister)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="candidate-firstName">First Name</Label>
                        <Input 
                          id="candidate-firstName" 
                          placeholder="John"
                          {...candidateRegisterForm.register('firstName')}
                        />
                        {candidateRegisterForm.formState.errors.firstName && (
                          <p className="text-sm text-destructive">
                            {candidateRegisterForm.formState.errors.firstName.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="candidate-lastName">Last Name</Label>
                        <Input 
                          id="candidate-lastName" 
                          placeholder="Doe"
                          {...candidateRegisterForm.register('lastName')}
                        />
                        {candidateRegisterForm.formState.errors.lastName && (
                          <p className="text-sm text-destructive">
                            {candidateRegisterForm.formState.errors.lastName.message}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="candidate-email">Email</Label>
                      <Input 
                        id="candidate-email" 
                        type="email" 
                        placeholder="john.doe@example.com"
                        {...candidateRegisterForm.register('email')}
                      />
                      {candidateRegisterForm.formState.errors.email && (
                        <p className="text-sm text-destructive">
                          {candidateRegisterForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="candidate-profession">Profession</Label>
                      <Input 
                        id="candidate-profession" 
                        placeholder="Software Developer"
                        {...candidateRegisterForm.register('profession')}
                      />
                      {candidateRegisterForm.formState.errors.profession && (
                        <p className="text-sm text-destructive">
                          {candidateRegisterForm.formState.errors.profession.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="candidate-location">Location</Label>
                      <Input 
                        id="candidate-location" 
                        placeholder="Accra, Ghana"
                        {...candidateRegisterForm.register('location')}
                      />
                      {candidateRegisterForm.formState.errors.location && (
                        <p className="text-sm text-destructive">
                          {candidateRegisterForm.formState.errors.location.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="candidate-skills">Skills (comma separated)</Label>
                      <Input 
                        id="candidate-skills" 
                        placeholder="React, Node.js, TypeScript, AWS"
                        {...candidateRegisterForm.register('skills')}
                      />
                      {candidateRegisterForm.formState.errors.skills && (
                        <p className="text-sm text-destructive">
                          {candidateRegisterForm.formState.errors.skills.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="candidate-bio">Bio</Label>
                      <textarea 
                        id="candidate-bio" 
                        placeholder="Tell us about yourself, your experience, and what you're looking for..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows={3}
                        {...candidateRegisterForm.register('bio')}
                      />
                      {candidateRegisterForm.formState.errors.bio && (
                        <p className="text-sm text-destructive">
                          {candidateRegisterForm.formState.errors.bio.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="candidate-password">Password</Label>
                      <Input 
                        id="candidate-password" 
                        type="password" 
                        placeholder="Create a password"
                        {...candidateRegisterForm.register('password')}
                      />
                      {candidateRegisterForm.formState.errors.password && (
                        <p className="text-sm text-destructive">
                          {candidateRegisterForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="candidate-confirmPassword">Confirm Password</Label>
                      <Input 
                        id="candidate-confirmPassword" 
                        type="password" 
                        placeholder="Confirm your password"
                        {...candidateRegisterForm.register('confirmPassword')}
                      />
                      {candidateRegisterForm.formState.errors.confirmPassword && (
                        <p className="text-sm text-destructive">
                          {candidateRegisterForm.formState.errors.confirmPassword.message}
                        </p>
                      )}
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full mt-6" 
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        'Create Account'
                      )}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={companyRegisterForm.handleSubmit(onCompanyRegister)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="company-name">Company Name</Label>
                      <Input 
                        id="company-name" 
                        placeholder="Tech Solutions Inc."
                        {...companyRegisterForm.register('companyName')}
                      />
                      {companyRegisterForm.formState.errors.companyName && (
                        <p className="text-sm text-destructive">
                          {companyRegisterForm.formState.errors.companyName.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company-email">Work Email</Label>
                      <Input 
                        id="company-email" 
                        type="email" 
                        placeholder="hr@company.com"
                        {...companyRegisterForm.register('email')}
                      />
                      {companyRegisterForm.formState.errors.email && (
                        <p className="text-sm text-destructive">
                          {companyRegisterForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company-industry">Industry</Label>
                      <Input 
                        id="company-industry" 
                        placeholder="Technology"
                        {...companyRegisterForm.register('industry')}
                      />
                      {companyRegisterForm.formState.errors.industry && (
                        <p className="text-sm text-destructive">
                          {companyRegisterForm.formState.errors.industry.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company-password">Password</Label>
                      <Input 
                        id="company-password" 
                        type="password" 
                        placeholder="Create a password"
                        {...companyRegisterForm.register('password')}
                      />
                      {companyRegisterForm.formState.errors.password && (
                        <p className="text-sm text-destructive">
                          {companyRegisterForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company-confirmPassword">Confirm Password</Label>
                      <Input 
                        id="company-confirmPassword" 
                        type="password" 
                        placeholder="Confirm your password"
                        {...companyRegisterForm.register('confirmPassword')}
                      />
                      {companyRegisterForm.formState.errors.confirmPassword && (
                        <p className="text-sm text-destructive">
                          {companyRegisterForm.formState.errors.confirmPassword.message}
                        </p>
                      )}
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full mt-6" 
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        'Create Account'
                      )}
                    </Button>
                  </form>
                )}
              </TabsContent>
            </Tabs>

            {/* User Type Toggle */}
            <div className="mt-6 pt-6 border-t text-center">
              <p className="text-sm text-muted-foreground mb-3">
                Looking for something else?
              </p>
              <div className="flex gap-2">
                <Button 
                  variant={userType === 'candidate' ? 'default' : 'outline'} 
                  size="sm" 
                  className="flex-1"
                  onClick={() => setUserType('candidate')}
                >
                  <Users className="w-4 h-4 mr-2" />
                  I'm a Candidate
                </Button>
                <Button 
                  variant={userType === 'company' ? 'default' : 'outline'} 
                  size="sm" 
                  className="flex-1"
                  onClick={() => setUserType('company')}
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  I'm a Company
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
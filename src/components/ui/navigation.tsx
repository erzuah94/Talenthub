import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Users, Building2, BarChart3, Award, Menu, X, Briefcase, LayoutDashboard, LogOut, Settings as SettingsIcon, User as UserIcon } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const handleNavigation = async (href: string) => {
    setIsNavigating(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    navigate(href);
    setIsNavigating(false);
  };

  const navItems = [
    { name: "Candidates", href: "/candidates", icon: Users },
    { name: "Companies", href: "/companies", icon: Building2 },
    { name: "Jobs", href: "/jobs", icon: Briefcase },
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Statistics", href: "/statistics", icon: BarChart3 },
    { name: "Achievements", href: "/achievements", icon: Award },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button 
            onClick={async () => {
              setIsNavigating(true);
              await new Promise(resolve => setTimeout(resolve, 400));
              navigate('/');
              setIsNavigating(false);
            }}
            disabled={isNavigating}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              TalentHub
            </span>
            {isNavigating && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary ml-2"></div>
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.href)}
                  disabled={isNavigating}
                  className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                  {isNavigating && (
                    <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current"></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Area */}
          <div className="hidden md:flex items-center space-x-3">
            {!isAuthenticated ? (
              <>
                <Button 
                  variant="outline" 
                  disabled={isNavigating}
                  onClick={async () => {
                    setIsNavigating(true);
                    await new Promise(resolve => setTimeout(resolve, 500));
                    navigate('/auth/login');
                    setIsNavigating(false);
                  }}
                >
                  {isNavigating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                      Loading...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </Button>
                <Button 
                  disabled={isNavigating}
                  onClick={async () => {
                    setIsNavigating(true);
                    await new Promise(resolve => setTimeout(resolve, 500));
                    navigate('/auth/register');
                    setIsNavigating(false);
                  }}
                >
                  {isNavigating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                      Loading...
                    </>
                  ) : (
                    'Get Started'
                  )}
                </Button>
              </>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 rounded-full px-2 py-1 hover:bg-secondary">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{user?.name?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium hidden lg:block">
                      {user?.name || 'User'}
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="flex items-center gap-2">
                    <UserIcon className="h-4 w-4" />
                    {user?.name || 'User'}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={async () => {
                    setIsNavigating(true);
                    await new Promise(resolve => setTimeout(resolve, 500));
                    navigate('/profile');
                    setIsNavigating(false);
                  }}>
                    <UserIcon className="h-4 w-4 mr-2" /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={async () => {
                    setIsNavigating(true);
                    await new Promise(resolve => setTimeout(resolve, 500));
                    navigate('/settings');
                    setIsNavigating(false);
                  }}>
                    <SettingsIcon className="h-4 w-4 mr-2" /> Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={async () => {
                      setIsNavigating(true);
                      await new Promise(resolve => setTimeout(resolve, 300));
                      await logout();
                      navigate('/', { replace: true });
                      setIsNavigating(false);
                    }}
                  >
                    <LogOut className="h-4 w-4 mr-2" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-card">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      "flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <div className="pt-3 space-y-2">
                {!isAuthenticated ? (
                  <>
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/auth/login" onClick={() => setIsMenuOpen(false)}>Sign In</Link>
                    </Button>
                    <Button className="w-full" asChild>
                      <Link to="/auth/register" onClick={() => setIsMenuOpen(false)}>Get Started</Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/profile" onClick={() => setIsMenuOpen(false)}>Profile</Link>
                    </Button>
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/settings" onClick={() => setIsMenuOpen(false)}>Settings</Link>
                    </Button>
                    <Button
                      className="w-full"
                      onClick={async () => {
                        await logout();
                        setIsMenuOpen(false);
                        navigate('/', { replace: true });
                      }}
                    >
                      Logout
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
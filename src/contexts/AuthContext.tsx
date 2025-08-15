import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { api, User } from '@/lib/api';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (userData: {
    email: string;
    password: string;
    name: string;
    type: 'candidate' | 'company';
    [key: string]: any;
  }) => Promise<User>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is authenticated on app load
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('authToken');
      if (token) {
        try {
          const currentUser = await api.getCurrentUser();
          setUser(currentUser);
        } catch (error) {
          console.error('Failed to get current user:', error);
          localStorage.removeItem('authToken');
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    try {
      setIsLoading(true);
      const { user: userData, token } = await api.login(email, password);
      
      localStorage.setItem('authToken', token);
      setUser(userData);
      
      toast.success(`Welcome back, ${userData.name}!`);
      return userData;
    } catch (error) {
      console.error('Login failed:', error);
      
      // Show specific error messages
      if (error instanceof Error) {
        if (error.message.includes('Invalid email or password')) {
          toast.error('Invalid email or password. Please check your credentials.');
        } else {
          toast.error(error.message || 'Login failed. Please try again.');
        }
      } else {
        toast.error('Login failed. Please try again.');
      }
      
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: {
    email: string;
    password: string;
    name: string;
    type: 'candidate' | 'company';
    [key: string]: any;
  }): Promise<User> => {
    try {
      setIsLoading(true);
      const { user: newUser, token } = await api.register(userData);
      
      localStorage.setItem('authToken', token);
      setUser(newUser);
      
      toast.success(`Welcome to TalentHub, ${newUser.name}!`);
      return newUser;
    } catch (error) {
      console.error('Registration failed:', error);
      
      // Show specific error messages
      if (error instanceof Error) {
        if (error.message.includes('Email already registered')) {
          toast.error('An account with this email already exists. Please sign in instead.');
        } else {
          toast.error(error.message || 'Registration failed. Please try again.');
        }
      } else {
        toast.error('Registration failed. Please try again.');
      }
      
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch (error) {
      console.error('Logout API call failed:', error);
    } finally {
      localStorage.removeItem('authToken');
      setUser(null);
      toast.success('You have been logged out successfully.');
    }
  };

  const updateUser = async (data: Partial<User>) => {
    if (!user) return;
    
    try {
      const updatedUser = await api.updateProfile(user.id, data);
      setUser(updatedUser);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Profile update failed:', error);
      toast.error('Failed to update profile. Please try again.');
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 
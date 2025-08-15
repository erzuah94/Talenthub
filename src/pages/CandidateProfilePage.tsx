import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, MapPin, Mail, Phone, Globe, Download, Play, Eye, Star, Briefcase, GraduationCap, Award, User } from 'lucide-react';
import { api } from '@/lib/api';
import { Candidate } from '@/lib/api';
import { toast } from 'sonner';

const CandidateProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCandidate = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const candidates = await api.getCandidates();
        const foundCandidate = candidates.find(c => c.id === id);
        
        if (foundCandidate) {
          setCandidate(foundCandidate);
          // Track the profile view
          await api.trackProfileView(id);
        } else {
          setError('Candidate not found');
        }
      } catch (err) {
        setError('Failed to load candidate profile');
        console.error('Error fetching candidate:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidate();
  }, [id]);

  const handleDownloadResume = () => {
    if (candidate?.resume) {
      // Create a temporary link to download the resume
      const link = document.createElement('a');
      link.href = candidate.resume;
      link.download = `${candidate.name}-resume.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('Resume download started');
    } else {
      toast.error('Resume not available');
    }
  };

  const handlePlayVideo = () => {
    if (candidate?.videoUrl) {
      window.open(candidate.videoUrl, '_blank');
    } else {
      toast.error('Video not available');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading candidate profile...</p>
        </div>
      </div>
    );
  }

  if (error || !candidate) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Profile Not Found</h2>
          <p className="text-gray-600 mb-6">{error || 'The candidate profile you are looking for does not exist.'}</p>
          <Button onClick={() => navigate('/candidates')}>
            Back to Candidates
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/candidates')}
            className="mb-4"
          >
            ← Back to Candidates
          </Button>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Candidate Profile</h1>
            <div className="flex items-center space-x-2">
              <Eye className="h-5 w-5 text-gray-500" />
              <span className="text-sm text-gray-500">Profile viewed</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Card */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info Card */}
            <Card>
              <CardHeader>
                <div className="flex items-start space-x-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={candidate.avatar} alt={candidate.name} />
                    <AvatarFallback className="text-2xl">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">{candidate.name}</CardTitle>
                    <p className="text-xl text-gray-600 mb-3">{candidate.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills?.slice(0, 5).map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                      {candidate.skills && candidate.skills.length > 5 && (
                        <Badge variant="outline">
                          +{candidate.skills.length - 5} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-700">{candidate.location || 'Location not specified'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-700">{candidate.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-700">{candidate.phone || 'Phone not provided'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Globe className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-700">{candidate.website || 'Website not provided'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* About Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>About</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {candidate.bio || candidate.description || 'No bio available for this candidate.'}
                </p>
              </CardContent>
            </Card>

            {/* Experience Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Briefcase className="h-5 w-5" />
                  <span>Experience</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {candidate.workExperience ? (
                    candidate.workExperience.map((exp, index) => (
                      <div key={index} className="border-l-4 border-blue-500 pl-4">
                        <h4 className="font-semibold text-gray-900">{exp.title}</h4>
                        <p className="text-gray-600">{exp.company}</p>
                        <p className="text-sm text-gray-500">
                          {exp.startDate} - {exp.endDate || 'Present'}
                        </p>
                        <p className="text-gray-700 mt-2">{exp.description}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No experience information available.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Education Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <GraduationCap className="h-5 w-5" />
                  <span>Education</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {candidate.education ? (
                    candidate.education.map((edu, index) => (
                      <div key={index} className="border-l-4 border-green-500 pl-4">
                        <h4 className="font-semibold text-gray-900">{edu.degree}</h4>
                        <p className="text-gray-600">{edu.institution}</p>
                        <p className="text-sm text-gray-500">
                          {edu.startDate} - {edu.endDate || 'Present'}
                        </p>
                        {edu.gpa && (
                          <p className="text-sm text-gray-500">GPA: {edu.gpa}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No education information available.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Certifications Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5" />
                  <span>Certifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {candidate.certifications ? (
                    candidate.certifications.map((cert, index) => (
                      <div key={index} className="border-l-4 border-purple-500 pl-4">
                        <h4 className="font-semibold text-gray-900">{cert.name}</h4>
                        <p className="text-gray-600">{cert.issuer}</p>
                        <p className="text-sm text-gray-500">
                          Issued: {cert.issueDate}
                          {cert.expiryDate && ` • Expires: ${cert.expiryDate}`}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No certifications available.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact & Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Contact & Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" onClick={() => window.open(`mailto:${candidate.email}`)}>
                  <Mail className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
                
                {candidate.resume && (
                  <Button variant="outline" className="w-full" onClick={handleDownloadResume}>
                    <Download className="h-4 w-4 mr-2" />
                    Download Resume
                  </Button>
                )}
                
                {candidate.videoUrl && (
                  <Button variant="outline" className="w-full" onClick={handlePlayVideo}>
                    <Play className="h-4 w-4 mr-2" />
                    Watch Video
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {candidate.skills?.map((skill, index) => (
                    <Badge key={index} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Experience</span>
                    <span className="font-semibold">
                      {candidate.workExperience ? `${candidate.workExperience.length} positions` : 'Not specified'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Education</span>
                    <span className="font-semibold">
                      {candidate.education ? `${candidate.education.length} degrees` : 'Not specified'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Certifications</span>
                    <span className="font-semibold">
                      {candidate.certifications ? `${candidate.certifications.length} certs` : 'None'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Skills</span>
                    <span className="font-semibold">
                      {candidate.skills ? `${candidate.skills.length} skills` : 'Not specified'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card>
              <CardHeader>
                <CardTitle>Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${candidate.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <span className={candidate.available ? 'text-green-700' : 'text-red-700'}>
                    {candidate.available ? 'Available for work' : 'Not available'}
                  </span>
                </div>
                {candidate.available && candidate.preferredWorkType && (
                  <p className="text-sm text-gray-600 mt-2">
                    Preferred: {candidate.preferredWorkType}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateProfilePage;

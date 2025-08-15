import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Job } from '@/lib/api';
import { MapPin, DollarSign, Calendar, Users, FileText, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface JobApplicationModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (applicationData: {
    jobId: string;
    coverLetter: string;
    resume: string;
    agreedToTerms: boolean;
  }) => Promise<void>;
  isSubmitting: boolean;
}

const JobApplicationModal: React.FC<JobApplicationModalProps> = ({
  job,
  isOpen,
  onClose,
  onSubmit,
  isSubmitting
}) => {
  const [coverLetter, setCoverLetter] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToTerms || !agreedToPrivacy) {
      toast.error('Please agree to the terms and conditions and privacy policy');
      return;
    }

    if (!coverLetter.trim()) {
      toast.error('Please provide a cover letter');
      return;
    }

    if (!job) return;

    await onSubmit({
      jobId: job.id,
      coverLetter: coverLetter.trim(),
      resume: 'resume.pdf',
      agreedToTerms: agreedToTerms
    });

    setCoverLetter('');
    setAgreedToTerms(false);
    setAgreedToPrivacy(false);
  };

  if (!job) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Apply for {job.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Job Details */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white text-xl">
                {job.company?.logo || '🏢'}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                <p className="text-gray-600">{job.company?.name}</p>
              </div>
              <Badge variant="secondary" className="capitalize">
                {job.type.replace('-', ' ')}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span>{job.location}</span>
              </div>
              {job.salary && (
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <span className="text-green-600 font-medium">
                    {job.salary.currency} {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()} / year
                  </span>
                </div>
              )}
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-gray-500" />
                <span>{job.applications} applications</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span>Posted {new Date(job.postedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Job Description
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed">{job.description}</p>
          </div>

          {/* Application Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="coverLetter" className="text-sm font-medium">
                Cover Letter *
              </Label>
              <Textarea
                id="coverLetter"
                placeholder="Tell us why you're interested in this position and why you'd be a great fit..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                className="mt-1 min-h-[120px]"
                required
              />
            </div>

            {/* Terms and Conditions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Terms & Conditions
              </h4>
              
              <div className="space-y-3 text-sm text-blue-800">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                  />
                  <Label htmlFor="terms" className="text-sm leading-relaxed">
                    I agree to the Terms of Service and understand that my application will be reviewed by the hiring team.
                  </Label>
                </div>
                
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="privacy"
                    checked={agreedToPrivacy}
                    onCheckedChange={(checked) => setAgreedToPrivacy(checked as boolean)}
                  />
                  <Label htmlFor="privacy" className="text-sm leading-relaxed">
                    I agree to the Privacy Policy and consent to the processing of my personal data for recruitment purposes.
                  </Label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || !agreedToTerms || !agreedToPrivacy || !coverLetter.trim()}
                className="min-w-[120px]"
              >
                {isSubmitting ? 'Submitting...' : 'Send Application'}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JobApplicationModal;

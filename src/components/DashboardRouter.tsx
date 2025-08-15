import { useAuth } from "@/contexts/AuthContext";
import CompanyDashboard from "@/pages/CompanyDashboard";
import CandidateDashboard from "@/pages/CandidateDashboard";

const DashboardRouter = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return user.type === 'company' ? <CompanyDashboard /> : <CandidateDashboard />;
};

export default DashboardRouter; 
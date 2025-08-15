import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const SettingsPage = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="block mb-2">Logged in as</Label>
            <div className="text-sm text-muted-foreground">{user.email}</div>
          </div>
          <Button variant="destructive" onClick={() => logout()}>Logout</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;



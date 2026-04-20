import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Paramètres"
        description="Gérez les paramètres et les préférences de votre compte."
      />
      <Card>
        <CardHeader>
          <CardTitle>En Construction</CardTitle>
          <CardDescription>
            Cette page est actuellement en cours de développement. Veuillez revenir plus tard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Nous travaillons dur pour vous offrir une page de paramètres complète. Merci de votre patience !</p>
        </CardContent>
      </Card>
    </div>
  );
}

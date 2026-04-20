import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Users, MapPin, School, Building2, Landmark } from "lucide-react";
import { communities } from "@/lib/data";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const TypeIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'school': return <School className="w-4 h-4" />;
    case 'business': return <Building2 className="w-4 h-4" />;
    case 'association': return <Landmark className="w-4 h-4" />;
    default: return <Users className="w-4 h-4" />;
  }
};

const typeLabels = {
  school: 'École',
  business: 'Entreprise',
  association: 'Association'
};

export default function CommunitiesPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Communautés"
        description="Trouvez, rejoignez ou créez des groupes et des pages pour vos centres d'intérêt."
        actions={<Button><PlusCircle className="mr-2" />Créer une Communauté</Button>}
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {communities.map((community) => (
          <Card key={community.id} className="overflow-hidden flex flex-col">
            <div className="h-32 bg-primary/10 flex items-center justify-center relative">
               <TypeIcon type={community.type} />
               <Badge className="absolute top-2 right-2" variant="secondary">
                 {typeLabels[community.type]}
               </Badge>
            </div>
            <CardHeader>
              <CardTitle className="line-clamp-1">{community.name}</CardTitle>
              <CardDescription className="line-clamp-2 h-10">{community.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{community.members.toLocaleString()} membres</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{community.location}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={`/communities/${community.id}`}>Voir la page</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Card className="border-dashed">
        <CardHeader>
          <CardTitle>Bientôt Disponible : Gestion Avancée</CardTitle>
          <CardDescription>
            Nous construisons des outils spécifiques pour chaque type de communauté.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3 text-sm">
          <div className="p-4 border rounded-lg">
            <h4 className="font-bold flex items-center gap-2 mb-2"><School className="w-4 h-4 text-primary" /> Écoles</h4>
            <p className="text-muted-foreground">Paiement des frais, gestion des notes et communication parents-profs.</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-bold flex items-center gap-2 mb-2"><Building2 className="w-4 h-4 text-primary" /> Entreprises</h4>
            <p className="text-muted-foreground">Pages vitrines, offres d'emploi et networking professionnel.</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-bold flex items-center gap-2 mb-2"><Landmark className="w-4 h-4 text-primary" /> Associations</h4>
            <p className="text-muted-foreground">Gestion des adhésions, cagnottes et événements communautaires.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

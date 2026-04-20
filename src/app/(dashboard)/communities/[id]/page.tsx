 'use client';

import { useParams } from 'next/navigation';
import { communities } from '@/lib/data';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { School, Users, Calendar, Wallet, FileText, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function CommunityDetailPage() {
  const params = useParams();
  const community = communities.find(c => c.id === params.id);
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  if (!community) return <div>Communauté non trouvée</div>;

  const handlePayFees = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulation de paiement
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Paiement réussi !",
        description: "Les frais scolaires ont été réglés avec succès. Votre reçu est disponible dans votre profil.",
      });
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div className="h-48 w-full bg-primary/10 rounded-xl flex items-center justify-center">
           <School className="w-16 h-16 text-primary/40" />
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 -mt-12 px-6">
          <div className="flex items-end gap-4">
            <div className="w-24 h-24 rounded-2xl bg-background border-4 border-background shadow-xl flex items-center justify-center overflow-hidden">
               <Avatar className="w-full h-full rounded-none">
                  <AvatarFallback className="text-2xl font-bold">{community.name.charAt(0)}</AvatarFallback>
               </Avatar>
            </div>
            <div className="mb-2">
              <h1 className="text-3xl font-bold">{community.name}</h1>
              <p className="text-muted-foreground flex items-center gap-2">
                <Badge variant="outline">{community.location}</Badge>
                <span className="text-xs">• {community.members} membres</span>
              </p>
            </div>
          </div>
          <div className="flex gap-2 mb-2">
            <Button variant="outline">Partager</Button>
            <Button>Rejoindre</Button>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
          <TabsTrigger value="overview">Aperçu</TabsTrigger>
          <TabsTrigger value="members">Membres</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="posts">Fil</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>À propos</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{community.description}</p>
                <div className="mt-6 space-y-4">
                  <h4 className="font-semibold text-sm">Informations Clés</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" /> Fondée en 1995
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4" /> Communauté Vérifiée
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Événements à venir</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3 text-sm">
                  <div className="w-10 h-10 rounded bg-primary/10 flex flex-col items-center justify-center font-bold text-primary">
                    <span>25</span>
                    <span className="text-[8px] uppercase">Jan</span>
                  </div>
                  <div>
                    <p className="font-medium">Réunion Parents-Profs</p>
                    <p className="text-xs text-muted-foreground">15:00 • Salle de Conférence</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-6 mt-6">
          {community.type === 'school' && (
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-primary/20 shadow-md">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="flex items-center gap-2">
                    <Wallet className="text-primary w-5 h-5" /> Paiement des Frais Scolaires
                  </CardTitle>
                  <CardDescription>
                    Réglez la scolarité de vos enfants directement via votre portefeuille TOUTJAVA.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <form onSubmit={handlePayFees} className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="student">Nom de l'élève</Label>
                      <Input id="student" placeholder="Ex: Jean KPEDO" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="class">Classe</Label>
                        <Input id="class" placeholder="Ex: 2nde C" required />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="amount">Montant (USD)</Label>
                        <Input id="amount" type="number" placeholder="50.00" required />
                      </div>
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading ? 'Traitement en cours...' : 'Payer Maintenant'}
                    </Button>
                  </form>
                </CardContent>
                <CardFooter className="text-[10px] text-muted-foreground flex items-center gap-1 justify-center">
                  <CheckCircle2 className="w-3 h-3 text-green-500" /> Transaction sécurisée par TOUTJAVA Pay
                </CardFooter>
              </Card>

              <div className="grid gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Relevés de Notes</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs">Trimestre 1 - 2024</span>
                    </div>
                    <Button variant="ghost" size="sm">Télécharger</Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Restauration Scolaire</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Solde Cantine : $12.50</span>
                    <Button variant="outline" size="sm">Recharger</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
          {community.type !== 'school' && (
            <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                Aucun service spécifique activé pour ce type de communauté pour le moment.
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="members" className="mt-6">
           <Card>
              <CardHeader>
                <CardTitle>Membres de la communauté</CardTitle>
                <CardDescription>Vous voyez les membres publics de ce groupe.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 border rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={`https://picsum.photos/seed/${i + 10}/100/100`} />
                      <AvatarFallback>M</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">Utilisateur {i + 1}</p>
                      <p className="text-[10px] text-muted-foreground">Membre depuis 2 mois</p>
                    </div>
                  </div>
                ))}
              </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

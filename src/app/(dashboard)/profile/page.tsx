'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { users } from '@/lib/data';
import {
  User,
  Mail,
  Shield,
  CreditCard,
  Users as UsersIcon,
  BrainCircuit,
  Settings,
} from 'lucide-react';

export default function ProfilePage() {
  const currentUser = users[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <PageHeader
        title="Mon Profil"
        description="Gérez vos informations personnelles et visualisez votre statut sur TOUTJAVA."
      />

      <div className="grid gap-8 md:grid-cols-3">
        {/* Sidebar du profil */}
        <Card className="md:col-span-1 h-fit">
          <CardContent className="pt-6 flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4 border-4 border-primary/10">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback className="text-2xl">{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold">{currentUser.name}</h2>
            <p className="text-sm text-muted-foreground mb-4">Membre depuis Janvier 2024</p>
            <Badge variant="secondary" className="mb-6">
              <Shield className="w-3 h-3 mr-1" /> Utilisateur Premium
            </Badge>
            
            <div className="w-full grid grid-cols-2 gap-4 pt-6 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold">235</p>
                <p className="text-[10px] uppercase text-muted-foreground font-semibold">Connexions</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">12</p>
                <p className="text-[10px] uppercase text-muted-foreground font-semibold">Posts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Formulaire et Détails */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informations Personnelles</CardTitle>
              <CardDescription>
                Ces informations sont utilisées pour votre identité sur toutjava.bj
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Nom complet</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="name" defaultValue={currentUser.name} className="pl-10" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Adresse Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" defaultValue={`${currentUser.name.toLowerCase()}@toutjava.bj`} className="pl-10" disabled />
                </div>
                <p className="text-[10px] text-muted-foreground italic">
                  L'email est géré via votre domaine toutjava.bj (Google Workspace)
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Enregistrer les modifications</Button>
            </CardFooter>
          </Card>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-primary" /> Portefeuille
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$4,231.89</div>
                <p className="text-xs text-muted-foreground mt-1">Solde disponible</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-primary" /> Crédits IA
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,240</div>
                <p className="text-xs text-muted-foreground mt-1">Crédits restants</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Sécurité et Compte</CardTitle>
              <CardDescription>
                Gérez les paramètres avancés de votre compte lié au domaine .bj
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <Settings className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">Paramètres de confidentialité</p>
                      <p className="text-xs text-muted-foreground">Gérez qui peut voir vos publications</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Modifier</Button>
               </div>
               <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <UsersIcon className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">Gérer mes Communautés</p>
                      <p className="text-xs text-muted-foreground">Vous administrez 3 groupes d'école</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Voir</Button>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { AiCreditChart } from '@/components/ai-credit-chart';

const creditPacks = [
  { id: 1, name: 'Pack Découverte', credits: 100, price: 5 },
  { id: 2, name: 'Pack Créateur', credits: 550, price: 25 },
  { id: 3, name: 'Pack Pro', credits: 1200, price: 50 },
  { id: 4, name: 'Pack Studio', credits: 3000, price: 120 },
];

export default function AiCreditsPage() {
  return (
    <div className="grid gap-8">
      <PageHeader
        title="Crédits IA"
        description="Rechargez votre compte pour créer vidéos, images, bandes dessinées et plus avec nos outils IA."
      />

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Acheter des Crédits IA</CardTitle>
              <CardDescription>
                Choisissez un pack pour commencer à créer avec l'intelligence
                artificielle de Google.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pack</TableHead>
                    <TableHead className="text-center">Crédits</TableHead>
                    <TableHead className="text-right">Prix</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {creditPacks.map(pack => (
                    <TableRow key={pack.id}>
                      <TableCell className="font-semibold">{pack.name}</TableCell>
                      <TableCell className="text-center">
                        {pack.credits.toLocaleString('fr-FR')}
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        ${pack.price.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button>Acheter</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
           <AiCreditChart />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Que puis-je faire avec les crédits ?</CardTitle>
            <CardDescription>
              Vos crédits débloquent la puissance de l'IA pour de multiples
              fonctionnalités.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 text-sm text-muted-foreground">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>
                Génération de <strong>vidéos et d'images</strong> à partir de
                texte.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>
                Création de <strong>bandes dessinées</strong> et d'illustrations
                uniques.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>
                <strong>Assistants d'apprentissage</strong> pour vous aider à
                maîtriser de nouveaux sujets.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>
                Création de <strong>modèles IA personnalisés</strong>.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>
                <strong>Surveillance et analyse</strong> avancées de données.
              </span>
            </div>
             <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Toute fonction nécessitant la puissance avancée de l'IA.</span>
            </div>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">Nous achetons des services IA en gros auprès de Google et vous les revendons sous forme de crédits simples à utiliser.</p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

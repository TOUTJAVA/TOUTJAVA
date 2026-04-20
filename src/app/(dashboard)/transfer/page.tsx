import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/page-header";
import { transactions } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowUp, DollarSign } from "lucide-react";

export default function TransferPage() {
  const userBalance = 4231.89;

  return (
    <div className="grid gap-8">
      <PageHeader
        title="Transfert d'Argent"
        description="Envoyez et recevez de l'argent en toute sécurité et instantanément."
      />
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 grid gap-8 auto-rows-min">
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Solde de votre portefeuille</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${userBalance.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Disponible pour les transferts et les achats</p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button size="sm" className="w-full"><ArrowUp className="mr-2" /> Ajouter des fonds</Button>
              <Button size="sm" variant="outline" className="w-full"><ArrowDown className="mr-2" /> Retirer</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Envoyer de l'Argent</CardTitle>
              <CardDescription>Saisissez les détails du destinataire et le montant à transférer.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="recipient">Destinataire</Label>
                <Input id="recipient" placeholder="Nom d'utilisateur ou email" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="amount">Montant (USD)</Label>
                <Input id="amount" type="number" placeholder="0.00" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="note">Note (Optionnel)</Label>
                <Input id="note" placeholder="Ex: Pour le dîner d'hier soir" />
              </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full">Envoyer de l'Argent</Button>
            </CardFooter>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Historique des Transactions</CardTitle>
              <CardDescription>Un enregistrement de vos transactions récentes.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Destinataire/Expéditeur</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Montant</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="font-medium">{tx.counterparty}</TableCell>
                      <TableCell>{tx.date}</TableCell>
                      <TableCell>
                        <Badge variant={tx.status === 'Completed' ? 'default' : tx.status === 'Pending' ? 'secondary' : 'destructive'}>{tx.status === 'Completed' ? 'Terminé' : tx.status === 'Pending' ? 'En attente' : 'Échoué'}</Badge>
                      </TableCell>
                      <TableCell className={cn(
                        "text-right font-semibold",
                        tx.type === 'sent' ? 'text-destructive' : 'text-green-600'
                      )}>
                        {tx.type === 'sent' ? '-' : '+'} ${tx.amount.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

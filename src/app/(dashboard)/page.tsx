import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CreditCard,
  DollarSign,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { products, users, socialPosts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { RecommendationForm } from "@/components/recommendation-form";
import { SocialPost } from "@/components/social-post";

export default function DashboardPage() {
  const latestPost = socialPosts[0];
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`Bon retour, ${users[0].name}!`}
        description="Voici un aperçu de votre activité sur TOUTJAVA."
      />
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solde Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$4,231.89</div>
            <p className="text-xs text-muted-foreground">
              +20.1% depuis le mois dernier
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connexions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+235</div>
            <p className="text-xs text-muted-foreground">
              +180.1% depuis le mois dernier
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventes sur la Place de Marché</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,234</div>
            <p className="text-xs text-muted-foreground">
              +19% depuis le mois dernier
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Crédits IA Vendus</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">
              +201 depuis la dernière heure
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2 grid gap-8 auto-rows-min">
          <RecommendationForm />
          {latestPost && (
             <Card>
                <CardHeader>
                    <CardTitle>Dernière Activité Sociale</CardTitle>
                </CardHeader>
                <CardContent>
                    <SocialPost post={latestPost} />
                </CardContent>
                <CardFooter>
                    <Button asChild variant="outline" className="w-full">
                        <Link href="/social">Voir le fil d'actualité</Link>
                    </Button>
                </CardFooter>
            </Card>
          )}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Nouveau sur la Place de Marché</CardTitle>
            <CardDescription>
              Découvrez les derniers articles de la communauté.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="flex items-center gap-4">
                <div className="relative h-16 w-16 rounded-lg overflow-hidden">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        data-ai-hint="product image"
                    />
                </div>
                <div className="grid gap-1 flex-1">
                  <p className="text-sm font-medium leading-none">
                    {product.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    par {product.seller.name}
                  </p>
                </div>
                <div className="text-lg font-semibold">${product.price}</div>
              </div>
            ))}
          </CardContent>
           <CardContent>
                <Button asChild size="sm" className="w-full">
                    <Link href="/marketplace">Voir Tout</Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

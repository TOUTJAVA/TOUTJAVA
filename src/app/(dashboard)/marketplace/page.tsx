'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { PlusCircle, Package, DollarSign, AlignLeft, Camera } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function MarketplacePage() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleSellProduct = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation de l'ajout
    setOpen(false);
    toast({
      title: "Produit mis en vente !",
      description: "Votre article sera visible par la communauté après validation.",
    });
  };

  return (
    <div>
      <PageHeader 
        title="Place de Marché" 
        description="Achetez et vendez des biens avec d'autres utilisateurs de la communauté."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><PlusCircle className="mr-2" />Vendre un produit</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Vendre un nouvel article</DialogTitle>
                <DialogDescription>
                  Remplissez les détails de votre produit ci-dessous. Cliquez sur enregistrer pour publier.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSellProduct} className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nom du produit</Label>
                  <div className="relative">
                    <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="name" placeholder="Ex: iPhone 15 Pro" className="pl-10" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="price">Prix (USD)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="price" type="number" placeholder="0.00" className="pl-10" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <div className="relative">
                    <AlignLeft className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Textarea id="description" placeholder="Décrivez votre article..." className="pl-10 pt-2" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Image du produit</Label>
                  <div className="border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors">
                    <Camera className="h-8 w-8 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Cliquez pour télécharger une photo</span>
                  </div>
                </div>
                <DialogFooter className="mt-4">
                  <Button type="submit" className="w-full">Publier l'annonce</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

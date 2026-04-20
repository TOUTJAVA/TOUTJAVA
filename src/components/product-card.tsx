import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Product } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative aspect-square w-full">
          <Image src={product.image} alt={product.name} fill className="object-cover" data-ai-hint="product image"/>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-lg mb-1">{product.name}</CardTitle>
        <CardDescription className="line-clamp-2 h-[40px]">{product.description}</CardDescription>
        <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
            <Avatar className="h-6 w-6">
                <AvatarImage src={product.seller.avatar} alt={product.seller.name} />
                <AvatarFallback>{product.seller.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{product.seller.name}</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-4 pt-0">
        <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
        <Button>Acheter</Button>
      </CardFooter>
    </Card>
  );
}

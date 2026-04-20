import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { VpnService } from "@/lib/types";
import { Globe, ShieldCheck, Star, Zap } from "lucide-react";
import { Badge } from "./ui/badge";

interface VpnProviderCardProps {
    service: VpnService
}

export function VpnProviderCard({ service }: VpnProviderCardProps) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-xl">
                        <ShieldCheck className="text-primary" /> {service.provider}
                    </CardTitle>
                    <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        <span className="font-bold">{service.rating}</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="grid gap-4">
                <div className="flex items-center justify-between text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        <span>{service.speed}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        <span>{service.locations} localisations</span>
                    </div>
                </div>
                {service.provider === "SecureNet" && <Badge variant="secondary">Recommandé</Badge>}
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                <div>
                    <span className="text-2xl font-bold">${service.price}</span>
                    <span className="text-muted-foreground">/mois</span>
                </div>
                <Button>Obtenir la connexion</Button>
            </CardFooter>
        </Card>
    )
}

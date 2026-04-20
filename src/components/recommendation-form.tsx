"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { generateRecommendationsAction } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, Loader2, List } from "lucide-react";

const initialState = {
  message: "",
  errors: null,
  recommendations: [],
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Obtenir des recommandations
    </Button>
  );
}

export function RecommendationForm() {
  const [state, formAction] = useActionState(generateRecommendationsAction, initialState);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommandations Personnalisées</CardTitle>
        <CardDescription>
          Laissez notre IA vous suggérer des produits, services ou VPN. Décrivez vos activités récentes, vos centres d'intérêt ou ce que vous recherchez.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent>
          <Textarea
            name="userActivity"
            placeholder="Ex: 'Je voyage beaucoup pour le travail et j'ai besoin d'un VPN fiable. Je cherche aussi un nouveau casque à réduction de bruit pour mes vols.'"
            rows={4}
            required
          />
          {state.errors?.userActivity && (
            <p className="text-sm font-medium text-destructive mt-2">{state.errors.userActivity[0]}</p>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <p className="text-sm text-muted-foreground">Propulsé par l'IA Générative</p>
          <SubmitButton />
        </CardFooter>
      </form>
      {state.message === "Success" && state.recommendations.length > 0 && (
        <CardContent>
            <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>Voici vos recommandations !</AlertTitle>
                <AlertDescription>
                    <ul className="mt-2 list-disc list-inside space-y-1">
                        {state.recommendations.map((rec, index) => (
                            <li key={index}>{rec}</li>
                        ))}
                    </ul>
                </AlertDescription>
            </Alert>
        </CardContent>
      )}
      {state.message && state.message !== "Success" && (
        <CardContent>
            <Alert variant="destructive">
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
        </CardContent>
      )}
    </Card>
  );
}

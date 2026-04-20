"use server";

import { getPersonalizedRecommendations } from "@/ai/flows/personalized-recommendations";
import { z } from "zod";

const inputSchema = z.object({
  userActivity: z.string().min(10, "Veuillez décrire votre activité plus en détail."),
});

export async function generateRecommendationsAction(prevState: any, formData: FormData) {
  const validatedFields = inputSchema.safeParse({
    userActivity: formData.get('userActivity'),
  });
  
  if (!validatedFields.success) {
    return {
      message: "La validation a échoué",
      errors: validatedFields.error.flatten().fieldErrors,
      recommendations: [],
    };
  }

  try {
    const result = await getPersonalizedRecommendations({ userActivity: validatedFields.data.userActivity });
    return {
      message: "Success",
      errors: null,
      recommendations: result.recommendations,
    };
  } catch (error) {
    return {
      message: "Une erreur est survenue lors de la génération des recommandations.",
      errors: null,
      recommendations: [],
    };
  }
}

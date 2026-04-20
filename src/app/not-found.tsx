
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-center p-4">
      <FileQuestion className="w-24 h-24 text-primary mb-4" />
      <h1 className="text-4xl font-bold tracking-tight mb-2">Erreur 404 - Page non trouvée</h1>
      <p className="text-lg text-muted-foreground mb-6">
        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Button asChild>
        <Link href="/">Retourner à la page d'accueil</Link>
      </Button>
    </div>
  );
}

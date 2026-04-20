import { redirect } from 'next/navigation';
import { conversations } from '@/lib/data';

export default function MessagesPage() {
  // Par défaut, redirige vers la première conversation de la liste.
  // Dans une vraie application, ce serait la plus récente.
  if (conversations.length > 0) {
    redirect(`/messages/${conversations[0].id}`);
  }

  // S'il n'y a aucune conversation, affichez une page vide ou un message.
  // Pour ce projet, nous allons simplement créer une page vide qui mène à la disposition.
  return null;
}

'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

import { conversations, users } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function MessagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const currentUserId = users[0].id;

  return (
    <div className="flex h-[calc(100vh_-_theme(spacing.16)_-_2*theme(spacing.8))]">
        <div className="w-1/3 max-w-sm border-r flex flex-col">
            <div className="p-4 border-b flex justify-between items-center">
                <h2 className="text-xl font-bold">Messages</h2>
                <Button variant="ghost" size="icon">
                    <PlusCircle />
                    <span className="sr-only">Nouveau Message</span>
                </Button>
            </div>
            <ScrollArea>
                <nav className="flex flex-col p-2">
                {conversations.map((convo) => {
                    const otherParticipant = convo.participants.find(
                    (p) => p.id !== currentUserId
                    );
                    if (!otherParticipant) return null;

                    const lastMessage = convo.messages[convo.messages.length - 1];

                    return (
                    <Link
                        key={convo.id}
                        href={`/messages/${convo.id}`}
                        className={cn(
                        'flex items-center gap-3 rounded-md p-3 text-sm transition-colors hover:bg-muted',
                        params.id === convo.id && 'bg-muted'
                        )}
                    >
                        <Avatar className="h-10 w-10">
                        <AvatarImage src={otherParticipant.avatar} alt={otherParticipant.name} />
                        <AvatarFallback>{otherParticipant.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 truncate">
                        <p className="font-semibold">{otherParticipant.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                            {lastMessage.senderId === currentUserId && 'You: '}
                            {lastMessage.text}
                        </p>
                        </div>
                        <time className="text-xs text-muted-foreground self-start">
                        {lastMessage.timestamp}
                        </time>
                    </Link>
                    );
                })}
                </nav>
            </ScrollArea>
        </div>
        <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}

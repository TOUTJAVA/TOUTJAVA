'use client';

import Image from 'next/image';
import { Heart, MessageCircle, MoreHorizontal, Share2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import type { SocialPost as SocialPostType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface SocialPostProps {
  post: SocialPostType;
}

export function SocialPost({ post }: SocialPostProps) {
  const { toast } = useToast();

  const handleShare = async () => {
    const postUrl = `${window.location.origin}/social/post/${post.id}`; // Placeholder URL

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Post by ${post.author.name}`,
          text: post.content,
          url: postUrl,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support the Web Share API
      try {
        await navigator.clipboard.writeText(postUrl);
        toast({
          title: 'Lien copié !',
          description: 'Le lien vers la publication a été copié dans votre presse-papiers.',
        });
      } catch (error) {
        console.error('Failed to copy:', error);
        toast({
            variant: 'destructive',
            title: 'Erreur',
            description: 'Impossible de copier le lien.',
        });
      }
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar>
          <AvatarImage src={post.author.avatar} alt={post.author.name} />
          <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{post.author.name}</p>
          <p className="text-xs text-muted-foreground">{post.timestamp}</p>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <p className="mb-4">{post.content}</p>
        {post.image && (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={post.image}
              alt="Post image"
              fill
              className="object-cover"
              data-ai-hint="social post"
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex gap-4">
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-primary" />
            <span>Soutenir ({post.likes})</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            <span>{post.comments}</span>
          </Button>
        </div>
        <Button variant="ghost" size="sm" className="flex items-center gap-2" onClick={handleShare}>
          <Share2 className="h-4 w-4" />
          <span>Partager</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
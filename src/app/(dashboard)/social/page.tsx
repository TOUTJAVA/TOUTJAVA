'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { socialPosts, users } from '@/lib/data';
import { PageHeader } from '@/components/page-header';
import { SocialPost } from '@/components/social-post';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Video, Music, Image as ImageIcon, X, PlusCircle } from 'lucide-react';

const StatusReel = () => {
    const currentUser = users[0];
    const otherUsers = users.slice(1, 5);

    return (
        <Card className="mb-6 overflow-hidden border-none shadow-sm bg-gradient-to-r from-primary/5 to-transparent">
            <CardContent className="p-4">
                <div className="flex items-center space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                    {/* Add Status Button */}
                    <div className="flex flex-col items-center space-y-1 flex-shrink-0">
                        <button className="relative flex items-center justify-center w-16 h-16 rounded-full bg-muted overflow-hidden border-2 border-dashed border-primary/30 p-1 hover:border-primary transition-colors">
                             <Avatar className="w-full h-full">
                                <AvatarImage src={currentUser.avatar} alt="Votre statut" />
                                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-0.5 border-2 border-background">
                                <PlusCircle className="w-3 h-3" />
                            </div>
                        </button>
                        <span className="text-[10px] font-medium">Mon statut</span>
                    </div>

                    {/* Other users' statuses */}
                    {otherUsers.map(user => (
                        <div key={user.id} className="flex flex-col items-center space-y-1 flex-shrink-0">
                            <button className="w-16 h-16 rounded-full p-1 ring-2 ring-primary ring-offset-2 ring-offset-background hover:scale-105 transition-transform">
                                <Avatar className="w-full h-full">
                                    <AvatarImage src={user.avatar} alt={user.name} />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </button>
                            <span className="text-[10px] text-muted-foreground">{user.name}</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};


export default function SocialPage() {
  const currentUser = users[0];
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | 'audio' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        setMediaPreview(e.target?.result as string);
        if (file.type.startsWith('image/')) {
          setMediaType('image');
        } else if (file.type.startsWith('video/')) {
          setMediaType('video');
        } else if (file.type.startsWith('audio/')) {
          setMediaType('audio');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIconClick = (type: 'image' | 'video' | 'audio') => {
    if (fileInputRef.current) {
        let accept = '';
        if (type === 'image') accept = 'image/*';
        if (type === 'video') accept = 'video/*';
        if (type === 'audio') accept = 'audio/*';
        fileInputRef.current.accept = accept;
        fileInputRef.current.click();
    }
  };

  const removeMedia = () => {
    setMediaPreview(null);
    setMediaType(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Fil d'Actualité" description="Partagez vos moments avec la communauté TOUTJAVA." />
      <div className="space-y-6">
        
        <StatusReel />
        
        <Card className="border-primary/10 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <Avatar className="h-10 w-10 border-2 border-primary/10">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <Textarea 
                  placeholder="Quoi de neuf aujourd'hui ?" 
                  className="min-h-[100px] border-none focus-visible:ring-0 text-lg resize-none p-0 bg-transparent"
                />

                {mediaPreview && (
                  <div className="relative mt-2 rounded-xl overflow-hidden border border-primary/10 bg-muted/30">
                    {mediaType === 'image' && (
                      <div className="relative aspect-video w-full">
                        <Image src={mediaPreview} alt="Aperçu" fill className="object-cover" />
                      </div>
                    )}
                    {mediaType === 'video' && (
                      <video src={mediaPreview} controls className="w-full aspect-video" />
                    )}
                    {mediaType === 'audio' && (
                      <div className="p-4">
                        <audio src={mediaPreview} controls className="w-full" />
                      </div>
                    )}
                    <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-8 w-8 rounded-full shadow-lg" onClick={removeMedia}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                <div className="flex justify-between items-center pt-2 border-t border-primary/5">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="text-primary hover:text-primary hover:bg-primary/10" onClick={() => handleIconClick('image')}>
                      <ImageIcon className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-blue-500 hover:text-blue-600 hover:bg-blue-50" onClick={() => handleIconClick('video')}>
                      <Video className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-orange-500 hover:text-orange-600 hover:bg-orange-50" onClick={() => handleIconClick('audio')}>
                      <Music className="h-5 w-5" />
                    </Button>
                  </div>
                  <Button className="rounded-full px-6 shadow-md hover:shadow-lg transition-shadow">Publier</Button>
                </div>
                <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
            {socialPosts.map((post) => (
            <SocialPost key={post.id} post={post} />
            ))}
        </div>
      </div>
    </div>
  );
}

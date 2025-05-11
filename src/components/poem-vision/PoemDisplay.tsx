// src/components/poem-vision/PoemDisplay.tsx
'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import {cn} from "@/lib/utils";
import { useEffect, useState } from 'react';
import { ImageOff, FileText } from 'lucide-react';


interface PoemDisplayProps {
  imageUrl: string | null;
  poem: string | null;
  isLoading: boolean;
  error: string | null;
  imageAltText?: string;
}

export function PoemDisplay({ imageUrl, poem, isLoading, error, imageAltText = "Uploaded inspiration" }: PoemDisplayProps) {
  const [poemVisible, setPoemVisible] = useState(false);

  useEffect(() => {
    if (poem && !isLoading) {
      // Timeout to allow the content to be set before triggering transition
      const timer = setTimeout(() => setPoemVisible(true), 100);
      return () => clearTimeout(timer);
    } else {
      setPoemVisible(false);
    }
  }, [poem, isLoading]);

  return (
    <Card className="shadow-lg h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">Your Poetic Vision</CardTitle>
        <CardDescription>The image and its AI-generated verse.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="w-full aspect-square relative rounded-lg overflow-hidden border border-muted shadow-sm">
          {imageUrl ? (
            <Image src={imageUrl} alt={imageAltText} layout="fill" objectFit="cover" data-ai-hint="abstract painting" />
          ) : (
            <div className="w-full h-full bg-muted flex flex-col items-center justify-center text-muted-foreground">
              <ImageOff size={48} className="mb-2"/>
              <p>Your image will appear here</p>
            </div>
          )}
        </div>
        
        <ScrollArea className="h-[300px] md:h-full pr-3">
          <div className="space-y-4">
            {isLoading && (
              <>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </>
            )}
            {error && !isLoading && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {!isLoading && !error && !poem && (
              <div className="text-center text-muted-foreground py-10">
                <FileText size={48} className="mx-auto mb-2"/>
                <p>Your generated poem will appear here.</p>
              </div>
            )}
            {poem && !isLoading && !error && (
              <div
                className={cn(
                  "whitespace-pre-wrap text-foreground font-serif text-lg leading-relaxed transition-opacity duration-1000 ease-in-out",
                  poemVisible ? "opacity-100" : "opacity-0"
                )}
                aria-live="polite"
              >
                {poem}
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}


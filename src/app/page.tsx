// src/app/page.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import { PhotoUploader } from '@/components/poem-vision/PhotoUploader';
import { PoemDisplay } from '@/components/poem-vision/PoemDisplay';
import { DownloadCard } from '@/components/poem-vision/DownloadCard';
import { generatePoemFromPhoto } from '@/ai/flows/generate-poem-from-photo';
import type { GeneratePoemFromPhotoOutput } from '@/ai/flows/generate-poem-from-photo';
import { useToast } from "@/hooks/use-toast";
import { Separator } from '@/components/ui/separator';
import {Github, Sparkles} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PoemVisionPage() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null); // For display
  const [poem, setPoem] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleImageSelect = useCallback(async (file: File) => {
    setImageFile(file);
    
    // Revoke previous object URL if exists
    if (imageUrl && imageUrl.startsWith('blob:')) {
      URL.revokeObjectURL(imageUrl);
    }
    const newImageUrl = URL.createObjectURL(file);
    setImageUrl(newImageUrl);

    setPoem(null);
    setError(null);
    setIsLoading(true);
    toast({ title: "Generating Poem...", description: "The AI is crafting a verse for your image." });

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const photoDataUri = reader.result as string;
        try {
          const result: GeneratePoemFromPhotoOutput = await generatePoemFromPhoto({ photoDataUri });
          setPoem(result.poem);
          toast({ title: "Poem Generated!", description: "Your unique poem is ready." });
        } catch (e: any) {
          console.error("AI generation error:", e);
          setError(`Failed to generate poem: ${e.message || "Unknown error"}`);
          toast({ variant: "destructive", title: "Poem Generation Failed", description: e.message || "Please try a different image or try again later." });
        } finally {
          setIsLoading(false);
        }
      };
      reader.onerror = (err) => {
        console.error("File reading error:", err);
        setError("Failed to read image file. Please ensure it's a valid image.");
        toast({ variant: "destructive", title: "File Error", description: "Could not read the selected image file." });
        setIsLoading(false);
      };
    } catch (e: any) {
      console.error("Unexpected error in handleImageSelect:", e);
      setError(`An unexpected error occurred: ${e.message || "Unknown error"}`);
      toast({ variant: "destructive", title: "Unexpected Error", description: "An unexpected error occurred. Please refresh and try again." });
      setIsLoading(false);
    }
  }, [imageUrl, toast]); // Add imageUrl to dependencies for cleanup

  // Cleanup for object URL on component unmount or when imageUrl changes
  useEffect(() => {
    return () => {
      if (imageUrl && imageUrl.startsWith('blob:')) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 bg-background text-foreground">
      <header className="w-full max-w-5xl mb-8 text-center">
        <div className="flex items-center justify-center space-x-2">
          <Sparkles className="h-10 w-10 text-primary" />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Poem<span className="text-primary">Vision</span>
          </h1>
        </div>
        <p className="mt-2 text-lg text-muted-foreground">
          Transform your photos into lyrical poetry with the magic of AI.
        </p>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <PhotoUploader 
            onImageSelect={handleImageSelect} 
            isLoading={isLoading} 
            currentImageName={imageFile?.name}
          />
          <DownloadCard
            imageUrl={imageUrl}
            poem={poem}
            imageFileName={imageFile?.name || null}
          />
        </div>

        <div className="lg:col-span-2">
          <PoemDisplay
            imageUrl={imageUrl}
            poem={poem}
            isLoading={isLoading}
            error={error}
            imageAltText={imageFile?.name || "Uploaded image for poem generation"}
          />
        </div>
      </main>
      
      <footer className="w-full max-w-5xl mt-12 py-6 border-t border-border text-center text-muted-foreground">
        <p className="text-sm">
          PoemVision &copy; {new Date().getFullYear()}. Crafted with AI.
        </p>
         <Button variant="link" asChild className="mt-2 text-muted-foreground hover:text-primary">
            <Link href="https://github.com/firebase/genkit/tree/main/samples/nextjs-shadcn" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              View on GitHub
            </Link>
          </Button>
      </footer>
    </div>
  );
}

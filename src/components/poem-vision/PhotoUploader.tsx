// src/components/poem-vision/PhotoUploader.tsx
'use client';

import type React from 'react';
import { UploadCloud } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface PhotoUploaderProps {
  onImageSelect: (file: File) => void;
  isLoading: boolean;
  currentImageName?: string | null;
}

export function PhotoUploader({ onImageSelect, isLoading, currentImageName }: PhotoUploaderProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">Upload Your Photo</CardTitle>
        <CardDescription>Select an image from your device to inspire a poem.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-4">
          <Input
            id="photo-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            disabled={isLoading}
          />
          <Label
            htmlFor="photo-upload"
            className={cn(
              'flex items-center justify-center px-6 py-3 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors duration-200 ease-in-out w-full',
              isLoading ? 'bg-muted opacity-50 cursor-not-allowed' : 'bg-card hover:bg-accent/10',
              !currentImageName && 'h-32' 
            )}
          >
            {currentImageName ? (
              <div className="text-center">
                <UploadCloud className="mx-auto h-8 w-8 text-primary mb-2" />
                <p className="font-medium text-foreground">Change Photo</p>
                <p className="text-xs text-muted-foreground truncate max-w-xs">{currentImageName}</p>
              </div>
            ) : (
              <div className="text-center">
                <UploadCloud className="mx-auto h-10 w-10 text-primary mb-2" />
                <p className="font-medium text-foreground">Click to Upload or Drag and Drop</p>
                <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
              </div>
            )}
          </Label>
           {isLoading && (
             <Button disabled variant="ghost" className="w-full mt-2">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
            </Button>
           )}
        </div>
      </CardContent>
    </Card>
  );
}

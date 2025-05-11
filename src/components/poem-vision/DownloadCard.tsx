// src/components/poem-vision/DownloadCard.tsx
'use client';

import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface DownloadCardProps {
  imageUrl: string | null;
  poem: string | null;
  imageFileName: string | null;
}

export function DownloadCard({ imageUrl, poem, imageFileName }: DownloadCardProps) {
  const { toast } = useToast();

  const handleDownloadImage = () => {
    if (!imageUrl) return;
    try {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = imageFileName || 'poem-vision-image.png'; // Fallback filename
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast({ title: "Image Downloaded", description: "The image has been saved to your device." });
    } catch (error) {
      console.error("Failed to download image:", error);
      toast({ variant: "destructive", title: "Download Failed", description: "Could not download the image." });
    }
  };

  const handleDownloadPoem = () => {
    if (!poem) return;
    try {
      const blob = new Blob([poem], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'poem-vision-poem.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast({ title: "Poem Downloaded", description: "The poem has been saved as a .txt file." });
    } catch (error) {
      console.error("Failed to download poem:", error);
      toast({ variant: "destructive", title: "Download Failed", description: "Could not download the poem." });
    }
  };

  const canDownloadImage = !!imageUrl;
  const canDownloadPoem = !!poem;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">Save Your Creation</CardTitle>
        <CardDescription>Download the image and poem for posterity.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={handleDownloadImage}
          disabled={!canDownloadImage}
          className="w-full"
          variant="outline"
        >
          <Download className="mr-2 h-4 w-4" />
          Download Image
        </Button>
        <Button
          onClick={handleDownloadPoem}
          disabled={!canDownloadPoem}
          className="w-full"
          variant="outline"
        >
          <Download className="mr-2 h-4 w-4" />
          Download Poem (.txt)
        </Button>
      </CardContent>
    </Card>
  );
}

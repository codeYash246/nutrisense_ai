'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { scanFoodImageAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Loader2, AlertCircle, Upload } from 'lucide-react';
import type { ScanFoodImageForIngredientsOutput } from '@/ai/flows/scan-food-image-for-ingredients';

export function FoodScanner() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<ScanFoodImageForIngredientsOutput | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setResult(null);
    setError(null);
    setPreviewUrl(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const dataUri = reader.result as string;
      setPreviewUrl(dataUri);
      const response = await scanFoodImageAction({ foodPhotoDataUri: dataUri });
      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.error);
      }
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Scan Food Image</CardTitle>
        <CardDescription>
          Upload a photo of your meal for an instant AI analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
        <Button
          onClick={handleButtonClick}
          disabled={loading}
          className="w-full"
        >
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Upload className="mr-2 h-4 w-4" />
          )}
          {loading ? 'Analyzing...' : 'Upload Image'}
        </Button>

        {error && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {(loading || previewUrl) && (
          <div className="mt-6 animate-fade-in space-y-4">
            {previewUrl && (
              <div className="overflow-hidden rounded-lg border">
                <Image
                  src={previewUrl}
                  alt="Food preview"
                  width={500}
                  height={300}
                  className="w-full object-cover"
                />
              </div>
            )}
            {loading && (
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="text-muted-foreground">AI is analyzing your food...</p>
              </div>
            )}
            {result && (
              <Tabs defaultValue="summary" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="summary">Summary</TabsTrigger>
                  <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
                  <TabsTrigger value="warnings">Warnings</TabsTrigger>
                </TabsList>
                <TabsContent value="summary">
                  <Card>
                    <CardHeader>
                      <CardTitle>Nutrition Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        {result.nutritionSummary}
                      </p>
                      <div>
                        <p className="mb-1 font-medium">Health Risk Score</p>
                        <Progress value={result.healthRiskScore} className="h-3" />
                        <p className="mt-1 text-right text-xs text-muted-foreground">
                          {result.healthRiskScore} / 100
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="ingredients">
                  <Card>
                    <CardHeader>
                      <CardTitle>Estimated Ingredients</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {result.estimatedIngredients}
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="warnings">
                  <Card>
                    <CardHeader>
                      <CardTitle>Warnings & Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {result.warnings}
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

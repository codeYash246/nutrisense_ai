'use client';

import { useState } from 'react';
import {
  analyzeIngredientsAction,
  explainAIOutputAction,
} from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Loader2, AlertCircle, BrainCircuit } from 'lucide-react';
import type { AnalyzeFoodIngredientsOutput } from '@/ai/flows/analyze-food-ingredients';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export function IngredientAnalyzer() {
  const [ingredients, setIngredients] = useState('');
  const [result, setResult] = useState<AnalyzeFoodIngredientsOutput | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explainerLoading, setExplainerLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) {
      setError('Please enter some ingredients.');
      return;
    }
    setLoading(true);
    setResult(null);
    setError(null);
    setExplanation(null);
    const response = await analyzeIngredientsAction({ ingredients });
    if (response.success) {
      setResult(response.data);
    } else {
      setError(response.error);
    }
    setLoading(false);
  };

  const handleExplain = async () => {
    if (!result) return;
    setExplainerLoading(true);
    setExplanation(null);
    const response = await explainAIOutputAction({
      outputType: 'Food Ingredient Risk Score',
      outputValue: `Score: ${result.riskScore}, Level: ${result.riskLevel}`,
      context: `The user provided the following ingredients: ${ingredients}. The AI explained: ${result.explanation}`,
    });
    if (response.success) {
      setExplanation(response.data.explanation);
    } else {
      setExplanation('Could not load explanation.');
    }
    setExplainerLoading(false);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Analyze Ingredients</CardTitle>
        <CardDescription>
          Paste ingredients below to get an AI-powered health analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="grid w-full gap-2">
            <Textarea
              placeholder="e.g., Enriched flour, palm oil, salt, sugar..."
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              rows={6}
            />
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Analyze
            </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col items-start">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {result && (
          <Card className="mt-4 w-full animate-fade-in">
            <CardHeader>
              <CardTitle>Analysis Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">Health Risk</span>
                <Badge
                  variant={
                    result.riskLevel === 'high'
                      ? 'destructive'
                      : result.riskLevel === 'medium'
                      ? 'secondary'
                      : 'default'
                  }
                  className={
                    result.riskLevel === 'low'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                      : result.riskLevel === 'medium'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'
                      : ''
                  }
                >
                  {result.riskLevel}
                </Badge>
              </div>
              <div>
                <Progress value={result.riskScore} className="h-4" />
                <p className="mt-1 text-right text-sm text-muted-foreground">
                  Score: {result.riskScore} / 100
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Explanation</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  {result.explanation}
                </p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExplain}
                  >
                    <BrainCircuit className="mr-2 h-4 w-4" />
                    Explain this Differently
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>AI Explanation</DialogTitle>
                  </DialogHeader>
                  {explainerLoading && (
                    <div className="flex items-center justify-center p-8">
                      <Loader2 className="h-8 w-8 animate-spin" />
                    </div>
                  )}
                  {explanation && (
                    <p className="text-sm text-muted-foreground">
                      {explanation}
                    </p>
                  )}
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        )}
      </CardFooter>
    </Card>
  );
}

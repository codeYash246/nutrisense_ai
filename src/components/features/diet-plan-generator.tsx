'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateDietPlanAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import type { DietPlanOutput } from '@/ai/flows/generate-personalized-diet-plan';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const formSchema = z.object({
  height: z.coerce.number().positive('Height must be positive'),
  weight: z.coerce.number().positive('Weight must be positive'),
  age: z.coerce.number().int().positive('Age must be a positive integer'),
  gender: z.enum(['male', 'female']),
  activityLevel: z.enum([
    'sedentary',
    'lightly active',
    'moderately active',
    'very active',
    'extra active',
  ]),
  goal: z.enum(['weight loss', 'weight gain', 'maintain weight', 'muscle recovery']),
});

export function DietPlanGenerator() {
  const [result, setResult] = useState<DietPlanOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gender: 'male',
      activityLevel: 'moderately active',
      goal: 'weight loss',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    setError(null);
    const response = await generateDietPlanAction(values);
    if (response.success) {
      setResult(response.data);
    } else {
      setError(response.error);
    }
    setLoading(false);
  }

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Your Personal Data</CardTitle>
          <CardDescription>
            Provide your details for a tailor-made diet plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (cm)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="180" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="75" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="25" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="activityLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Activity Level</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select activity level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="sedentary">Sedentary</SelectItem>
                          <SelectItem value="lightly active">Lightly Active</SelectItem>
                          <SelectItem value="moderately active">Moderately Active</SelectItem>
                          <SelectItem value="very active">Very Active</SelectItem>
                          <SelectItem value="extra active">Extra Active</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="goal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Primary Goal</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="weight loss">Weight Loss</SelectItem>
                          <SelectItem value="weight gain">Weight Gain</SelectItem>
                          <SelectItem value="maintain weight">Maintain Weight</SelectItem>
                          <SelectItem value="muscle recovery">Muscle Recovery</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" disabled={loading} className="w-full">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate My Plan
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <div className="mt-6 flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            <p className="text-muted-foreground">AI is crafting your personalized plan...</p>
        </div>
      )}

      {error && (
        <Alert variant="destructive" className="mt-6">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <Card className="mt-6 w-full animate-fade-in">
          <CardHeader>
            <CardTitle>Your Personalized Diet Plan</CardTitle>
            <CardDescription>{result.explanation}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 text-center md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Daily Calories</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-headline text-4xl font-bold text-primary">
                    {result.dailyCalorieRequirement.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">kcal / day</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Macronutrients</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-around">
                  <div>
                    <p className="text-2xl font-bold">{result.macronutrientSplit.protein}%</p>
                    <p className="text-sm text-muted-foreground">Protein</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{result.macronutrientSplit.carbohydrates}%</p>
                    <p className="text-sm text-muted-foreground">Carbs</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{result.macronutrientSplit.fat}%</p>
                    <p className="text-sm text-muted-foreground">Fat</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger>Sample Meal Plan</AccordionTrigger>
                    <AccordionContent className="whitespace-pre-line text-sm text-muted-foreground">{result.sampleMealPlan}</AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-2">
                    <AccordionTrigger>Food Recommendations</AccordionTrigger>
                    <AccordionContent className="whitespace-pre-line text-sm text-muted-foreground">{result.foodRecommendations}</AccordionContent>
                </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

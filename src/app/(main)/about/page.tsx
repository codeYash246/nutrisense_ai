import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, BrainCircuit, HeartPulse } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container max-w-4xl py-8">
      <PageHeader className="text-center">
        <PageHeaderHeading>About NutriSense AI</PageHeaderHeading>
        <PageHeaderDescription>
          Your intelligent partner for a healthier lifestyle. We leverage cutting-edge AI to bring clarity to your nutrition.
        </PageHeaderDescription>
      </PageHeader>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Leaf className="text-primary"/> Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>
              Our mission is to empower you to make informed decisions about the food you eat. In a world filled with complex ingredient lists and confusing nutritional information, we aim to provide simple, actionable insights. We believe that understanding your food is the first step towards a healthier, happier life.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BrainCircuit className="text-primary"/> How It Works</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>
              NutriSense AI uses advanced generative AI models to analyze food data. Whether you're scanning a photo of your meal, pasting an ingredient list, or generating a diet plan, our AI processes the information to provide you with a health risk assessment, nutritional summaries, and personalized recommendations, all explained in plain language.
            </p>
          </CardContent>
        </Card>
      </div>

       <div className="mt-8 text-center">
          <HeartPulse className="mx-auto mb-4 size-12 text-primary" />
          <h2 className="font-headline text-2xl font-bold">Join Us on the Journey to Better Health</h2>
          <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
            We are constantly improving and adding new features to make NutriSense AI the only nutrition app you'll ever need. Start your journey with us today!
          </p>
        </div>
    </div>
  );
}

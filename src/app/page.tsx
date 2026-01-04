import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClipboardType, ScanLine, BookUser, BrainCircuit, Home, AreaChart, LogIn, Users } from 'lucide-react';
import { Logo } from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');
const analyzeImage = PlaceHolderImages.find(img => img.id === 'analyze-feature');
const scanImage = PlaceHolderImages.find(img => img.id === 'scan-feature');
const dietImage = PlaceHolderImages.find(img => img.id === 'diet-feature');

const features = [
  {
    icon: <ClipboardType className="size-8 text-primary" />,
    title: 'Ingredient Analyzer',
    description: 'Enter ingredients to get a detailed health risk analysis and score.',
    image: analyzeImage,
  },
  {
    icon: <ScanLine className="size-8 text-primary" />,
    title: 'Image-Based Scanner',
    description: 'Upload a food photo and our AI will identify ingredients and nutrition facts.',
    image: scanImage,
  },
  {
    icon: <BookUser className="size-8 text-primary" />,
    title: 'Personalized Diet Plans',
    description: 'Receive custom diet plans tailored to your body, lifestyle, and health goals.',
    image: dietImage,
  },
];

const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/analyze', label: 'Analyze', icon: ClipboardType },
    { href: '/scan', label: 'Scan', icon: ScanLine },
    { href: '/diet-plan', label: 'Diet Plan', icon: BookUser },
    { href: '/dashboard', label: 'Dashboard', icon: AreaChart },
    { href: '#about', label: 'About', icon: Users },
]

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="container z-40 bg-background/80 backdrop-blur-sm sticky top-0">
        <div className="flex h-20 items-center justify-between py-6">
          <Logo />
           <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
             {navLinks.map(link => (
                 <Link key={link.href} href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                 </Link>
             ))}
          </nav>
          <nav className="flex items-center gap-4">
            <Button asChild>
              <Link href="/login"><LogIn className="mr-2"/>Login</Link>
            </Button>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="container grid items-center gap-6 pb-8 pt-6 md:py-10">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
              <h1 className="font-headline text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
                Scan. Analyze. Personalize.
                <br className="hidden sm:inline" />
                <span className="text-primary">Eat Smart with AI.</span>
              </h1>
              <p className="max-w-[700px] text-lg text-muted-foreground">
                NutriSense AI is your ultimate nutrition companion. Understand your food, evaluate health risks, and get personalized diet plans to achieve your wellness goals.
              </p>
              <div className="flex gap-4">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </div>
            </div>
            {heroImage && (
              <div className="overflow-hidden rounded-xl">
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    width={600}
                    height={400}
                    className="w-full object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
              </div>
            )}
          </div>
        </section>

        <section id="features" className="container space-y-6 bg-secondary/50 py-12">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">Features</h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              A complete toolkit for your nutritional intelligence.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                  {feature.icon}
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="container py-16">
          <div className="grid items-center gap-8 md:grid-cols-2">
             <div className="flex flex-col items-start gap-4">
              <BrainCircuit className="size-12 text-primary" />
              <h2 className="font-headline text-3xl font-bold">Explainable AI</h2>
              <p className="text-lg text-muted-foreground">
                We believe in transparency. NutriSense AI explains every score, recommendation, and diet plan. Understand the 'why' behind the AI's insights to build trust and make truly informed decisions.
              </p>
            </div>
            <div className="flex h-full items-center justify-center rounded-lg border bg-card p-8">
              <div className="text-center">
                <p className="font-semibold">"Why is this food high-risk?"</p>
                <p className="mt-2 rounded-md bg-secondary p-4">"This food scores 85/100 due to high levels of saturated fat and sodium, which are linked to cardiovascular issues."</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="container space-y-6 bg-secondary/50 py-12">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">About Us</h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              We are a team passionate about making nutrition simple and accessible for everyone. Our mission is to empower you with AI-driven tools to take control of your health.
            </p>
          </div>
        </section>
      </main>
      <footer className="py-6 md:px-8 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground">
            Built by You. Powered by AI.
          </p>
        </div>
      </footer>
    </div>
  );
}

'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ClipboardType,
  ScanLine,
  BookUser,
  ArrowRight,
  Activity,
  TrendingUp,
} from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ChartConfig } from '@/components/ui/chart';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const featureCards = [
  {
    title: 'Analyze Ingredients',
    description: 'Check the health score of any food from its ingredients list.',
    href: '/analyze',
    icon: <ClipboardType className="size-6" />,
    image: PlaceHolderImages.find((img) => img.id === 'dashboard-analyze'),
  },
  {
    title: 'Scan Food',
    description: 'Use your camera to instantly learn about your meal.',
    href: '/scan',
    icon: <ScanLine className="size-6" />,
    image: PlaceHolderImages.find((img) => img.id === 'dashboard-scan'),
  },
  {
    title: 'New Diet Plan',
    description: 'Get a personalized diet plan created by AI for your goals.',
    href: '/diet-plan',
    icon: <BookUser className="size-6" />,
    image: PlaceHolderImages.find((img) => img.id === 'dashboard-diet'),
  },
];

const chartData = [
  { day: 'Mon', calories: 2200 },
  { day: 'Tue', calories: 2100 },
  { day: 'Wed', calories: 2350 },
  { day: 'Thu', calories: 2400 },
  { day: 'Fri', calories: 2150 },
  { day: 'Sat', calories: 2500 },
  { day: 'Sun', calories: 2450 },
];

const chartConfig = {
  calories: {
    label: 'Calories',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

const recentActivity = [
  { type: 'Scan', item: 'Caesar Salad', score: 65, level: 'medium' },
  { type: 'Analysis', item: 'Protein Bar', score: 35, level: 'low' },
  { type: 'Diet Plan', item: 'Weight Loss Plan', score: null, level: null },
  { type: 'Scan', item: 'Pepperoni Pizza', score: 88, level: 'high' },
];

export default function DashboardPage() {
  return (
    <div className="container py-6">
      <div className="space-y-2">
        <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
          Welcome back, User!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a snapshot of your nutritional journey.
        </p>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((card) => (
          <Card key={card.title} className="group flex flex-col overflow-hidden">
            {card.image && (
              <div className="overflow-hidden">
                <Image
                  src={card.image.imageUrl}
                  alt={card.image.description}
                  width={300}
                  height={200}
                  className="w-full object-cover transition-transform group-hover:scale-105"
                  data-ai-hint={card.image.imageHint}
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {card.icon} {card.title}
              </CardTitle>
              <CardDescription>{card.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Button asChild className="w-full">
                <Link href={card.href}>
                  Go <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp /> Weekly Calorie Trend
            </CardTitle>
            <CardDescription>
              Your estimated calorie intake over the last week.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  width={30}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <Bar dataKey="calories" fill="var(--color-calories)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity /> Recent Activity
            </CardTitle>
            <CardDescription>Your latest scans and analyses.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead className="text-right">Risk</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivity.map((activity, index) => (
                  <TableRow key={index}>
                    <TableCell>{activity.type}</TableCell>
                    <TableCell className="font-medium">{activity.item}</TableCell>
                    <TableCell className="text-right">
                      {activity.level && (
                        <Badge
                          variant={
                            activity.level === 'high'
                              ? 'destructive'
                              : activity.level === 'medium'
                              ? 'secondary'
                              : 'default'
                          }
                          className={
                            activity.level === 'low'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                              : activity.level === 'medium'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'
                              : ''
                          }
                        >
                          {activity.level}
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

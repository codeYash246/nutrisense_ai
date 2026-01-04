import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Leaf className="size-6 text-primary" />
      <span className="font-headline text-lg font-bold">NutriSense AI</span>
    </div>
  );
}

import { FoodScanner } from '@/components/features/food-scanner';
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';

export default function ScanPage() {
  return (
    <div className="container max-w-3xl py-8">
      <PageHeader className="text-center">
        <PageHeaderHeading>Image-Based Food Scanner</PageHeaderHeading>
        <PageHeaderDescription>
          Got a meal you can't identify? Upload a photo, and our AI will do its best to recognize the food, estimate its ingredients, and provide a nutritional summary.
        </PageHeaderDescription>
      </PageHeader>
      <div className="mt-8">
        <FoodScanner />
      </div>
    </div>
  );
}

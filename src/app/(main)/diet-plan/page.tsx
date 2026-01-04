import { DietPlanGenerator } from '@/components/features/diet-plan-generator';
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';

export default function DietPlanPage() {
  return (
    <div className="container max-w-4xl py-8">
      <PageHeader className="text-center">
        <PageHeaderHeading>AI Diet Plan Generator</PageHeaderHeading>
        <PageHeaderDescription>
          Fill in your details to generate a personalized diet plan. Our AI considers your goals, activity level, and biometrics to create a plan just for you.
        </PageHeaderDescription>
      </PageHeader>
      <div className="mt-8">
        <DietPlanGenerator />
      </div>
    </div>
  );
}

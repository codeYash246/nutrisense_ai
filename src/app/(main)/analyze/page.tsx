import { IngredientAnalyzer } from '@/components/features/ingredient-analyzer';
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';

export default function AnalyzePage() {
  return (
    <div className="container max-w-3xl py-8">
      <PageHeader className="text-center">
        <PageHeaderHeading>Food Ingredient Analyzer</PageHeaderHeading>
        <PageHeaderDescription>
          Paste a list of ingredients from any food product to analyze its health implications. Our AI will provide a risk score and a clear explanation.
        </PageHeaderDescription>
      </PageHeader>
      <div className="mt-8">
        <IngredientAnalyzer />
      </div>
    </div>
  );
}

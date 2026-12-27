import { categories, getCategoryBySlug } from '@/lib/categories-data';
import CategoryDetailClient from '@/components/CategoryDetailClient';

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Category Not Found</h2>
        </div>
      </div>
    );
  }

  return <CategoryDetailClient categorySlug={categorySlug} category={category} />;
}

import { categories, getCategoryBySlug, getSubCategoryBySlug } from '@/lib/categories-data';
import SubCategoryClient from '@/components/SubCategoryClient';

export function generateStaticParams() {
  const params: { category: string; subcategory: string }[] = [];
  for (const cat of categories) {
    for (const sub of cat.subCategories) {
      params.push({ category: cat.slug, subcategory: sub.slug });
    }
  }
  return params;
}

export default async function SubCategoryPage({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category: categorySlug, subcategory: subSlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  const subCategory = category ? getSubCategoryBySlug(categorySlug, subSlug) : null;

  if (!category || !subCategory) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Not Found</h2>
        </div>
      </div>
    );
  }

  return (
    <SubCategoryClient
      categorySlug={categorySlug}
      subSlug={subSlug}
      category={category}
      subCategory={subCategory}
    />
  );
}

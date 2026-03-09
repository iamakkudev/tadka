export default function RecipeDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div>
      <h1>Recipe: {params.slug}</h1>
    </div>
  );
}

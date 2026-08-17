import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryHeader from "../../components/CategoryHeader";
import CategoryPillNav from "../../components/CategoryPillNav";
import CategoryTheme from "../../components/CategoryTheme";
import ComboHighlight from "../../components/ComboHighlight";
import ExtrasRow from "../../components/ExtrasRow";
import FeaturedCard from "../../components/FeaturedCard";
import FlavorGrid from "../../components/FlavorGrid";
import NoteChip from "../../components/NoteChip";
import ProductCard from "../../components/ProductCard";
import WhatsAppCTA from "../../components/WhatsAppCTA";
import { getCategory, getCategoryIndex, menuCategories } from "../../menu-data";

type Params = { category: string };

export function generateStaticParams() {
  return menuCategories
    .filter((category) => category.slug !== "fresas-con-crema")
    .map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  return { title: category ? `${category.title} | Bomba Eats` : "Bomba Eats" };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category || category.slug === "fresas-con-crema") notFound();

  const index = getCategoryIndex(category.slug);
  const featured = category.items.find((item) => item.featured);
  const rest = category.items.filter((item) => item !== featured);

  const prev = menuCategories[index - 1];
  const next = menuCategories[index + 1];

  return (
    <CategoryTheme accent={category.accent}>
    <div className="mx-auto max-w-5xl px-margin-mobile py-8 md:py-12">
      <CategoryPillNav activeSlug={category.slug} />
      <CategoryHeader category={category} index={index} total={menuCategories.length} />

      {featured && (
        <FeaturedCard
          item={featured}
          categoryIcon={category.icon}
          categoryTitle={category.title}
          categorySlug={category.slug}
        />
      )}

      <section className="mb-section-gap grid grid-cols-1 gap-6 md:grid-cols-2">
        {rest.map((item, i) => (
          <ProductCard
            key={item.name}
            item={item}
            index={i}
            categoryIcon={category.icon}
            categoryTitle={category.title}
            categorySlug={category.slug}
          />
        ))}
      </section>

      {category.flavors && (
        <FlavorGrid title="Elige tu sabor" note={category.flavorsNote} flavors={category.flavors} />
      )}

      {category.extras && <ExtrasRow title={category.extrasTitle} extras={category.extras} />}

      {category.combo && (
        <ComboHighlight
          title={category.combo.title}
          price={category.combo.price}
          detail={category.combo.detail}
        />
      )}

      {category.note && <NoteChip note={category.note} />}

      <div className="mb-section-gap mt-8">
        <WhatsAppCTA
          label={`Pedir ${category.shortTitle}`}
          message={`Hola, quiero pedir de ${category.title} 🧨`}
          className="w-full md:w-auto"
        />
      </div>

      <nav className="flex items-center justify-between border-t-2 border-on-surface pt-6 font-body text-label-sticker font-bold uppercase">
        {prev ? (
          <Link
            href={`/menu/${prev.slug}`}
            className="flex items-center gap-2 text-on-surface hover:text-primary"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            {prev.shortTitle}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/menu/${next.slug}`}
            className="flex items-center gap-2 text-on-surface hover:text-primary"
          >
            {next.shortTitle}
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
    </CategoryTheme>
  );
}

import type { Metadata } from "next";
import CategoryHeader from "../../components/CategoryHeader";
import CategoryPillNav from "../../components/CategoryPillNav";
import CategoryTheme from "../../components/CategoryTheme";
import ExtrasRow from "../../components/ExtrasRow";
import FeaturedCard from "../../components/FeaturedCard";
import WhatsAppCTA from "../../components/WhatsAppCTA";
import { getCategory, getCategoryIndex, menuCategories } from "../../menu-data";

export const metadata: Metadata = { title: "Fresas con Crema | Bomba Eats" };

export default function FresasConCremaPage() {
  const category = getCategory("fresas-con-crema")!;
  const index = getCategoryIndex("fresas-con-crema");

  return (
    <CategoryTheme accent={category.accent}>
    <div className="mx-auto max-w-5xl px-margin-mobile py-8 md:py-12">
      <CategoryPillNav activeSlug={category.slug} />
      <CategoryHeader category={category} index={index} total={menuCategories.length} />

      <div className="mb-2 inline-block -rotate-1 rounded-lg border-[3px] border-on-surface bg-secondary-container px-4 py-2 font-headline text-headline-md uppercase text-on-surface hard-shadow-sm">
        Arma tu bomba perfecta
      </div>

      <div className="mb-section-gap mt-6 flex flex-col gap-8">
        {category.builder?.map((step) => (
          <div
            key={step.step}
            className="relative rounded-3xl border-[3px] border-on-surface bg-surface-container-lowest p-card-padding pt-8 hard-shadow"
          >
            <span className="absolute -left-3 -top-5 flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-on-surface bg-secondary-container font-headline text-lg text-on-surface hard-shadow-sm">
              {step.step}
            </span>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-headline text-headline-md uppercase text-on-surface">
                {step.title}
              </h3>
              {step.note && (
                <span className="-rotate-2 rounded-md border-2 border-on-surface bg-secondary-container px-3 py-1 font-body text-[11px] font-bold uppercase text-on-secondary-container hard-shadow-sm">
                  {step.note}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              {step.options.map((option) => (
                <span
                  key={option.name}
                  className="rounded-full border-2 border-on-surface bg-surface-container px-4 py-2.5 font-body text-body-md font-bold text-on-surface hard-shadow-sm"
                >
                  {option.name}
                  {typeof option.price === "number" && (
                    <span className="ml-1 text-primary">+${option.price}</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {category.items[0] && (
        <FeaturedCard
          item={category.items[0]}
          categoryIcon={category.icon}
          categoryTitle={category.title}
          categorySlug={category.slug}
        />
      )}

      {category.extras && <ExtrasRow title={category.extrasTitle} extras={category.extras} />}

      <div className="mt-8">
        <WhatsAppCTA
          label="Pedir mis fresas"
          message="Hola, quiero pedir Fresas con Crema 🍓"
          className="w-full md:w-auto"
        />
      </div>
    </div>
    </CategoryTheme>
  );
}

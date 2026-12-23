import { food2027Categories } from "@/data/food2027";
import SectionHeading from "@/components/SectionHeading";
import FoodCard from "@/components/FoodCard";

export default function Food2027() {
  return (
    <>
      <SectionHeading
        eyebrow="Japan 2.0"
        title="Food!"
        subtitle="Chains and gyoza to try this trip. Nearby Shinjuku and Osaka branches are listed — hours can change."
      />

      <div className="space-y-10 px-5 pt-8 md:px-8">
        {food2027Categories.map((category) => (
          <section key={category.id}>
            <h2 className="font-display text-[26px] leading-none text-foreground">{category.title}</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
              {category.spots.map((spot) => (
                <FoodCard key={spot.id} spot={spot} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

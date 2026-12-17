import { categories } from "@/data/products";
import { Link } from "react-router-dom";

const Collections = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Explore Our Collections
          </h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            From handcrafted accessories to personalized gifts, discover treasures that bring joy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/categories?filter=${encodeURIComponent(category.name)}`}
              className="group relative rounded-2xl overflow-hidden bg-secondary hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 bg-secondary">
                <h3 className="font-serif text-2xl font-semibold mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-foreground/70">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;

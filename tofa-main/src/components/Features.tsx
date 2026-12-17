import { Heart, Sparkles, Gift } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every piece is handcrafted with care and attention to detail"
    },
    {
      icon: Sparkles,
      title: "Unique Designs",
      description: "One-of-a-kind artisan creations you won't find anywhere else"
    },
    {
      icon: Gift,
      title: "Perfect Gifts",
      description: "Thoughtful presents that bring joy to your special moments"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="bg-secondary rounded-3xl p-8 md:p-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-6">
            A Ray of Happiness
          </h2>
          <p className="text-center text-base md:text-lg max-w-3xl mx-auto mb-12">
            TOFA is more than just a store - it's a celebration of handcrafted artistry. We believe that every gift should carry warmth, joy, and a personal touch. Our artisans pour their hearts into creating unique pieces that make your moments special.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-dark text-dark-foreground rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-dark-foreground mb-4">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-dark-foreground/80">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;

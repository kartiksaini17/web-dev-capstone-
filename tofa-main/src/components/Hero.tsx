import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative bg-background py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="bg-secondary rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          {/* Left Content */}
          <div className="flex-1 z-10">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4">
              TOFA
            </h1>
            <h2 className="font-serif text-2xl md:text-3xl mb-6 italic">
              Zariya khushiyo ka
            </h2>
            <p className="text-base md:text-lg mb-4 max-w-lg">
              Discover unique handcrafted gifts and artisan treasures that spread joy.
            </p>
            <p className="text-base md:text-lg mb-8 max-w-lg">
              Each piece is lovingly crafted to bring happiness to your special moments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-6 text-base"
              >
                <Link to="/categories">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                asChild
                variant="outline"
                className="border-2 border-foreground px-6 py-6 text-base"
              >
                <Link to="/categories">explore categories</Link>
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative">
            <div className="absolute -top-20 -right-10 bg-white rounded-full p-6 shadow-lg hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=100&h=100&fit=crop" 
                alt="Bracelet"
                className="w-20 h-20 rounded-full object-cover"
              />
            </div>
            <div className="absolute -top-10 right-20 bg-white rounded-full p-6 shadow-lg hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=100&h=100&fit=crop" 
                alt="Jacket"
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=700&fit=crop" 
              alt="Happy customer"
              className="w-full max-w-md mx-auto rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

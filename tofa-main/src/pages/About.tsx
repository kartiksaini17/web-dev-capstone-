import Header from "@/components/Header";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
            About TOFA
          </h1>
          
          <div className="prose prose-lg mx-auto">
            <div className="bg-secondary rounded-2xl p-8 mb-8">
              <h2 className="font-serif text-3xl font-semibold mb-4">Zariya khushiyo ka</h2>
              <p className="text-lg mb-4">
                TOFA is more than just a store - it's a celebration of handcrafted artistry and the joy that comes from thoughtful, personalized gifts. Our name means "a source of happiness," and that's exactly what we strive to bring to every customer.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-semibold mb-3">Our Story</h3>
                <p>
                  Founded with a passion for supporting local artisans and craftspeople, TOFA brings together a curated collection of handmade treasures. Each piece in our store is carefully selected for its quality, uniqueness, and the story it tells.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold mb-3">What We Believe</h3>
                <p>
                  We believe that every gift should carry warmth, joy, and a personal touch. In a world of mass production, we champion the beauty of handcrafted items that carry the maker's heart and soul.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold mb-3">Our Promise</h3>
                <p>
                  Every product you find at TOFA is handpicked with love. We work directly with artisans to ensure fair compensation and sustainable practices. When you shop with us, you're not just buying a product - you're supporting dreams, preserving traditional crafts, and spreading happiness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;

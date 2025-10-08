import { FeaturedProducts, Feq, Hero, Testimonials } from "../components";
import useTitle from "../hooks/useTitle";
function Home() {
  useTitle("Home ");
  return (
    <main>
      <div>
        <Hero />
        <FeaturedProducts />
        <Testimonials />
        <Feq />
      </div>
    </main>
  );
}

export default Home;

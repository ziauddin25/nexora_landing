import BenifitFeatures from "./components/BenifitFeatures";
import { Footer } from "./components/Footer";
import Home from "./components/Home";
import OurServices from "./components/OurServices";
import Pricing from "./components/Pricing";
import Review from "./components/Review";

export default function Page() {
  return (
    <div>
      <Home />
      <OurServices />
      <BenifitFeatures />
      <Pricing />
      <Review />
      <Footer />
    </div>
  );
}

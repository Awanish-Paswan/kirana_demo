import Header from "./components/Header";
import ImageSlider from "./components/ImageSlider";
import Categories from "./components/Categories";
import WhyChooseUs from "./components/WhyChooseUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppSticky from "./components/WhatsAppSticky";
import Gallery from "./components/Gallery";


export default function App() {
  return (
    <>
      <Header />
      <ImageSlider />
      <Categories />
      <Gallery /> 
      <WhyChooseUs />
      <Contact />
      <Footer />
      <WhatsAppSticky />
    </>
  );
}

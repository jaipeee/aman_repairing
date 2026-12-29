import Hero from './sections/Hero';
import Stats from './sections/Stats';
import About from './sections/About';
import Callback from './sections/Callback';
import Services from './sections/Services';
import WhyChoose from './sections/WhyChoose';
import Questions from './sections/Questions';
import Faq from './sections/Faq';
import Testimonials from './sections/Testimonials';
import Brands from './sections/Brands';
import Subscribe from './sections/Subscribe';
import Contact from './sections/Contact';
import './home.css';

export default function HomePage({ blog }) {
  return (
    <main>
      <Hero />
      <Stats />
      <About />
      <Callback />
      <Services />
      <WhyChoose />
      <Questions />
      <Faq />
      <Testimonials />
      {blog}
      <Brands />
      <Subscribe />
      <Contact />
    </main>
  );
}

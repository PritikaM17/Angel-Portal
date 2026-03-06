import AboutHero from '../components/about/AboutHero';
import Pedagogy from '../components/about/Pedagogy';
import Mission from '../components/about/Mission';
import Values from '../components/about/Values';
import Tutors from '../components/about/Tutors';
import Partners from '../components/home/Partners';
import CTABanner from '../components/home/CTABanner';

const AboutPage = () => (
  <>
    <AboutHero />
    <Pedagogy />
    <Mission />
    <Values />
    <Tutors />
    <Partners title="We Are Proudly Partnered With the Following Institutions" />
    <CTABanner />
  </>
);

export default AboutPage;

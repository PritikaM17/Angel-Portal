import PageBanner from '../components/layout/PageBanner';
import ContactForm from '../components/contact/ContactForm';
import ContactInfo from '../components/contact/ContactInfo';
import CTABanner from '../components/home/CTABanner';
import './ContactPage.css';

const ContactPage = () => (
  <>
    <PageBanner
      title="Contact Us"
      subtitle="For any question related to our campus, our programs or any other subject concerning Ascencia Malta, please fill in the form below."
    />
    <section className="contact-section section">
      <div className="container contact-grid">
        <ContactForm />
        <ContactInfo />
      </div>
    </section>
    <CTABanner />
  </>
);

export default ContactPage;

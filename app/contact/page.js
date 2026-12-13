import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div>
      <SectionTitle
        title="Contact"
        subtitle="Have a question or want to work together? Send me a message."
      />
      <ContactForm />
    </div>
  );
}
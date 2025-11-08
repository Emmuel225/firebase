import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from './contact-form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Bloomfield Comfort Home to schedule a tour, ask questions, or request more information. Find our address, phone number, and a convenient contact form.',
};

const contactDetails = [
  {
    icon: <MapPin className="h-6 w-6 text-primary" />,
    title: 'Our Address',
    value: '123 Serenity Lane, Bloomfield, MI 48302',
    href: 'https://www.google.com/maps/search/?api=1&query=123+Serenity+Lane,+Bloomfield,+MI+48302'
  },
  {
    icon: <Phone className="h-6 w-6 text-primary" />,
    title: 'Phone Number',
    value: '(248) 555-0123',
    href: 'tel:248-555-0123'
  },
  {
    icon: <Mail className="h-6 w-6 text-primary" />,
    title: 'Email Address',
    value: 'contact@bloomfieldcomfort.com',
    href: 'mailto:contact@bloomfieldcomfort.com'
  },
];

export default function ContactPage() {
  return (
    <div>
      <section className="bg-secondary py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Get In Touch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground">
            We're here to answer your questions and help you explore our community.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold font-headline mb-6">Contact Information</h2>
              <p className="text-muted-foreground mb-8">
                Feel free to reach out to us through any of the following methods. We look forward to hearing from you.
              </p>
              <div className="space-y-6">
                {contactDetails.map((detail) => (
                  <div key={detail.title} className="flex items-start gap-4">
                    <div className="bg-accent p-3 rounded-full">
                      {detail.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold font-headline">{detail.title}</h3>
                      <a href={detail.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        {detail.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 bg-card p-8 rounded-lg shadow-xl">
              <h2 className="text-3xl font-bold font-headline mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

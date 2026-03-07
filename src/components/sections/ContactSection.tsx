
"use client";

import { ContactData } from "@/types";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

interface ContactSectionProps {
  data: ContactData;
}

export default function ContactSection({ data }: ContactSectionProps) {
  return (
    <section id="contact" className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl mb-8 font-headline">Get In Touch</h2>
            <p className="text-primary-foreground/80 text-lg mb-12 max-w-lg">
              Have questions or ready to start a project? We're here to help you navigate your digital transformation journey.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60 font-bold uppercase tracking-wider mb-1">Call Us</p>
                  <p className="text-xl font-medium">{data.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60 font-bold uppercase tracking-wider mb-1">Email Us</p>
                  <p className="text-xl font-medium">{data.email}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60 font-bold uppercase tracking-wider mb-1">Visit Us</p>
                  <p className="text-xl font-medium">{data.address}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] md:h-[500px]">
            {/* Simple embed of Google Maps */}
            <iframe
              src={data.mapUrl.replace('q=', 'q=')}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-6 right-6">
              <a 
                href={data.mapUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-secondary text-secondary-foreground px-6 py-3 rounded-full flex items-center gap-2 shadow-xl hover:scale-105 transition-transform font-bold"
              >
                Open in Maps <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

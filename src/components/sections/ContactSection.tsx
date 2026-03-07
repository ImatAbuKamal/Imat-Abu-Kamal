
"use client";

import { ContactData } from "@/types";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

interface ContactSectionProps {
  data: ContactData;
}

export default function ContactSection({ data }: ContactSectionProps) {
  return (
    <section id="contact" className="py-24 px-6 bg-primary text-primary-foreground scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-6xl mb-8 font-headline font-bold">Get In Touch</h2>
            <div className="w-24 h-1.5 bg-secondary rounded-full mb-10" />
            <p className="text-primary-foreground/80 text-xl mb-12 max-w-lg font-medium leading-relaxed">
              Have questions or ready to start a project? We're here to help you navigate your digital transformation journey.
            </p>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                  <Phone className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/50 font-bold uppercase tracking-widest mb-1">Call Us</p>
                  <p className="text-2xl font-bold">{data.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                  <Mail className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/50 font-bold uppercase tracking-widest mb-1">Email Us</p>
                  <p className="text-2xl font-bold">{data.email}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                  <MapPin className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/50 font-bold uppercase tracking-widest mb-1">Visit Us</p>
                  <p className="text-2xl font-bold">{data.address}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] md:h-[600px] border-8 border-white/5">
            <iframe
              src={data.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale brightness-90 contrast-125 hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute bottom-8 right-8">
              <a 
                href={data.mapUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full flex items-center gap-3 shadow-2xl hover:scale-105 transition-all font-bold text-lg active:scale-95"
              >
                Open in Maps <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

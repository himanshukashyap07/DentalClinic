
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

const serviceList = [
  {
    category: "Preventative Care",
    services: [
      { name: "Routine Cleanings", description: "Deep cleaning to remove plaque and tartar build-up, preventing gum disease." },
      { name: "Dental Exams", description: "Thorough checkups using digital X-rays to catch issues before they become serious." },
      { name: "Fluoride Treatments", description: "Strengthening enamel to protect against cavities." }
    ]
  },
  {
    category: "Restorative Dentistry",
    services: [
      { name: "Fillings", description: "Tooth-colored composite resins for a natural look and durable protection." },
      { name: "Crowns & Bridges", description: "Restoring damaged teeth or replacing missing ones with high-quality porcelain." },
      { name: "Root Canal Therapy", description: "Saving natural teeth with precision and minimal discomfort." }
    ]
  },
  {
    category: "Cosmetic Services",
    services: [
      { name: "Professional Whitening", description: "In-office and take-home treatments for a brighter smile." },
      { name: "Porcelain Veneers", description: "Custom-made shells to correct discoloration or chips." },
      { name: "Dental Bonding", description: "Quick, effective fixes for minor cosmetic imperfections." }
    ]
  }
];

export default function ServicesPage() {
  const clinicImg = PlaceHolderImages.find(img => img.id === "clinic-interior");

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Our Services</h1>
            <p className="text-lg text-muted-foreground">
              At Veridian Dental, we provide a holistic approach to oral health. We don't just treat symptoms; we care for the person behind the smile. Our wide range of services ensures that every patient gets the specialized care they deserve.
            </p>
            <div className="flex gap-4">
              <Button className="bg-accent hover:bg-accent/90" asChild>
                <Link href="/book">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={clinicImg?.imageUrl || ""}
              alt="Our Clinic"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-3xl font-bold text-center mb-12">Treatments We Offer</h2>
          <Accordion type="single" collapsible className="w-full">
            {serviceList.map((cat, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`}>
                <AccordionTrigger className="text-xl font-bold text-primary py-6">
                  {cat.category}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
                    {cat.services.map((service, sIdx) => (
                      <div key={sIdx} className="p-4 bg-white rounded-lg border">
                        <h4 className="font-bold mb-2">{service.name}</h4>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}

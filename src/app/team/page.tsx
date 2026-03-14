
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const doctors = [
  {
    id: "dr-sarah",
    name: "Dr. Sarah Veridian",
    title: "Lead Dentist & Founder",
    specialty: "Cosmetic & General Dentistry",
    bio: "Dr. Sarah has over 15 years of experience in creating beautiful smiles. She believes that a visit to the dentist should be stress-free and empowering.",
    education: "DDS, University of Pennsylvania"
  },
  {
    id: "dr-james",
    name: "Dr. James Chen",
    title: "Senior Orthodontist",
    specialty: "Orthodontics",
    bio: "Specializing in adult and pediatric orthodontics, Dr. Chen is an expert in clear aligner technology and modern bracing techniques.",
    education: "MSD in Orthodontics, Columbia University"
  },
  {
    id: "dr-elena",
    name: "Dr. Elena Rodriguez",
    title: "Oral Surgeon",
    specialty: "Implantology & Oral Surgery",
    bio: "Dr. Elena focus on restorative surgery and implants. Her precision and caring bedside manner make complex procedures feel easy.",
    education: "DMD, UCLA School of Dentistry"
  }
];

export default function TeamPage() {
  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-20">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Meet Our Experts</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our team of world-class specialists is dedicated to providing you with the highest standard of dental care in a welcoming environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {doctors.map((doc) => {
            const img = PlaceHolderImages.find(p => p.id === doc.id);
            return (
              <Card key={doc.id} className="overflow-hidden border-none shadow-xl">
                <div className="relative h-80 w-full bg-muted">
                  <Image
                    src={img?.imageUrl || ""}
                    alt={doc.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary">{doc.name}</h3>
                    <p className="text-accent font-semibold">{doc.title}</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {doc.bio}
                  </p>
                  <div className="pt-4 border-t">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Education</p>
                    <p className="text-sm font-medium">{doc.education}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

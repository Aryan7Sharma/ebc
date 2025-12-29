import { Link } from "wouter";
import { ArrowRight, Box, Globe, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MainLayout } from "@/components/layout/main-layout";

export default function AboutPage() {
  const stats = [
    { icon: Box, label: "Artifacts", value: "500+" },
    { icon: Globe, label: "Regions", value: "25" },
    { icon: Users, label: "Visitors", value: "10K+" },
    { icon: Calendar, label: "Years of History", value: "5000+" },
  ];

  return (
    <MainLayout>
      <div className="pt-20" data-testid="about-page">
        <section className="py-20 px-4 sm:px-6 lg:px-8" data-testid="about-hero">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold mb-6" data-testid="text-about-title">
              About Meridian Museum
            </h1>
            <p className="text-lg text-muted-foreground" data-testid="text-about-intro">
              Dedicated to preserving and sharing the world's cultural heritage through 
              innovative digital experiences and cutting-edge 3D technology.
            </p>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border" data-testid="about-stats">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="p-6 text-center" data-testid={`stat-${stat.label.toLowerCase().replace(" ", "-")}`}>
                  <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <div className="font-serif text-3xl font-semibold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8" data-testid="about-mission">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Meridian Museum was founded with a vision to make cultural heritage 
                  accessible to everyone, regardless of geographic location. We believe 
                  that understanding our collective past is essential for building a better future.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Through our digital platform, we bring together artifacts from diverse 
                  civilizations, offering visitors an immersive experience that transcends 
                  traditional museum boundaries.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-4">3D Innovation</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our state-of-the-art 3D scanning and modeling technology allows you to 
                  examine artifacts in unprecedented detail. Rotate, zoom, and explore 
                  each piece from every angle.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This technology not only enhances the viewing experience but also 
                  contributes to the preservation of these precious objects for future 
                  generations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5" data-testid="about-cta">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-semibold mb-4">
              Start Exploring
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Discover the wonders of human history through our extensive collection 
              of artifacts from around the world.
            </p>
            <Link href="/collection">
              <Button size="lg" className="gap-2" data-testid="button-explore">
                View Collection
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

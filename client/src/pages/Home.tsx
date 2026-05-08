import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Play, Globe, Zap, Shield, Users } from "lucide-react";
import { Link } from "wouter";
import { blogArticles } from "@/lib/blogData";

export default function Home() {
  const featuredArticles = blogArticles.slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-primary-foreground fill-primary-foreground" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-primary hidden sm:inline">
              Taraftarium24
            </span>
          </a>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features" className="hover:text-primary transition text-sm">
              Özellikler
            </a>
            <a href="#blog" className="hover:text-primary transition text-sm">
              Blog
            </a>
            <a href="/blog" className="hover:text-primary transition text-sm">
              Tüm Makaleler
            </a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm">
              Başla
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-4 md:mb-6">
              <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 justify-center">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                CANLI YAYIN
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 text-primary leading-tight">
              Taraftarium24 ile Canlı Maç İzle
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 md:mb-10">
              Kesintisiz HD yayın, sifresiz maçlar ve 50+ spor kanalı. Super Lig'den Premier Lig'e, tum dunyali ligleri izleyin.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://cdn.ampproject.org/c/s/azureserv.loyefnbyf4.workers.dev/?ABCDE8&1&2026&23&4&41&738&" target="_blank" rel="noopener noreferrer">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base md:text-lg h-12 md:h-14 px-6 md:px-8">
                  Hemen İzle <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <Link href="/blog">
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 text-base md:text-lg h-12 md:h-14 px-6 md:px-8"
                >
                  Rehberleri Oku
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
              Neden Taraftarium24?
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Futbol severlerin tercih ettiği platform. Kesintisiz yayın, geniş kanal seçeneği ve kolay kullanım.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Zap,
                title: "Kesintisiz Yayın",
                description: "HD kalitede donmasız, kesintisiz maç izleme deneyimi",
              },
              {
                icon: Globe,
                title: "50+ Kanal",
                description: "Dünyaca ünlü ligleri ve spor branşlarını izleyin",
              },
              {
                icon: Shield,
                title: "Güvenli Platform",
                description: "HTTPS şifreleme ve gizlilik koruması ile güvenli izleme",
              },
              {
                icon: Users,
                title: "Kolay Kullanım",
                description: "Basit arayüz ve sezgisel navigasyon",
              },
              {
                icon: Play,
                title: "Mobil Uyumlu",
                description: "Telefon, tablet ve bilgisayardan izleyin",
              },
              {
                icon: ArrowRight,
                title: "Hızlı Açılış",
                description: "Maçlar saniyeler içinde yüklenir",
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="bg-background border-border p-6 md:p-8 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
              Blog & Rehberler
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Taraftarium24 hakkında bilmeniz gereken her şey. Rehberler, ipuçları ve spor haberleri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
            {featuredArticles.map((article) => (
              <Card
                key={article.id}
                className="bg-card border-border overflow-hidden hover:border-primary/50 transition-all duration-300 group cursor-pointer flex flex-col"
              >
                <div className="h-40 md:h-48 overflow-hidden bg-muted">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=630&fit=crop";
                    }}
                  />
                </div>

                <div className="p-4 md:p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-primary bg-primary/20 px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold mb-2 text-primary group-hover:text-primary/80 transition line-clamp-2 flex-grow">
                    {article.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      {article.readTime}
                    </span>
                    <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/blog">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base md:text-lg h-12 md:h-14 px-6 md:px-8">
                Tüm Makaleleri Gör <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary/10 to-primary/5 border-y border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-primary">
            Hemen Başlayın
          </h2>
          <p className="text-muted-foreground text-base md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto">
            Taraftarium24 ile kesintisiz futbol keyfi yaşayın. Kayıt gerekmez, hemen başlayın.
          </p>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base md:text-lg h-12 md:h-14 px-6 md:px-8">
            Maçları İzle <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 mb-8 md:mb-12">
            <div>
              <h4 className="font-bold text-primary mb-4">Taraftarium24</h4>
              <p className="text-sm text-muted-foreground">
                Canlı maç izleme platformu. Kesintisiz HD yayın, 50+ spor kanalı.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Hızlı Linkler</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-primary transition">
                    Özellikler
                  </a>
                </li>
                <li>
                  <a href="/blog" className="hover:text-primary transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Ligler</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Süper Lig</li>
                <li>Premier Lig</li>
                <li>Şampiyonlar Ligi</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-4">Yasal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Gizlilik
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Şartlar
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 md:pt-12 text-center text-xs md:text-sm text-muted-foreground">
            <p>
              2025 Taraftarium24. Tüm hakları saklıdır. | Canlı maç izle platformu
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

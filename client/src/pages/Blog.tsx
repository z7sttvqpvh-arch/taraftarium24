import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calendar, User, Search } from "lucide-react";
import { useState } from "react";

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");

  const blogPosts = [
    {
      id: 1,
      title: "Taraftarium24 Nasil Kullanilir? Adim Adim Rehber",
      slug: "taraftarium24-nasil-kullanilir",
      excerpt:
        "Taraftarium24'u adim adim ogrenin. Maç izleme, kanal secimi ve mobil kullanim rehberi ile hemen baslayın.",
      content: "Taraftarium24 ile canli mac izlemek cok kolay...",
      category: "Rehber",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-15",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=630&fit=crop",
      keywords: [
        "taraftarium24",
        "nasil kullanilir",
        "rehberi",
        "mac izleme",
      ],
    },
    {
      id: 2,
      title: "Taraftarium24 Guvenli mi? Bilmeniz Gereken Her Sey",
      slug: "taraftarium24-guvenli-mi",
      excerpt:
        "Taraftarium24 guvenli mi? Virus riski, gizlilik politikasi ve guvenli kullanim ipuclari.",
      content: "Taraftarium24 guvenlik ozellikleri...",
      category: "Guvenlik",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-17",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=1200&h=630&fit=crop",
      keywords: ["taraftarium24", "guvenli", "virus", "gizlilik"],
    },
    {
      id: 3,
      title: "Canli Mac Izleme Platformlari Karsilastirmasi",
      slug: "canli-mac-izleme-platformlari",
      excerpt:
        "Taraftarium24 vs diger platformlar. Ozellikleri, hizi, kanal sayisini karsilastirin.",
      content: "Canli mac izleme platformlari arasinda karsilastirma...",
      category: "Karsilastirma",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-19",
      readTime: "10 min",
      image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=1200&h=630&fit=crop",
      keywords: [
        "canli mac izle",
        "platform",
        "karsilastirma",
        "alternatif",
      ],
    },
    {
      id: 4,
      title: "Kesintisiz Mac Izlemek Icin Internet Hizi Kac Olmali?",
      slug: "internet-hizi-mac-izleme",
      excerpt:
        "HD, Full HD ve 4K mac izlemek icin gerekli internet hizi. Hiz testi ve optimizasyon ipuclari.",
      content: "Internet hizi ve mac izleme kalitesi arasindaki iliski...",
      category: "Teknik",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-21",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop",
      keywords: ["internet hizi", "hd", "1080p", "4k", "mbps"],
    },
    {
      id: 5,
      title: "2025 Futbol Sezonu: Taraftarium24 ile Izleyebileceginiz Ligler",
      slug: "2025-futbol-sezonu-ligler",
      excerpt:
        "2025 futbol sezonunda Taraftarium24 ile izleyebileceginiz tum ligler ve onemli maclar.",
      content: "2025 futbol sezonu neler getirdi...",
      category: "Spor Haberleri",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-23",
      readTime: "9 min",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=630&fit=crop",
      keywords: ["2025", "futbol", "super lig", "premier lig", "sampiyonlar ligi"],
    },
    {
      id: 6,
      title: "Mobil Cihazlardan Taraftarium24 ile Mac Izleme Rehberi",
      slug: "mobil-mac-izleme-rehberi",
      excerpt:
        "iOS ve Android cihazlardan Taraftarium24 ile mac izleme. Mobil optimizasyon ipuclari.",
      content: "Mobil cihazlardan mac izleme...",
      category: "Rehber",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-25",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=1200&h=630&fit=crop",
      keywords: ["mobil", "ios", "android", "telefon", "tablet"],
    },
    {
      id: 7,
      title: "Taraftarium24'de Donma Sorunu Yasiyorsaniz: Cozum Rehberi",
      slug: "donma-sorunu-cozum",
      excerpt:
        "Taraftarium24'de donma ve kesinti sorunlarinin cozumu. Hizli ve akici izleme ipuclari.",
      content: "Donmanin nedenleri ve cozumleri...",
      category: "Sorun Giderme",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-27",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop",
      keywords: ["donma", "buffering", "kesinti", "cozum", "hiz"],
    },
    {
      id: 8,
      title: "Futbol ve Basketbol Fanlari Icin: Taraftarium24'te Spor Cesitliligi",
      slug: "spor-cesitliligi-taraftarium24",
      excerpt:
        "Futbol, basketbol, tenis ve daha fazla. Taraftarium24'te tum spor branslari.",
      content: "Taraftarium24'te sunulan spor branslari...",
      category: "Ozellikler",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-29",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=630&fit=crop",
      keywords: ["futbol", "basketbol", "nba", "tenis", "spor"],
    },
    {
      id: 9,
      title: "Taraftarium24 Yayin Kalitesi: HD, Full HD ve 4K Nedir?",
      slug: "yayin-kalitesi-hd-4k",
      excerpt:
        "HD, Full HD ve 4K arasindaki farklar. Taraftarium24'te en iyi kalite secimi.",
      content: "Yayin kalitesi ve cozunurluk...",
      category: "Teknik",
      author: "Taraftarium24 Ekibi",
      date: "2025-05-31",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=1200&h=630&fit=crop",
      keywords: ["hd", "1080p", "4k", "cozunurluk", "kalite"],
    },
    {
      id: 10,
      title: "Taraftarium24 Kullanici Deneyimi: Arayuz, Ozellikler ve Ipuclari",
      slug: "taraftarium24-arayuz-ozellikler",
      excerpt:
        "Taraftarium24 arayuzunu kesfet. Menu, navigasyon, arama ve ileri ozellikler.",
      content: "Taraftarium24 arayuzunun detaylari...",
      category: "Rehber",
      author: "Taraftarium24 Ekibi",
      date: "2025-06-02",
      readTime: "9 min",
      image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=1200&h=630&fit=crop",
      keywords: [
        "arayuz",
        "kullanici deneyimi",
        "menu",
        "navigasyon",
        "ozellikler",
      ],
    },
  ];

  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [
    "Tumu",
    ...Array.from(new Set(blogPosts.map((p) => p.category))),
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">T24</span>
            </div>
            <h1 className="text-2xl font-bold text-primary">Taraftarium24</h1>
          </a>
          <div className="hidden md:flex gap-6">
            <a href="/#matches" className="hover:text-primary transition">
              Maclar
            </a>
            <a href="/#leagues" className="hover:text-primary transition">
              Ligler
            </a>
            <a href="/blog" className="text-primary font-semibold">
              Blog
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-card to-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              Taraftarium24 Blog
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Canli mac izleme, teknik rehberler ve spor haberleri. Taraftarium24 ile ilgili her sey bu blogda.
            </p>

            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Makale ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2">
              {filteredPosts.length > 0 ? (
                <div className="space-y-8">
                  {filteredPosts.map((post) => (
                    <Card
                      key={post.id}
                      className="bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden group cursor-pointer"
                    >
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-6 md:w-2/3 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-3 mb-3">
                              <span className="text-xs font-semibold text-primary bg-primary/20 px-3 py-1 rounded-full">
                                {post.category}
                              </span>
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(post.date).toLocaleDateString("tr-TR")}
                              </span>
                            </div>
                            <h2 className="text-2xl font-bold mb-3 text-primary group-hover:text-primary/80 transition">
                              {post.title}
                            </h2>
                            <p className="text-muted-foreground mb-4 line-clamp-2">
                              {post.excerpt}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              {post.readTime} okuma
                            </span>
                            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                              Oku <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    Aramaniza uygun makale bulunamadi.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="md:col-span-1">
              {/* Categories */}
              <Card className="bg-card border-border p-6 mb-8">
                <h3 className="text-xl font-bold text-primary mb-4">
                  Kategoriler
                </h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className="block w-full text-left px-4 py-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </Card>

              {/* Recent Posts */}
              <Card className="bg-card border-border p-6">
                <h3 className="text-xl font-bold text-primary mb-4">
                  Son Makaleler
                </h3>
                <div className="space-y-4">
                  {blogPosts.slice(0, 5).map((post) => (
                    <div
                      key={post.id}
                      className="pb-4 border-b border-border last:border-b-0 cursor-pointer hover:text-primary transition"
                    >
                      <p className="font-semibold text-sm line-clamp-2">
                        {post.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(post.date).toLocaleDateString("tr-TR")}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            2025 Taraftarium24. Tum haklari saklidir. | Canli mac izle
            platformu
          </p>
        </div>
      </footer>
    </div>
  );
}

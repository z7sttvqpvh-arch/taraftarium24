import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calendar, Search, Filter } from "lucide-react";
import {
  blogArticles,
  categories,
  searchBlogArticles,
  getBlogArticlesByCategory,
} from "@/lib/blogData";

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tümü");

  // Kategori filtrelemesi ve arama kombinasyonu
  const filteredArticles = useMemo(() => {
    let result = getBlogArticlesByCategory(selectedCategory);

    if (searchTerm.trim()) {
      const searchResults = searchBlogArticles(searchTerm);
      result = result.filter((article) =>
        searchResults.some((search) => search.id === article.id)
      );
    }

    return result;
  }, [selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">T24</span>
            </div>
            <h1 className="text-2xl font-bold text-primary hidden sm:block">
              Taraftarium24
            </h1>
          </a>
          <div className="hidden md:flex gap-6">
            <a href="/#matches" className="hover:text-primary transition">
              Maçlar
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
      <section className="bg-gradient-to-b from-card to-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-primary">
              Taraftarium24 Blog
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8">
              Canlı maç izleme rehberleri, spor haberleri ve teknik ipuçları.
              Taraftarium24 hakkında bilmeniz gereken her şey.
            </p>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Makale ara..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setSelectedCategory("Tümü");
                }}
                className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Sidebar - Kategoriler */}
            <div className="lg:col-span-1">
              <Card className="bg-card border-border p-4 md:p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <Filter className="w-5 h-5 text-primary" />
                  <h3 className="text-lg md:text-xl font-bold text-primary">
                    Kategoriler
                  </h3>
                </div>

                <div className="space-y-2">
                  {["Tümü", ...categories].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setSearchTerm("");
                      }}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
                        selectedCategory === cat
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "hover:bg-primary/10 text-muted-foreground hover:text-primary"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Kategori İstatistikleri */}
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-3">
                    Toplam Makaleler
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    {blogArticles.length}
                  </p>
                </div>
              </Card>
            </div>

            {/* Main Content - Blog Articles */}
            <div className="lg:col-span-3">
              {/* Sonuç Bilgisi */}
              <div className="mb-6">
                <p className="text-sm text-muted-foreground">
                  {searchTerm
                    ? `"${searchTerm}" için ${filteredArticles.length} sonuç bulundu`
                    : `${selectedCategory} kategorisinde ${filteredArticles.length} makale`}
                </p>
              </div>

              {filteredArticles.length > 0 ? (
                <div className="space-y-6">
                  {filteredArticles.map((article) => (
                    <Card
                      key={article.id}
                      className="bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden group cursor-pointer"
                    >
                      <div className="flex flex-col md:flex-row">
                        {/* Resim */}
                        <div className="w-full md:w-1/3 h-48 md:h-auto overflow-hidden bg-muted">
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

                        {/* İçerik */}
                        <div className="p-4 md:p-6 md:w-2/3 flex flex-col justify-between">
                          <div>
                            {/* Kategori ve Tarih */}
                            <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3">
                              <span className="text-xs font-semibold text-primary bg-primary/20 px-3 py-1 rounded-full">
                                {article.category}
                              </span>
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(article.date).toLocaleDateString(
                                  "tr-TR"
                                )}
                              </span>
                            </div>

                            {/* Başlık */}
                            <a href={`/article/${article.slug}`}>
                              <h2 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-primary group-hover:text-primary/80 transition line-clamp-2">
                                {article.title}
                              </h2>
                            </a>

                            {/* Özet */}
                            <p className="text-sm md:text-base text-muted-foreground mb-3 md:mb-4 line-clamp-2">
                              {article.excerpt}
                            </p>

                            {/* Anahtar Kelimeler */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {article.keywords.slice(0, 3).map((keyword) => (
                                <span
                                  key={keyword}
                                  className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded"
                                >
                                  #{keyword}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Alt Bilgiler ve Buton */}
                          <div className="flex items-center justify-between pt-4 border-t border-border">
                            <span className="text-xs md:text-sm text-muted-foreground">
                              {article.readTime} okuma
                            </span>
                            <a href={`/article/${article.slug}`}>
                              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm md:text-base">
                                Oku <ArrowRight className="ml-2 w-4 h-4" />
                              </Button>
                            </a>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-card border-border p-8 md:p-12 text-center">
                  <p className="text-muted-foreground text-base md:text-lg mb-4">
                    Aramanıza uygun makale bulunamadı.
                  </p>
                  <Button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("Tümü");
                    }}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Tüm Makaleleri Gör
                  </Button>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* İstatistikler Bölümü */}
      <section className="bg-card border-t border-border py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {blogArticles.length}
              </p>
              <p className="text-sm md:text-base text-muted-foreground">
                Toplam Makale
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {categories.length}
              </p>
              <p className="text-sm md:text-base text-muted-foreground">
                Kategori
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                20K+
              </p>
              <p className="text-sm md:text-base text-muted-foreground">
                Toplam Kelime
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                SEO
              </p>
              <p className="text-sm md:text-base text-muted-foreground">
                Optimized
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 md:py-12">
        <div className="container mx-auto px-4 text-center text-xs md:text-sm text-muted-foreground">
          <p>
            2025 Taraftarium24. Tüm hakları saklıdır. | Canlı maç izle
            platformu
          </p>
        </div>
      </footer>
    </div>
  );
}

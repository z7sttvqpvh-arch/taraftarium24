import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Share2,
  Heart,
  MessageCircle,
} from "lucide-react";
import {
  blogArticles,
  getBlogArticleBySlug,
  getRelatedArticles,
} from "@/lib/blogData";
import { useState } from "react";

/**
 * ArticleDetail Component
 * 
 * Displays full article content with:
 * - Author profile
 * - Article metadata
 * - Social sharing buttons
 * - Comments section
 * - Related articles
 * - Newsletter signup
 */
export default function ArticleDetail() {
  const [, params] = useRoute("/article/:slug");
  const [liked, setLiked] = useState(false);
  const [email, setEmail] = useState("");

  const article = getBlogArticleBySlug(params?.slug || "");
  const relatedArticles = article ? getRelatedArticles(article.id, 3) : [];

  if (!article) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Makale Bulunamadı</h1>
          <p className="text-muted-foreground mb-6">
            Aradığınız makale mevcut değil.
          </p>
          <a href="/blog">
            <Button className="bg-primary hover:bg-primary/90">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Blog'a Dön
            </Button>
          </a>
        </div>
      </div>
    );
  }

  const shareOnTwitter = () => {
    const text = `${article.title} - ${window.location.href}`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const shareOnFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`,
      "_blank"
    );
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Bağlantı kopyalandı!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">LOGO</span>
            </div>
            <h1 className="text-2xl font-bold text-primary hidden sm:block">
              Taraftarium24
            </h1>
          </a>
          <a href="/blog">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Blog'a Dön
            </Button>
          </a>
        </div>
      </nav>

      {/* Article Header */}
      <section className="bg-gradient-to-b from-card to-background py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-6">
            <span className="text-sm font-semibold text-primary bg-primary/20 px-3 py-1 rounded-full">
              {article.category}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-primary">
            {article.title}
          </h1>

          <p className="text-base md:text-lg text-muted-foreground mb-6">
            {article.excerpt}
          </p>

          {/* Article Meta */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-muted-foreground border-t border-border pt-6">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(article.date).toLocaleDateString("tr-TR")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-background py-6 md:py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-96 object-cover rounded-lg"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=630&fit=crop";
            }}
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="py-8 md:py-12 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose prose-invert max-w-none mb-8">
            <div className="text-base md:text-lg text-foreground leading-relaxed whitespace-pre-wrap">
              {article.content}
            </div>
          </div>

          {/* Keywords */}
          <div className="mb-8 pb-8 border-b border-border">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">
              Anahtar Kelimeler
            </h3>
            <div className="flex flex-wrap gap-2">
              {article.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full"
                >
                  #{keyword}
                </span>
              ))}
            </div>
          </div>

          {/* Social Sharing */}
          <div className="mb-8 pb-8 border-b border-border">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4">
              Paylaş
            </h3>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={shareOnTwitter}
                className="bg-[#1DA1F2] hover:bg-[#1a91da] text-white"
              >
                <Share2 className="mr-2 w-4 h-4" />
                Twitter
              </Button>
              <Button
                onClick={shareOnFacebook}
                className="bg-[#4267B2] hover:bg-[#365899] text-white"
              >
                <Share2 className="mr-2 w-4 h-4" />
                Facebook
              </Button>
              <Button
                onClick={copyLink}
                className="bg-primary hover:bg-primary/90"
              >
                <Share2 className="mr-2 w-4 h-4" />
                Bağlantıyı Kopyala
              </Button>
              <Button
                onClick={() => setLiked(!liked)}
                variant="outline"
                className={liked ? "border-primary text-primary" : ""}
              >
                <Heart
                  className={`mr-2 w-4 h-4 ${liked ? "fill-current" : ""}`}
                />
                {liked ? "Beğendim" : "Beğen"}
              </Button>
            </div>
          </div>

          {/* Author Profile */}
          <div className="mb-8 pb-8 border-b border-border">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4">
              Yazar Hakkında
            </h3>
            <Card className="bg-card border-border p-4 md:p-6 flex gap-4">
              {article.authorImage && (
                <img
                  src={article.authorImage}
                  alt={article.author}
                  className="w-16 h-16 rounded-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
              <div>
                <h4 className="font-semibold text-primary mb-1">
                  {article.author}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {article.authorBio ||
                    "Taraftarium24 blog yazarı. Spor ve teknoloji hakkında yazılar yazan yazar."}
                </p>
              </div>
            </Card>
          </div>

          {/* Newsletter Signup */}
          <div className="mb-8 pb-8 border-b border-border">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4">
              Newsletter'a Abone Olun
            </h3>
            <Card className="bg-card border-border p-4 md:p-6">
              <p className="text-sm text-muted-foreground mb-4">
                En son blog makalelerini ve spor haberlerini e-postanıza alın.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="E-posta adresiniz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                />
                <Button className="bg-primary hover:bg-primary/90">
                  Abone Ol
                </Button>
              </div>
            </Card>
          </div>

          {/* Comments Section */}
          <div className="mb-8 pb-8 border-b border-border">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4">
              Yorumlar
            </h3>
            <Card className="bg-card border-border p-4 md:p-6 text-center">
              <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">
                Yorum sistemi yakında eklenecektir.
              </p>
            </Card>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div>
              <h3 className="text-lg md:text-2xl font-bold mb-6 text-primary">
                İlgili Makaleler
              </h3>
              <div className="space-y-4">
                {relatedArticles.map((relArticle) => (
                  <a
                    key={relArticle.id}
                    href={`/article/${relArticle.slug}`}
                    className="block"
                  >
                    <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 p-4 md:p-6">
                      <h4 className="font-semibold text-primary mb-2 hover:text-primary/80 transition">
                        {relArticle.title}
                      </h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {relArticle.excerpt}
                      </p>
                      <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>
                          {new Date(relArticle.date).toLocaleDateString(
                            "tr-TR"
                          )}
                        </span>
                        <span className="ml-auto">{relArticle.readTime}</span>
                      </div>
                    </Card>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 md:py-12">
        <div className="container mx-auto px-4 text-center text-xs md:text-sm text-muted-foreground">
          <p>2025 Taraftarium24. Tüm hakları saklıdır. | Blog platformu</p>
        </div>
      </footer>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { getRecentPosts } from "@/lib/blog";

export default async function Home() {
  const posts = await getRecentPosts(4);

  return (
    <>
      {/* Hero — Editorial style */}
      <section style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: "var(--cream)",
      }}>
        {/* Left side — Text */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "6rem 4rem 6rem 3rem",
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "2rem",
          }}>
            <div style={{
              width: "40px",
              height: "3px",
              background: "var(--accent)",
              borderRadius: "2px",
            }} />
            <span style={{
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--stone-dark)",
              fontWeight: 500,
            }}>
              Journal & Wanderings
            </span>
          </div>

          <h1 style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "clamp(3rem, 5vw, 4.5rem)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: "var(--ink)",
            marginBottom: "1.5rem",
          }}>
            Living<br />
            <span style={{ color: "var(--accent)" }}>slowly,</span><br />
            noticing more.
          </h1>

          <p style={{
            fontSize: "1.125rem",
            lineHeight: 1.8,
            color: "var(--ink-light)",
            maxWidth: "26rem",
            marginBottom: "2.5rem",
          }}>
            I write about the places I wander, the things I lose, and what stays with me when I return.
          </p>

          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <Link href="/journal" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.875rem 1.75rem",
              background: "var(--ink)",
              color: "var(--cream)",
              textDecoration: "none",
              borderRadius: "100px",
              fontSize: "0.9375rem",
              fontWeight: 500,
              transition: "transform 0.2s, box-shadow 0.2s",
            }}>
              Read the journal
              <span style={{ fontSize: "1.1rem" }}>→</span>
            </Link>
            <Link href="/about" style={{
              fontSize: "0.9375rem",
              color: "var(--ink-light)",
              textDecoration: "none",
              padding: "0.875rem 1rem",
            }}>
              About me
            </Link>
          </div>
        </div>

        {/* Right side — Image collage */}
        <div style={{
          position: "relative",
          background: "linear-gradient(135deg, var(--cream-dark) 0%, var(--sand) 100%)",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute",
            top: "10%",
            right: "10%",
            width: "70%",
            aspectRatio: "4/5",
            borderRadius: "1rem",
            overflow: "hidden",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)",
          }}>
            <Image
              src="/images/mustang/IMG_4989.jpg"
              alt="Mustang, Nepal"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
          <div style={{
            position: "absolute",
            bottom: "15%",
            left: "5%",
            width: "45%",
            aspectRatio: "1",
            borderRadius: "1rem",
            overflow: "hidden",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.2)",
            border: "4px solid white",
          }}>
            <Image
              src="/images/mustang/profile.jpg"
              alt="Anjali"
              fill
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          </div>
          {/* Floating accent */}
          <div style={{
            position: "absolute",
            top: "5%",
            left: "15%",
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "var(--accent)",
            opacity: 0.8,
          }} className="animate-float" />
          <div style={{
            position: "absolute",
            bottom: "8%",
            right: "8%",
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            background: "var(--sage)",
            opacity: 0.7,
          }} className="animate-float" />
        </div>
      </section>

      {/* Mobile Hero Override */}
      <style>{`
        @media (max-width: 768px) {
          section:first-of-type {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          section:first-of-type > div:first-child {
            padding: 8rem 1.5rem 3rem !important;
            order: 2;
          }
          section:first-of-type > div:last-child {
            height: 50vh;
            order: 1;
          }
        }
      `}</style>

      {/* Featured */}
      <section style={{
        padding: "6rem 1.5rem",
        background: "white",
      }}>
        <div style={{ maxWidth: "var(--max-w)", margin: "0 auto" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "2rem",
          }}>
            <p style={{
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontWeight: 600,
            }}>
              Latest Story
            </p>
            <Link href="/journal" className="link-arrow" style={{ fontSize: "0.8125rem" }}>
              View all →
            </Link>
          </div>

          <Link href="/journal/mustang-and-the-lost-footage" style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "3rem",
            textDecoration: "none",
            color: "inherit",
            alignItems: "center",
          }}>
            <div style={{
              borderRadius: "0.75rem",
              overflow: "hidden",
              aspectRatio: "16/10",
            }}>
              <Image
                src="/images/mustang/IMG_4989.jpg"
                alt="Mustang"
                width={800}
                height={500}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div>
              <p style={{
                fontSize: "0.75rem",
                color: "var(--stone-dark)",
                marginBottom: "0.75rem",
                fontFamily: "var(--font-geist-mono), monospace",
              }}>
                April 2026 · 8 min read
              </p>
              <h2 style={{
                fontFamily: "var(--font-lora), Georgia, serif",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 400,
                lineHeight: 1.3,
                color: "var(--ink)",
                marginBottom: "1rem",
              }}>
                Mustang and the Lost Footage
              </h2>
              <p style={{
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "var(--ink-light)",
                marginBottom: "1.5rem",
              }}>
                I lost 80% of the clips I loved most. What I didn&apos;t expect was what that loss would teach me about presence.
              </p>
              <span className="link-arrow">Read the story →</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Recent Posts */}
      {posts.length > 0 && (
        <section style={{
          padding: "5rem 1.5rem",
          background: "var(--cream)",
        }}>
          <div style={{ maxWidth: "var(--max-w)", margin: "0 auto" }}>
            <p style={{
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--stone-dark)",
              fontWeight: 500,
              marginBottom: "2rem",
            }}>
              From the Journal
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {posts.map((post, i) => (
                <Link
                  key={post.slug}
                  href={`/journal/${post.slug}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    padding: "1.5rem 0",
                    textDecoration: "none",
                    borderBottom: i < posts.length - 1 ? "1px solid var(--sand)" : "none",
                    transition: "padding-left 0.2s ease",
                  }}
                  className="post-row"
                >
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontSize: "1.125rem",
                      fontWeight: 500,
                      color: "var(--ink)",
                      marginBottom: "0.25rem",
                    }}>
                      {post.title}
                    </h3>
                    <p style={{
                      fontSize: "0.9375rem",
                      color: "var(--stone-dark)",
                    }}>
                      {post.description}
                    </p>
                  </div>
                  <span style={{
                    fontSize: "0.75rem",
                    color: "var(--stone)",
                    fontFamily: "var(--font-geist-mono), monospace",
                    marginLeft: "2rem",
                  }}>
                    {post.date}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Teaser */}
      <section style={{
        padding: "6rem 1.5rem",
        background: "linear-gradient(180deg, white 0%, var(--cream) 100%)",
      }}>
        <div style={{
          maxWidth: "var(--max-w)",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: "3rem",
        }}>
          <div style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            overflow: "hidden",
            flexShrink: 0,
            border: "3px solid var(--accent)",
            padding: "3px",
            background: "white",
          }}>
            <div style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              overflow: "hidden",
            }}>
              <Image
                src="/images/mustang/profile.jpg"
                alt="Anjali"
                width={120}
                height={120}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
          </div>
          <div>
            <p style={{
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}>
              About
            </p>
            <h2 style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "1.75rem",
              fontWeight: 400,
              color: "var(--ink)",
              marginBottom: "0.75rem",
            }}>
              Hi, I&apos;m Anjali
            </h2>
            <p style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "var(--ink-light)",
              marginBottom: "1rem",
            }}>
              Software developer by day, wanderer by heart. This journal is where I slow down enough to notice — the mountains, the moments, and everything in between.
            </p>
            <Link href="/about" className="link-arrow">
              More about me →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

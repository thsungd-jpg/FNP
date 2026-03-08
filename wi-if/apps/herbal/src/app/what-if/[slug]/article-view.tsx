"use client";

import { motion } from "framer-motion";
import { Badge, Card, CardContent } from "@wi-if/ui";
import DOMPurify from "isomorphic-dompurify";
import type { WhatIfArticle, Source } from "@wi-if/types";

type ArticlePreview = Omit<WhatIfArticle, "id" | "created_at" | "updated_at">;

interface WhatIfArticleViewProps {
  article: ArticlePreview;
  related: ArticlePreview[];
}

/** Simple markdown-like renderer for article body (handles ## headings, **, -, and paragraphs) */
function renderBody(body: string) {
  const lines = body.split("\n");
  const elements: React.ReactNode[] = [];
  let listBuffer: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul key={key++} className="my-3 ml-6 list-disc space-y-1 text-foreground/80">
          {listBuffer.map((li, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: inlineMd(li) }} />
          ))}
        </ul>
      );
      listBuffer = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushList();
      continue;
    }

    if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h2 key={key++} className="mt-8 mb-3 font-heading text-xl font-semibold text-foreground">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("- ")) {
      listBuffer.push(line.slice(2));
    } else {
      flushList();
      elements.push(
        <p key={key++} className="my-3 leading-relaxed text-foreground/80" dangerouslySetInnerHTML={{ __html: inlineMd(line) }} />
      );
    }
  }
  flushList();
  return elements;
}

/** Handle bold (**) and italic (*) inline markdown — sanitized against XSS */
function inlineMd(text: string): string {
  const raw = text
    .replace(/\*\*(.+?)\*\*/g, "<strong class='font-semibold text-foreground'>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
  return DOMPurify.sanitize(raw, { ALLOWED_TAGS: ["strong", "em"], ALLOWED_ATTR: ["class"] });
}

function SourceCitation({ source, index }: { source: Source; index: number }) {
  return (
    <li className="text-sm text-muted-foreground">
      <span className="font-medium text-foreground">[{index + 1}]</span>{" "}
      {source.author && <>{source.author}. </>}
      &ldquo;{source.title}&rdquo;
      {source.journal && (
        <>, <em>{source.journal}</em></>
      )}
      {source.year && <> ({source.year})</>}
      {source.doi && (
        <>
          {" "}
          <a
            href={`https://doi.org/${source.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            DOI
          </a>
        </>
      )}
    </li>
  );
}

export function WhatIfArticleView({ article, related }: WhatIfArticleViewProps) {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Back link */}
        <a
          href="/what-if"
          className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Back to What If Explorer
        </a>

        {/* Prompt */}
        <p className="mt-4 font-heading text-lg italic text-muted-foreground">
          {article.prompt}
        </p>

        {/* Title */}
        <h1 className="mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
          {article.title}
        </h1>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="capitalize">
              {tag.replace(/-/g, " ")}
            </Badge>
          ))}
        </div>

        {/* Divider */}
        <hr className="my-8 border-border" />

        {/* Article body */}
        <article className="prose-custom">{renderBody(article.body)}</article>

        {/* Disclaimer */}
        <div className="mt-10 rounded-lg border border-border bg-muted/50 p-4">
          <p className="text-xs text-muted-foreground">
            <strong>Educational Disclaimer:</strong> This article is for
            informational and exploratory purposes only. It is not medical
            advice. Always consult a qualified healthcare professional before
            making changes to your health regimen. The hypotheses presented
            reflect ongoing scientific inquiry and traditional knowledge, not
            established medical consensus.
          </p>
        </div>

        {/* Sources */}
        {article.sources.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">
              Sources
            </h2>
            <ol className="space-y-2">
              {article.sources.map((source, i) => (
                <SourceCitation key={i} source={source} index={i} />
              ))}
            </ol>
          </section>
        )}

        {/* Related articles */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 font-heading text-lg font-semibold text-foreground">
              Related Explorations
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <a key={r.slug} href={`/what-if/${r.slug}`} className="group">
                  <Card className="transition-all hover:shadow-md hover:-translate-y-0.5">
                    <CardContent className="p-4">
                      <p className="text-xs italic text-muted-foreground line-clamp-2">
                        {r.prompt}
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {r.title}
                      </p>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </section>
        )}
      </motion.div>
    </main>
  );
}

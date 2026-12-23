import Link from "next/link";
import { getDictionary } from "@/i18n/t";
import { buildPageMetadata } from "@/seo/metadata";
import styles from "./threshold.module.scss";

const GUIDE_PATH = "/resources/threshold-training";
const CALENDLY_URL = "https://calendly.com/milanendurancelab/30min";

export async function generateMetadata({ params }) {
  params = await params;
  const locale = params.locale === "sr" ? "sr" : "en";
  const guide = getDictionary(locale).thresholdGuide;
  const metadata = buildPageMetadata({
    locale,
    path: GUIDE_PATH,
    title: guide.seoTitle,
    description: guide.seoDescription
  });

  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article" }
  };
}

function GuideList({ items }) {
  return (
    <ul className={styles.list}>
      {items.map(({ label, body }) => (
        <li key={label}><strong>{label}</strong> {body}</li>
      ))}
    </ul>
  );
}

export default async function ThresholdGuidePage({ params }) {
  params = await params;
  const locale = params.locale === "sr" ? "sr" : "en";
  const dict = getDictionary(locale);
  const guide = dict.thresholdGuide;

  return (
    <article className={`section section--narrow ${styles.guide}`} lang={locale}>
      <div className="container">
        <header className={styles.header}>
          <Link className="inline-link" href={`/${locale}/resources`}>{guide.backLabel}</Link>
          <p className="eyebrow">{dict.resources.title}</p>
          <h1>{guide.title}</h1>
          <p className="lead">{guide.intro}</p>
        </header>

        <div className={`card ${styles.takeaway}`}>
          <h2>{guide.takeawayTitle}</h2>
          <p>{guide.takeaway}</p>
        </div>

        <div className={styles.sections}>
          {guide.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items && <GuideList items={section.items} />}
              {section.groups && (
                <div className="card-grid">
                  {section.groups.map((group) => (
                    <div className="card" key={group.title}>
                      <h3>{group.title}</h3>
                      <GuideList items={group.items} />
                      <p className={styles.note}>{group.note}</p>
                    </div>
                  ))}
                </div>
              )}
              {section.closing && <p className={styles.closing}>{section.closing}</p>}
            </section>
          ))}

          <section aria-labelledby="research-references">
            <h2 id="research-references">{guide.referencesTitle}</h2>
            <ol className={styles.references}>
              {guide.references.map((reference) => (
                <li key={reference.url}>
                  <a className="inline-link" href={reference.url} lang="en">{reference.label}</a>
                  <span lang="en"> {reference.journal}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={`card ${styles.cta}`} aria-labelledby="threshold-cta">
            <h2 id="threshold-cta">{guide.ctaTitle}</h2>
            <p>{guide.ctaBody}</p>
            <a className="btn btn--primary" href={CALENDLY_URL} target="_blank" rel="noreferrer">
              {guide.ctaLabel}
            </a>
          </section>
        </div>
      </div>
    </article>
  );
}

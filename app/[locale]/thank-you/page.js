import Link from "next/link";
import { getDictionary } from "@/i18n/t";
import { buildPageMetadata, seoContent } from "@/seo/metadata";

export async function generateMetadata({ params }) {
  params = await params;
  const locale = params.locale === "sr" ? "sr" : "en";
  const content = seoContent[locale].thankYou;

  return buildPageMetadata({
    locale,
    path: "/thank-you",
    title: content.title,
    description: content.description,
    index: false
  });
}

export default async function ThankYouPage({ params }) {
  params = await params;
  const dict = getDictionary(params.locale);

  return (
    <section className="section section--narrow">
      <div className="container">
        <div className="card thank-you-card">
          <h1>{dict.thankYou.title}</h1>
          <p>{dict.thankYou.body}</p>
          <div className="hero__actions">
            <Link className="btn btn--primary" href={`/${params.locale}`}>
              {dict.thankYou.backHome}
            </Link>
            <Link className="btn btn--secondary" href={`/${params.locale}/contact`}>
              {dict.thankYou.backContact}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

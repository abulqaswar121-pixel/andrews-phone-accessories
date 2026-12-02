import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  FAQS,
  GREETING,
  WhatsAppIcon,
  useScrollReveal,
  whatsappLink,
} from "@/components/StorefrontUI";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: () => ({
    meta: [{ title: "FAQs | Andrews Phone Accessories Eldoret" }],
  }),
});

function FaqPage() {
  useScrollReveal("faq");

  return (
    <>
      <section className="page-hero">
        <div className="site-container">
          <span className="eyebrow">Good to know</span>
          <h1 className="page-hero__title">Questions, answered</h1>
          <p className="page-hero__lead">
            Everything customers ask before placing their first WhatsApp order or visiting Shop No.
            48.
          </p>
        </div>
      </section>

      <section className="section-band section-pad" aria-labelledby="faq-list-heading">
        <div className="site-container">
          <h2 className="sr-only" id="faq-list-heading">
            Frequently asked questions
          </h2>

          <div className="faq-list reveal">
            {FAQS.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>
                  {faq.question}
                  <span className="faq-item__icon" aria-hidden="true">
                    <Plus />
                  </span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="cta-banner reveal">
            <div>
              <h3>Still have a question?</h3>
              <p>Message us directly on WhatsApp and we'll get right back to you.</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Button asChild className="btn btn-whatsapp">
                <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
              </Button>
              <Button asChild className="btn btn-gold-outline">
                <Link to="/products">Browse Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

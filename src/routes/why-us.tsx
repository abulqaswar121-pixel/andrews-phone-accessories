import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bike, CheckCircle2, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  BENEFITS,
  GREETING,
  WhatsAppIcon,
  useScrollReveal,
  whatsappLink,
} from "@/components/StorefrontUI";

export const Route = createFileRoute("/why-us")({
  component: WhyUsPage,
  head: () => ({
    meta: [{ title: "Why Shop With Us | Andrews Phone Accessories Eldoret" }],
  }),
});

const PROMISES = [
  {
    icon: ShieldCheck,
    title: "Tested in front of you",
    text: "Pick up at Shop No. 48 and test chargers, cables, and speakers on the spot before leaving.",
  },
  {
    icon: Bike,
    title: "Quick Eldoret Town delivery",
    text: "Need it delivered to Pipe Line, Kimumu, Elgon View, or Town Centre? Message your area and we send it fast.",
  },
  {
    icon: CheckCircle2,
    title: "Honest device matching",
    text: "Not sure if your phone uses Type-C, Micro-USB, or Lightning? Tell us your phone model and we pick the exact match.",
  },
];

function WhyUsPage() {
  useScrollReveal("why-us");

  return (
    <>
      <section className="page-hero">
        <div className="site-container">
          <span className="eyebrow">Why Andrews</span>
          <h1 className="page-hero__title">Why shop with us</h1>
          <p className="page-hero__lead">
            A local Eldoret shop run like the good ones — honest prices, tested stock, and quick
            WhatsApp replies.
          </p>
        </div>
      </section>

      <section className="section-band section-pad" aria-labelledby="benefits-heading">
        <div className="site-container">
          <h2 className="sr-only" id="benefits-heading">
            Store benefits
          </h2>
          <div className="benefit-grid">
            {BENEFITS.map((benefit, index) => (
              <article
                className="benefit-card reveal"
                style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                key={benefit.title}
              >
                <span className="benefit-card__icon">
                  <benefit.icon aria-hidden="true" />
                </span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>

          <div className="section-head reveal" style={{ marginTop: "3.5rem" }}>
            <span className="eyebrow">Our commitment</span>
            <h2 className="section-title section-title--gold">Built around Eldoret customers</h2>
          </div>

          <div className="promise-grid">
            {PROMISES.map((promise, index) => (
              <article
                className="benefit-card reveal"
                style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                key={promise.title}
              >
                <span className="benefit-card__icon">
                  <promise.icon aria-hidden="true" />
                </span>
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </article>
            ))}
          </div>

          <div className="cta-banner reveal">
            <div>
              <h3>Ready to pick your accessories?</h3>
              <p>Browse our full range of covers, chargers, power banks and audio gear.</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Button asChild className="btn btn-royal">
                <Link to="/products">
                  Browse Products <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild className="btn btn-whatsapp">
                <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

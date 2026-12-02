import { createFileRoute } from "@tanstack/react-router";
import { Bike, Clock3, MapPin, Navigation } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  ASK_MESSAGE,
  DELIVERY_AREAS,
  MAPS_URL,
  STORE_ADDRESS,
  WhatsAppIcon,
  useOpenStatus,
  useScrollReveal,
  whatsappLink,
} from "@/components/StorefrontUI";

export const Route = createFileRoute("/visit")({
  component: VisitPage,
  head: () => ({
    meta: [{ title: "Visit Shop No. 48 | Andrews Phone Accessories Eldoret" }],
  }),
});

function VisitPage() {
  const openStatus = useOpenStatus();
  useScrollReveal("visit");

  return (
    <>
      <section className="page-hero">
        <div className="site-container">
          <span className="eyebrow">Come say hello</span>
          <h1 className="page-hero__title">Visit us in Eldoret</h1>
          <p className="page-hero__lead">
            Walk into Shop No. 48, Eldoret Town or message us — we answer fast and deliver across
            town.
          </p>
        </div>
      </section>

      <section className="section-band section-pad" aria-labelledby="visit-details-heading">
        <div className="site-container">
          <h2 className="sr-only" id="visit-details-heading">
            Shop location and hours
          </h2>

          <div className="visit-layout reveal">
            <div className="visit-card">
              <div className="visit-row">
                <span className="visit-row__icon">
                  <MapPin aria-hidden="true" />
                </span>
                <div>
                  <h3>Address</h3>
                  <p>{STORE_ADDRESS}</p>
                </div>
              </div>
              <div className="visit-row">
                <span className="visit-row__icon">
                  <Clock3 aria-hidden="true" />
                </span>
                <div>
                  <h3>Opening hours</h3>
                  <p>
                    Mon – Sat: 8:00 AM – 8:00 PM
                    <br />
                    Sun: 10:00 AM – 6:00 PM
                  </p>
                  <span
                    className={`open-badge${
                      openStatus === null
                        ? ""
                        : openStatus.isOpen
                          ? " open-badge--open"
                          : " open-badge--closed"
                    }`}
                  >
                    {openStatus?.label ?? "Mon – Sat 8:00 AM – 8:00 PM · Sun 10:00 AM – 6:00 PM"}
                  </span>
                </div>
              </div>
              <div className="visit-actions">
                <Button asChild className="btn btn-gold-outline">
                  <a href={MAPS_URL} target="_blank" rel="noreferrer">
                    <Navigation aria-hidden="true" /> Get Directions
                  </a>
                </Button>
                <Button asChild className="btn btn-whatsapp">
                  <a href={whatsappLink(ASK_MESSAGE)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon /> Ask on WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            <div
              className="map-graphic"
              role="img"
              aria-label="Stylised map showing Shop No. 48 in Eldoret Town"
            >
              <span className="map-label map-label--top">ELDORET TOWN</span>
              <span className="map-label map-label--bottom">SHOP 48</span>
              <svg viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true">
                <path className="map-road" d="M-30 260 C120 245 170 140 300 150 S480 240 680 78" />
                <path
                  className="map-road map-road--edge"
                  d="M-30 260 C120 245 170 140 300 150 S480 240 680 78"
                />
                <path className="map-road" d="M145 -30 C180 90 215 145 305 150 S390 265 420 390" />
                <path
                  className="map-road map-road--edge"
                  d="M145 -30 C180 90 215 145 305 150 S390 265 420 390"
                />
                <path className="map-road" d="M-20 80 C155 125 280 60 410 80 S570 150 670 195" />
                <path
                  className="map-road map-road--edge"
                  d="M-20 80 C155 125 280 60 410 80 S570 150 670 195"
                />
              </svg>
              <div className="map-place">
                <MapPin aria-hidden="true" />
                <strong>SHOP NO. 48</strong>
                <span>ELDORET TOWN</span>
              </div>
            </div>
          </div>

          <div className="delivery-box reveal">
            <div className="delivery-box__head">
              <Bike aria-hidden="true" />
              <div>
                <h3>Eldoret delivery areas</h3>
                <p>Quick town delivery right from Shop No. 48</p>
              </div>
            </div>
            <div className="delivery-chips">
              {DELIVERY_AREAS.map((area) => (
                <span key={area} className="delivery-chip">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

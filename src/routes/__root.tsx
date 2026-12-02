import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Andrews Phone Accessories | Eldoret Town, Shop No. 48" },
      {
        name: "description",
        content:
          "Shop original phone covers (Ksh 500), 9H screen protectors (Ksh 300), fast chargers (Ksh 800), power banks (Ksh 2,500), earphones & speakers at Shop No. 48, Eldoret Town. Same-day delivery — order on WhatsApp: 0733425404.",
      },
      { name: "author", content: "Najeeb Digital Hub" },
      { name: "theme-color", content: "#05060b" },
      { itemProp: "name", content: "Andrews Phone Accessories — Shop No. 48, Eldoret Town" },
      {
        itemProp: "description",
        content:
          "Original phone covers, fast chargers, power banks, earphones & Bluetooth speakers from Ksh 300. Same-day Eldoret delivery — order on WhatsApp: 0733425404.",
      },
      { itemProp: "image", content: "/images/og-preview.jpg" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_KE" },
      { property: "og:site_name", content: "Andrews Phone Accessories" },
      { property: "og:url", content: "/" },
      {
        property: "og:title",
        content: "Andrews Phone Accessories — Shop No. 48, Eldoret Town",
      },
      {
        property: "og:description",
        content:
          "Original phone covers, 9H screen protectors, fast chargers, power banks, earphones & speakers from Ksh 300. Same-day Eldoret delivery — tap to order on WhatsApp: 0733425404.",
      },
      { property: "og:image", content: "/images/og-preview.jpg" },
      { property: "og:image:secure_url", content: "/images/og-preview.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Andrews Phone Accessories in Eldoret Town, Shop No. 48 — Covers, Fast Chargers, Power Banks & Audio. WhatsApp 0733425404.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Andrews Phone Accessories — Shop No. 48, Eldoret Town",
      },
      {
        name: "twitter:description",
        content:
          "Original phone covers, fast chargers, power banks & speakers from Ksh 300 in Eldoret. Same-day delivery — order on WhatsApp: 0733425404.",
      },
      { name: "twitter:image", content: "/images/og-preview.jpg" },
      {
        name: "twitter:image:alt",
        content:
          "Andrews Phone Accessories in Eldoret Town, Shop No. 48 — Covers, Fast Chargers, Power Banks & Audio.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/logo.png" },
      { rel: "canonical", href: "/" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}

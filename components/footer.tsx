import { site } from "@/lib/site";
import { Tagline, Wordmark } from "./brand";

export function Footer() {
  return (
    <footer className="bg-wine text-cream">
      <div className="wrap flex flex-col gap-10 pb-28 pt-16 sm:flex-row sm:items-end sm:justify-between lg:py-16">
        <div className="text-khaki">
          <Wordmark className="h-auto w-72" />
          <Tagline className="mt-3 h-auto w-72" />
        </div>
        <p className="leading-relaxed sm:pr-24">
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener"
            className="inline-block py-1 underline underline-offset-4 hover:text-khaki"
          >
            {site.instagram.label}
          </a>
          <br />
          {site.address.street}, {site.address.district}
          <br />
          {site.address.city}/{site.address.state}, CEP {site.address.zip}
          <br />
          WhatsApp {site.phone.label}
        </p>
      </div>
    </footer>
  );
}

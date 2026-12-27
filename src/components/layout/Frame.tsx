import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { site, navigation } from "@/config/site";
import { services } from "@/data/services";
import { Button, Container } from "@/components/ui/shared";
import { MobileNavigation } from "./MobileNavigation";
import { MainNavigation } from "./MainNavigation";
function Brand() {
  return (
    <Link href="/" className="brand">
      <span className="arch" aria-hidden="true" />
      <span>
        {site.name}
        <small>{site.subline}</small>
      </span>
    </Link>
  );
}
export function Header() {
  return (
    <header>
      <Container className="bar">
        <Brand />
        <MainNavigation />
        <Button href="/contact#enquiry">
          <CalendarDays size={17} />
          Book a Consultation
        </Button>
        <MobileNavigation />
      </Container>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Brand />
          <p>{site.tagline}</p>
        </div>
        <div>
          <h2>Quick Links</h2>
          <Link href="/estimate">Budget Estimator</Link>
          {navigation.map(([name, url]) => (
            <Link key={name} href={url}>
              {name}
            </Link>
          ))}
        </div>
        <div>
          <h2>Services</h2>
          {services.map((service) => (
            <Link key={service.slug} href={"/services/" + service.slug}>
              {service.title}
            </Link>
          ))}
        </div>
        <div>
          <h2>Contact</h2>
          <Link href="/contact#enquiry">Consultation form</Link>
          {site.email && <a href={"mailto:" + site.email}>{site.email}</a>}
          {site.phone && <a href={"tel:" + site.phone}>{site.phone}</a>}
          {site.socials.map((s) => (
            <a key={s.url} href={s.url}>
              {s.name}
            </a>
          ))}
          <Link href="/privacy">Privacy policy</Link>
          <p>{site.city} · Demo studio</p>
        </div>
      </Container>
    </footer>
  );
}

import { Button } from "@/components/ui/shared";
import { site } from "@/config/site";

export const metadata = { title: "Page not found | " + site.name };
export default function NotFound() {
  return (
    <main id="main" className="wrap placeholder">
      <p className="eyebrow">404 · Page not found</p>
      <h1>Let’s find your way back.</h1>
      <p>This address doesn’t match a page in the studio.</p>
      <div className="actions">
        <Button href="/">Back to Home</Button>
        <Button href="/projects" secondary>
          Explore Projects
        </Button>
      </div>
    </main>
  );
}

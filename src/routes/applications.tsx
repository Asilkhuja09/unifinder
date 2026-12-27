import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/unifinder/PageShell";
import { ApplicationsHub } from "@/components/unifinder/ApplicationsHub";

const title = "My Applications — UniFinder Global";
const description =
  "Track every university application in one place: status, deadlines and a checklist for each one.";

export const Route = createFileRoute("/applications")({
  staticData: { sitemap: "exclude-subtree" },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <PageShell>
      <section className="mx-auto w-full max-w-5xl px-4 py-14">
        <ApplicationsHub />
      </section>
    </PageShell>
  ),
});

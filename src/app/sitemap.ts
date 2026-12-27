import type { MetadataRoute } from "next";
import { origin } from "@/lib/metadata";
import { projects } from "@/data/projects";
import { rooms } from "@/data/rooms";
import { services } from "@/data/services";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  return [
    "/",
    "/about",
    "/projects",
    "/services",
    "/estimate",
    "/privacy",
    "/contact",
    ...projects.map((p) => "/projects/" + p.slug),
    ...services.map((s) => "/services/" + s.slug),
    ...rooms.map((r) => "/inspiration/" + r.slug),
  ].map((path) => ({ url: origin + path }));
}

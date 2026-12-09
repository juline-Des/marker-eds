import { redirect } from "next/navigation";
import { defaultComponentSlug } from "@/data/components/navigation";

export default function ComponentsIndexPage() {
  redirect(`/components/${defaultComponentSlug}`);
}
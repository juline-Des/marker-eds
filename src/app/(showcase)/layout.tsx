import { ShowcaseLayout } from "@/components/showcase/showcase-layout";
import { ShowcaseLocaleProvider } from "@/components/showcase/showcase-locale";

export default function ShowcaseRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ShowcaseLocaleProvider>
      <ShowcaseLayout>{children}</ShowcaseLayout>
    </ShowcaseLocaleProvider>
  );
}
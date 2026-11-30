import { getAudience } from "@/data/audiences";
import AudiencePage from "@/components/AudiencePage";

const audience = getAudience("shopping-center-signs");

export const metadata = {
  title: audience.metaTitle,
  description: audience.metaDescription,
  alternates: { canonical: "/shopping-center-signs" },
};

export default function Page() {
  return <AudiencePage audience={audience} />;
}

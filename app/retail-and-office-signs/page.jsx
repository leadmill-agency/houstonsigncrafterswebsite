import { getAudience } from "@/data/audiences";
import AudiencePage from "@/components/AudiencePage";

const audience = getAudience("retail-and-office-signs");

export const metadata = {
  title: audience.metaTitle,
  description: audience.metaDescription,
  alternates: { canonical: "/retail-and-office-signs" },
};

export default function Page() {
  return <AudiencePage audience={audience} />;
}

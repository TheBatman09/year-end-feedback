import Survey from "@/components/Survey";
import { survey } from "@/lib/questions";

export default function Page() {
  return <Survey survey={survey} />;
}

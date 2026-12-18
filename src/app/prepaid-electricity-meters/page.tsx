import { SolutionPage, solutionMetadata } from "@/components/solution-page";

const path = "/prepaid-electricity-meters";
export const metadata = solutionMetadata(path);

export default function Page() {
  return <SolutionPage path={path} />;
}

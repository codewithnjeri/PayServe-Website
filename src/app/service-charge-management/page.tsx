import { SolutionPage, solutionMetadata } from "@/components/solution-page";

const path = "/service-charge-management";
export const metadata = solutionMetadata(path);

export default function Page() {
  return <SolutionPage path={path} />;
}

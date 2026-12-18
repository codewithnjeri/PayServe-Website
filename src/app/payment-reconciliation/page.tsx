import { SolutionPage, solutionMetadata } from "@/components/solution-page";

const path = "/payment-reconciliation";
export const metadata = solutionMetadata(path);

export default function Page() {
  return <SolutionPage path={path} />;
}

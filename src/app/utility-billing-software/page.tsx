import { SolutionPage, solutionMetadata } from "@/components/solution-page";

const path = "/utility-billing-software";
export const metadata = solutionMetadata(path);

export default function Page() {
  return <SolutionPage path={path} />;
}

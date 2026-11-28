import ToolCategoryPage from "../components/ToolCategoryPage";
import { tools } from "../lib/catalog.mjs";

export default function RevenuePlanningCategoryPage() {
  return <ToolCategoryPage category="marketing-performance" tools={tools} />;
}

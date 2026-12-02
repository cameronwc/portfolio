import type { RouteRecord } from "vite-react-ssg";
import { Layout } from "./Layout";
import { Home } from "./pages/Home";
import { CaseStudyAIRemediation } from "./pages/CaseStudyAIRemediation";
import { Resume } from "./pages/Resume";
import { NotFound } from "./pages/NotFound";

// Pages are imported directly, not with React.lazy: a lazy page suspends
// during hydration and no longer matches its pre-rendered HTML.
export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Layout />,
    entry: "src/Layout.tsx",
    children: [
      { index: true, element: <Home />, entry: "src/pages/Home.tsx" },
      {
        path: "work/ai-remediation",
        element: <CaseStudyAIRemediation />,
        entry: "src/pages/CaseStudyAIRemediation.tsx",
      },
      { path: "resume", element: <Resume />, entry: "src/pages/Resume.tsx" },
      { path: "*", element: <NotFound />, entry: "src/pages/NotFound.tsx" },
    ],
  },
];

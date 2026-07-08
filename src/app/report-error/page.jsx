import ReportErrorPage from '../../views/ReportErrorPage'

export const metadata = {
  title: "Report Website Error | Global Academy",
  description: "Help us improve. Report any website errors, broken links, or visual layout issues you encounter on the Global Academy site.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ReportErrorPage />;
}

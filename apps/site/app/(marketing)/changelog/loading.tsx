import { LoadingPage } from "@/components/marketing/StatusPage";

// The changelog reads searchParams, so it renders per request; the rest of the site is static and has no fallback.
const ChangelogLoading = () => <LoadingPage />;

export default ChangelogLoading;

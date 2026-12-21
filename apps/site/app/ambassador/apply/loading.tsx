import { LoadingPage } from "@/components/marketing/StatusPage";

// This page reads the signed-in user's status on every request, so it needs its own fallback.
const AmbassadorApplyLoading = () => <LoadingPage />;

export default AmbassadorApplyLoading;

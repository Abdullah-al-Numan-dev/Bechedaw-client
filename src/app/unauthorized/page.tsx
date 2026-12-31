import { StatusMessage } from "@/components/shared/StatusMessage";

export default function Unauthorized() {
  return <StatusMessage title="Access denied" message="Your account doesn't have permission to view this page." />;
}
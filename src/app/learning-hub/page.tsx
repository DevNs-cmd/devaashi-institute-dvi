import { getCurrentUser } from "@/lib/auth";
import { LearningHubClient } from "@/components/LearningHubClient";

export const dynamic = "force-dynamic";

export default async function LearningHubPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; topic?: string }>;
}) {
  const user = await getCurrentUser();
  const params = await searchParams;

  return (
    <LearningHubClient
      initialSubject={params.subject}
      initialTopic={params.topic}
      isLoggedIn={Boolean(user)}
    />
  );
}

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { InstructorDashboardClient } from "@/components/InstructorDashboardClient";

export const dynamic = "force-dynamic";

export default async function InstructorPage() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "instructor" && user.role !== "admin")) {
    redirect("/login");
  }
  return <InstructorDashboardClient instructorName={user.name} />;
}

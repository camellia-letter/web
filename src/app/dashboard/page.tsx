import { Suspense } from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { DashboardContent } from "@/components/dashboard/DashboardContent";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";

export const metadata: Metadata = {
  title: '대시보드 - CamelliaLetter',
  description: '내 청첩장을 관리하고 확인하세요',
};

const DashboardPage = async () => {
  const session = await auth();

  // loading.tsx를 쓰면 화면을 먼저 보내느라 서버 리다이렉트를 할 수 없어, 로그인 확인 뒤에 Suspense를 둔다
  if (!session?.user) {
    redirect('/auth/signin');
  }

  return (
    <Suspense fallback={<DashboardSkeleton session={session} />}>
      <DashboardContent session={session} />
    </Suspense>
  );
};

export default DashboardPage;

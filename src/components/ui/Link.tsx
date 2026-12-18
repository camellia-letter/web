'use client';

// Next.js 16부터 서버 컴포넌트에서 import한 next/link는 클라이언트 참조가 아닌 서버용 래퍼 함수로 해석된다.
// 그래서 서버 컴포넌트에서 Mantine 컴포넌트에 component={Link}로 넘기면
// "Functions cannot be passed directly to Client Components" 오류로 빌드가 실패한다.
// 'use client' 모듈을 거쳐 다시 내보내면 클라이언트 참조로 직렬화되어 그대로 넘길 수 있다.
export { default as Link } from "next/link";

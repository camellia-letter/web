// vitest용 "server-only" 대체 모듈
// Next는 "server-only"를 빌드 때 직접 처리해 npm 패키지를 설치하지 않았다. vitest에서는 이 빈 모듈로 풀어
// 서버 전용 모듈을 그대로 테스트한다. 클라이언트 import 차단은 next build가 검사한다.
export {};

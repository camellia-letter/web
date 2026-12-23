import type { Metadata } from "next";
import { auth } from "@/auth";
import { LegalDocument, type LegalSection } from "@/components/legal/LegalDocument";
import { SUPPORT_EMAIL } from "@/constants/contact.constants";
import { LEGAL_EFFECTIVE_DATE, OPERATOR_NAME } from "@/constants/legal.constants";

export const metadata: Metadata = {
  title: '개인정보처리방침 - CamelliaLetter',
  description: 'CamelliaLetter가 처리하는 개인정보와 보관 기간, 이용자의 권리를 안내해요',
};

const sections: LegalSection[] = [
  {
    title: '처리하는 개인정보와 목적',
    items: [
      '회원(청첩장을 만드는 사람): Google 또는 카카오 계정의 이름, 이메일, 프로필 사진, 계정 식별값. 로그인, 본인 확인, 계정 승인, 문의 응대에 씁니다.',
      '청첩장 내용: 회원이 직접 입력한 신랑·신부와 가족의 이름, 예식 일시와 장소, 연락처, 계좌번호, 사진, 인사말. 청첩장을 만들어 하객에게 보여 주는 데 씁니다.',
      '방명록: 하객이 입력한 이름, 메시지, 삭제용 비밀번호. 비밀번호는 복원할 수 없는 형태로 바꿔 저장합니다.',
      '참석 여부(RSVP): 하객이 입력한 이름, 연락처(선택), 참석 여부, 인원, 식사 여부, 메시지, 신랑측·신부측. 회원이 하객 인원을 준비하는 데 씁니다.',
      '스냅 사진: 하객이 올린 사진 파일과 이름(선택), 그리고 올린 기기의 IP 주소. IP 주소는 한 사람이 너무 많이 올리지 못하게 막는 데만 씁니다.',
      '자동으로 생기는 정보: 로그인 상태를 유지하는 쿠키, 서버 접속 기록. 서비스 운영과 오류·부정 이용 대응에 씁니다.',
    ],
  },
  {
    title: '보관 기간과 파기',
    items: [
      '회원 정보는 탈퇴를 요청할 때까지 보관하고, 요청을 받으면 지체 없이 파기합니다.',
      '청첩장과 그에 딸린 방명록, 참석 여부, 스냅 사진 기록은 회원이 청첩장을 삭제하면 함께 삭제합니다.',
      '청첩장에 올린 사진 파일은 회원이나 하객이 삭제를 요청하면 지체 없이 파기합니다.',
      '로그인 유지 쿠키는 최대 30일 동안 유지됩니다.',
      '법령에 따라 보관해야 하는 정보가 있으면 그 기간 동안만 따로 보관합니다.',
      '전자 파일은 복구할 수 없는 방법으로 지웁니다.',
    ],
  },
  {
    title: '제3자 제공',
    paragraphs: [
      '개인정보를 다른 사람에게 제공하지 않습니다. 다만 청첩장은 회원이 공유한 주소를 아는 누구나 볼 수 있으므로, 회원이 청첩장에 입력한 정보는 하객에게 공개됩니다.',
    ],
  },
  {
    title: '처리 위탁과 국외 이전',
    paragraphs: [
      '서비스 운영을 위해 아래 업체의 서비스를 씁니다. 개인정보는 서비스를 제공하는 동안 아래 업체의 서버에 저장되거나 그 서버를 거쳐 갑니다.',
    ],
    items: [
      'Vercel Inc.(미국): 웹사이트 호스팅. 서버 위치는 대한민국 서울입니다.',
      'Cloudtype(대한민국): api 서버 운영',
      'Neon Inc.(미국): 데이터베이스 저장. [확인 필요: 데이터베이스 지역]',
      'Cloudflare, Inc.(미국): 사진 파일 저장',
      'Google LLC(미국), 카카오(대한민국): 소셜 로그인',
      '네이버클라우드(대한민국): 예식장 지도 표시. 개인정보는 보내지 않습니다.',
    ],
  },
  {
    title: '이용자의 권리',
    paragraphs: [
      `회원과 하객은 언제든지 자기 개인정보의 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. ${SUPPORT_EMAIL}로 요청하면 지체 없이 처리합니다.`,
      '하객이 남긴 방명록은 작성할 때 정한 비밀번호로 직접 지울 수 있고, 청첩장을 만든 회원도 숨기거나 지울 수 있습니다.',
    ],
  },
  {
    title: '안전성 확보 조치',
    items: [
      '모든 통신을 HTTPS로 암호화합니다.',
      '방명록 비밀번호는 복원할 수 없는 형태로 바꿔 저장합니다.',
      '참석 여부 목록 같은 관리 기능은 청첩장을 만든 회원만 볼 수 있습니다.',
      '관리 기능에 접근할 수 있는 사람을 운영자로 제한합니다.',
    ],
  },
  {
    title: '쿠키',
    paragraphs: [
      '로그인 상태를 유지하는 데 필요한 쿠키만 씁니다. 광고나 행동 추적용 쿠키는 쓰지 않습니다. 브라우저 설정에서 쿠키를 막을 수 있지만, 그러면 로그인할 수 없습니다.',
    ],
  },
  {
    title: '개인정보 보호책임자',
    paragraphs: [
      `${OPERATOR_NAME}가 개인정보 보호책임자입니다. 개인정보와 관련한 문의, 불만, 피해 구제는 ${SUPPORT_EMAIL}로 보내 주세요.`,
      '개인정보 침해에 대한 상담은 개인정보침해신고센터(국번 없이 118), 개인정보분쟁조정위원회(1833-6972)에도 할 수 있습니다.',
    ],
  },
  {
    title: '방침의 변경',
    paragraphs: [
      '이 방침을 바꾸면 시행 7일 전부터 이 페이지에 알립니다. 이용자의 권리에 중요한 변경은 30일 전부터 알립니다.',
    ],
  },
];

const PrivacyPage = async () => {
  const session = await auth();

  return (
    <LegalDocument
      title="개인정보처리방침"
      effectiveDate={LEGAL_EFFECTIVE_DATE}
      intro={`${OPERATOR_NAME}(이하 "운영자")는 CamelliaLetter(이하 "서비스")를 운영하면서 이용자의 개인정보를 아래와 같이 처리합니다.`}
      sections={sections}
      session={session}
    />
  );
};

export default PrivacyPage;

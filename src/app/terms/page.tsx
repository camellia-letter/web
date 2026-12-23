import type { Metadata } from "next";
import { auth } from "@/auth";
import { LegalDocument, type LegalSection } from "@/components/legal/LegalDocument";
import { SUPPORT_EMAIL } from "@/constants/contact.constants";
import { LEGAL_EFFECTIVE_DATE, OPERATOR_NAME } from "@/constants/legal.constants";

export const metadata: Metadata = {
  title: '이용약관 - CamelliaLetter',
  description: 'CamelliaLetter 서비스 이용 조건을 안내해요',
};

const sections: LegalSection[] = [
  {
    title: '서비스',
    paragraphs: [
      '서비스는 모바일 청첩장을 만들고 하객에게 공유하는 기능을 제공합니다. 청첩장에는 방명록, 참석 여부, 스냅 사진 같은 기능을 넣을 수 있습니다.',
      '서비스는 무료이며, 운영자 개인이 운영합니다.',
    ],
  },
  {
    title: '계정',
    items: [
      'Google 또는 카카오 계정으로 로그인해 가입합니다.',
      '처음 로그인한 계정은 운영자가 확인한 뒤 청첩장을 만들 수 있습니다. 운영자는 승인을 거절할 수 있습니다.',
      '계정은 본인만 써야 하며, 계정에서 일어난 일은 회원이 책임집니다.',
    ],
  },
  {
    title: '회원이 올리는 내용',
    items: [
      '청첩장에 들어가는 글, 사진, 연락처, 계좌번호는 회원이 입력하고 책임집니다.',
      '다른 사람(가족, 하객 등)의 개인정보나 사진을 넣을 때는 미리 그 사람의 동의를 받아야 합니다.',
      '청첩장은 주소를 아는 누구나 볼 수 있습니다. 공개하고 싶지 않은 정보는 넣지 마세요.',
      '회원은 자기 청첩장에 달린 방명록을 숨기거나 지울 수 있습니다.',
    ],
  },
  {
    title: '금지하는 행위',
    items: [
      '다른 사람의 계정이나 개인정보를 도용하는 행위',
      '법령을 어기거나 다른 사람의 권리를 침해하는 내용을 올리는 행위',
      '청첩장이 아닌 광고, 홍보, 사기 목적으로 쓰는 행위',
      '서비스의 정상적인 운영을 방해하는 행위',
    ],
    paragraphs: [
      '이런 행위가 확인되면 운영자는 해당 내용을 지우거나 계정 이용을 제한할 수 있습니다.',
    ],
  },
  {
    title: '서비스의 변경과 중단',
    paragraphs: [
      '운영자는 서비스의 기능을 바꾸거나 서비스를 중단할 수 있습니다. 서비스를 중단할 때는 30일 전부터 서비스 화면에 알리고, 회원이 자기 자료를 받아 갈 수 있도록 돕습니다.',
      '점검이나 장애로 서비스가 잠시 멈출 수 있습니다.',
    ],
  },
  {
    title: '책임의 범위',
    paragraphs: [
      '운영자는 서비스를 안정적으로 제공하도록 노력합니다. 다만 무료 서비스이므로, 운영자의 고의나 중대한 과실이 없는 장애나 자료 손실에 대해서는 책임을 지지 않습니다. 중요한 사진과 자료는 따로 보관해 주세요.',
      '회원이 올린 내용으로 생긴 분쟁은 회원이 책임집니다.',
    ],
  },
  {
    title: '탈퇴',
    paragraphs: [
      `${SUPPORT_EMAIL}로 탈퇴를 요청하면 지체 없이 계정과 청첩장을 삭제합니다.`,
    ],
  },
  {
    title: '약관의 변경과 문의',
    paragraphs: [
      '약관을 바꾸면 시행 7일 전부터 이 페이지에 알립니다. 회원에게 불리한 변경은 30일 전부터 알립니다.',
      `서비스 이용 문의는 ${SUPPORT_EMAIL}로 보내 주세요. 이 약관은 대한민국 법을 따릅니다.`,
    ],
  },
];

const TermsPage = async () => {
  const session = await auth();

  return (
    <LegalDocument
      title="이용약관"
      effectiveDate={LEGAL_EFFECTIVE_DATE}
      intro={`이 약관은 ${OPERATOR_NAME}(이하 "운영자")가 운영하는 CamelliaLetter(이하 "서비스")를 이용하는 조건을 정합니다.`}
      sections={sections}
      session={session}
    />
  );
};

export default TermsPage;

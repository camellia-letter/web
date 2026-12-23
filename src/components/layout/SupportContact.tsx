import { Anchor, Text } from "@mantine/core";
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from "@/constants/contact.constants";

interface SupportContactProps {
  prefix?: string;
}

/** 문의 이메일 안내 한 줄 */
export const SupportContact = ({ prefix = '문의' }: SupportContactProps) => {
  return (
    <Text size="sm" c="dimmed" ta="inherit">
      {prefix}{' '}
      <Anchor href={SUPPORT_MAILTO} size="sm" c="inherit" underline="always">
        {SUPPORT_EMAIL}
      </Anchor>
    </Text>
  );
};

import { afterEach, describe, expect, it, vi } from 'vitest';
import { internalApiHeaders, INTERNAL_SECRET_HEADER } from '../internalApi';

describe('internalApiHeaders', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('INTERNAL_API_SECRET을 X-Internal-Secret 헤더로 돌려준다', () => {
    vi.stubEnv('INTERNAL_API_SECRET', 'shared-secret');
    expect(internalApiHeaders()).toEqual({ [INTERNAL_SECRET_HEADER]: 'shared-secret' });
  });

  it('값이 없으면 헤더 없이 보내지 않고 오류를 낸다', () => {
    vi.stubEnv('INTERNAL_API_SECRET', '');
    expect(() => internalApiHeaders()).toThrow('INTERNAL_API_SECRET is not set');
  });
});

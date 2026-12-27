import type { ReactNode } from 'react';

import { InitAuthInfo } from '@/features/InitAuthInfo/InitAuthInfo';
import { getAuthInfo } from '../actions';

export const dynamic = 'force-dynamic';

export default async function Layout({ children }: { children: ReactNode }) {
  const authInfo = await getAuthInfo();
  return <InitAuthInfo authInfo={authInfo}>{children}</InitAuthInfo>;
}

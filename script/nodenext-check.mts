// Type-checks the built declarations the way a consumer with `moduleResolution: nodenext` sees
// them. It only has to compile: `npm run test:types` builds `dist/` first.
import { payments, type Payments } from '@square/web-sdk';

export async function check(): Promise<Payments | null> {
  return payments('application-id');
}

import { registerAs } from '@nestjs/config';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export default registerAs('app', () => ({
  port: process.env.APP_PORT || 4000,
}));

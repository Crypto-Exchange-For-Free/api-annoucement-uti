import 'express-serve-static-core';

interface session {
  email: string;
  uid: string;
  role: string;
  level: number;
  otp: boolean;
  state: string;
  referral_uid?: string;
  csrf_token: string;
  data: string;
  created_at: Date;
  updated_at: Date;
  labels: {
    key: string;
    value: string;
    scope: string;
    created_at: Date;
    updated_at: Date;
  }[];
  phones: any[];
  profiles: any[];
  data_storages: any[];
}

declare module 'express-serve-static-core' {
  namespace Express {
    interface Request {
      session: session;
    }
  }
}

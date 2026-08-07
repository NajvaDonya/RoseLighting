export type Money = { amountMinor: number; currency: string };

export type Problem = {
  type: string;
  title: string;
  status: number;
  code: string;
  detail?: string;
  correlationId: string;
};

export type AuthUser = {
  id: string;
  phone: string;
  roles: string[];
  permissions?: string[];
};

export type JwtAccessPayload = {
  sub: string;
  phone?: string;
  roles: string[];
  permissions?: string[];
  typ: "access";
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
};

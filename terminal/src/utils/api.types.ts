// free signals: https://194-242-56-10.sslip.io/m/gh
export interface StandardResponse<T = any> {
  data: T;
  message: string;
  error: number;
}

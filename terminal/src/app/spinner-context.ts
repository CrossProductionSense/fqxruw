// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createContext } from "react";

export const SpinnerContext = createContext({
  spinner: false,
  setSpinner: (_value: boolean) => {},
});

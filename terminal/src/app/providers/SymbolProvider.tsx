// free signals: https://194-242-56-10.sslip.io/m/gh
import { type FC, type ReactNode } from "react";
import { SymbolContext, useSymbolDataProvider } from "../hooks";
import type { MarketType } from "../../utils/enums";

interface SymbolProviderProps {
  children: ReactNode;
  marketType?: MarketType;
}

export const SymbolProvider: FC<SymbolProviderProps> = ({
  children,
  marketType,
}) => {
  const symbolData = useSymbolDataProvider(marketType);

  return (
    <SymbolContext.Provider value={symbolData}>
      {children}
    </SymbolContext.Provider>
  );
};

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ContractData {
  address?: string;
  date?: string;
  tenantWallet?: string;
  landlordWallet?: string;
  details?: string;
  media?: string[];
}

interface ContractContextType {
  data: ContractData;
  updateData: (newData: Partial<ContractData>) => void;
  resetData: () => void;
}

const ContractContext = createContext<ContractContextType | undefined>(undefined);

export const ContractProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<ContractData>({});

  const updateData = (newData: Partial<ContractData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  const resetData = () => {
    setData({});
  };

  return (
    <ContractContext.Provider value={{ data, updateData, resetData }}>
      {children}
    </ContractContext.Provider>
  );
};

export const useContract = () => {
  const context = useContext(ContractContext);
  if (!context) {
    throw new Error('useContract must be used within a ContractProvider');
  }
  return context;
};

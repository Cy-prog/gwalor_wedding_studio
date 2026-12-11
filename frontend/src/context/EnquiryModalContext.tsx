import { createContext, useContext, useState, type ReactNode } from 'react';
import type { PackageTier } from '../types';

export type EnquiryPackageOption = PackageTier | 'Custom';

export interface OpenEnquiryOptions {
  package?: EnquiryPackageOption;
  service?: string;
}

interface EnquiryModalContextValue {
  isOpen: boolean;
  preselectedPackage: EnquiryPackageOption;
  preselectedService: string | null;
  openEnquiryModal: (arg?: EnquiryPackageOption | OpenEnquiryOptions) => void;
  closeEnquiryModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue>({
  isOpen: false,
  preselectedPackage: 'Custom',
  preselectedService: null,
  openEnquiryModal: () => {},
  closeEnquiryModal: () => {},
});

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedPackage, setPreselectedPackage] =
    useState<EnquiryPackageOption>('Custom');
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  const openEnquiryModal = (arg?: EnquiryPackageOption | OpenEnquiryOptions) => {
    if (typeof arg === 'string') {
      setPreselectedPackage(arg);
      setPreselectedService(null);
    } else if (arg && typeof arg === 'object') {
      setPreselectedPackage(arg.package ?? 'Custom');
      setPreselectedService(arg.service ?? null);
    } else {
      setPreselectedPackage('Custom');
      setPreselectedService(null);
    }
    setIsOpen(true);
  };

  const closeEnquiryModal = () => setIsOpen(false);

  return (
    <EnquiryModalContext.Provider
      value={{
        isOpen,
        preselectedPackage,
        preselectedService,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}

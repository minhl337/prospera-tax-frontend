export type FormType = 'form1' | 'form3';
export type Currency = 'USD' | 'HNL'; // HNL = Honduran Lempira
export type AccountingMethod = 'cash' | 'accrual';
export type TaxQuarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';
export type Language = 'en' | 'es';

export interface TaxpayerInfo {
  firstName: string;
  middleInitial: string;
  lastName: string;
  residentPermitNumber: string;
  homeAddress: string;
  email: string;
  city: string;
  deptState: string;
  postalCode: string;
  country: string;
}

export interface FormOptions {
  formType: FormType;
  currency: Currency;
  accountingMethod: AccountingMethod;
  taxYear: string;
  taxQuarter?: TaxQuarter; // Only for Form 3
  language: Language;
}

// Form 1 - Income Tax Calculation
export interface Form1Data {
  line1_employmentRevenue: string;
  line2_presumedIncomeEmployment: string;
  line3_businessRevenue: string;
  line4_presumedIncomeBusiness: string;
  line5_deduction: string;
  line6_aggregatePresumedIncome: string;
  line7_initialIncomeTax: string;
  line8_marketableTaxCredit: string;
  line9_incomeTaxLiability: string;
  line10_taxWithheld: string;
  line11_amountOwed: string;
  line12_refund: string;
}

// Form 3 - Retail VAT Calculation
export interface Form3Data {
  line1_retailValue: string;
  line2_presumedValueAdded: string;
  line3_initialVATCalculation: string;
  line4_marketableTaxCredit: string;
  line5_vatLiability: string;
}

export interface CertificationData {
  signatureChecked: boolean;
  signatureName: string;
  signatureDate: string;
  // Preparer fields (optional)
  preparerSignature: string;
  preparerPermitNumber: string;
  preparerDate: string;
  preparerName: string;
  preparerEmail: string;
}

export interface TaxFormState {
  taxpayerInfo: TaxpayerInfo;
  formOptions: FormOptions;
  form1Data: Form1Data;
  form3Data: Form3Data;
  certification: CertificationData;
}

// Currency conversion rate (approximate - in real app would fetch from API)
export const LEMPIRA_RATE = 24.75; // 1 USD = ~24.75 HNL

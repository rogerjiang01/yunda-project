/** 開戶流程表單資料型別（依步驟二～九） */

export type DisabilityType =
  | '視覺'
  | '聽覺'
  | '語言'
  | '肢體'
  | '精神及智能障礙'
  | '其他'

export type KnowFrom = '官網' | 'FB/Line@' | '業務員推薦' | '網路搜尋' | '朋友介紹' | string
export type CallTimeSlot = '9-12點' | '12-13點' | '13-16點'

/** 步驟二：身分認證與初步資料 */
export interface Step2Identity {
  idNumber: string
  mobile: string
  birthYear: string
  birthMonth: string
  birthDay: string
  verifyCode: string
  isUSCitizen: boolean
  isOtherTaxResident: boolean
  hasDisability: boolean
  disabilityTypes: DisabilityType[]
  openSecuritiesToo: boolean
  statementOfAgeAndTax: boolean
  privacyAgreed: boolean
  knowFrom: KnowFrom[]
  callTimeSlots: CallTimeSlot[]
}

/** 步驟三：問券答案 (題號 1-20，value: 正確/不正確) */
export interface Step3Quiz {
  answers: Record<number, 'correct' | 'incorrect' | null>
  passed: boolean
}

/** 步驟四/八：上傳證件 */
export interface Step4Upload {
  idFront: string | null
  idBack: string | null
  secondId: string | null
  twBankBook: string | null
  foreignBankBook: string | null
  holdIdPhoto: string | null
  passportOrCard: string | null
  securitiesBankBook: string | null
}

/** 步驟五：基本資料 */
export interface Step5Basic {
  name: string
  idNumber: string
  gender: '男' | '女'
  birthDate: string
  issueDate: string
  issuePlace: string
  idIssueType: string
  birthPlace: '中華民國' | '非中華民國'
  addressResidence: string
  addressContact: string
  addressSame: boolean
  branchCompany: string
  branchName: string
  salesPerson: string
  education: string
  phoneCompany: string
  phoneHome: string
  phoneMobile: string
  fax: string
  email: string
  emailConfirm: string
  occupationType: string
  occupationDetail: string
  employer: string
  workLocation: string
  openReason: '投資' | '避險'
  emergencyName: string
  emergencyRelation: string
  emergencyPhone: string
}

/** 步驟六：重要約定事項 */
export interface Step6Agreements {
  // 期貨
  statementDelivery: '網頁下載'
  statementMethod: ('電子郵件' | '郵寄' | '親取')[]
  statementFailMethod: string
  riskNotifyMethod: ('電話' | '簡訊' | '電子郵件')[]
  digitalCert: boolean
  reissuePassword: boolean
  hasForeignAccount: boolean
  englishName: string
  outBankCode: string
  outBranchCode: string
  outAccount: string
  inSameAsOut: boolean
  inBankCode: string
  inBranchCode: string
  inAccount: string
  // 證券（若開立）
  secStatementMethod: string
  secEBook: boolean
  cmaAgree: boolean
  cmaAccountSame: boolean
  cmaBankCode: string
  cmaBranchCode: string
  cmaAccount: string
  marketingAgree: boolean
}

/** 步驟七：自填徵信 */
export interface Step7Credit {
  annualIncome: string
  totalIncome: string
  assets: string
  investmentExp: string[]
  fundSource: string[]
}

/** 步驟九：簽署 */
export interface Step9Sign {
  contractRead: boolean
  groupMarketingAgree: boolean
  submitted: boolean
}

export interface OpenAccountForm {
  step2: Partial<Step2Identity>
  step3: Partial<Step3Quiz>
  step4: Partial<Step4Upload>
  step5: Partial<Step5Basic>
  step6: Partial<Step6Agreements>
  step7: Partial<Step7Credit>
  step9: Partial<Step9Sign>
}

export const OPEN_ACCOUNT_STORAGE_KEY = 'yuanta-open-account-draft'

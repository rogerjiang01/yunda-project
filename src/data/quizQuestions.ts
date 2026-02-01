/** 期貨風險知識問券 20 題（是非題：正確/不正確） */

export interface QuizItem {
  id: number
  question: string
  correct: 'correct' | 'incorrect'
  explanation: string
  category: 'risk' | 'system' | 'margin' | 'other'
}

export const QUIZ_QUESTIONS: QuizItem[] = [
  {
    id: 1,
    question: '盤前試撮資訊僅供參考，實際成交以開盤後撮合結果為準。',
    correct: 'correct',
    explanation: '試撮價格與數量會變動，僅揭露當時模擬狀況，開盤後以實際撮合為準。',
    category: 'system',
  },
  {
    id: 2,
    question: '國內期貨與國外期貨的交易制度與風險控管完全相同。',
    correct: 'incorrect',
    explanation: '國內外期貨在交易時間、保證金、漲跌停、結算方式等皆可能不同，風險控管規定也有差異。',
    category: 'risk',
  },
  {
    id: 3,
    question: '「一定範圍市價委託」可限制成交價格在一定範圍內，降低滑價風險。',
    correct: 'correct',
    explanation: '一定範圍市價委託可設定可接受價格區間，避免市價單在流動性不足時產生過大滑價。',
    category: 'system',
  },
  {
    id: 4,
    question: '價格穩定機制會阻止市場價格下跌或上漲。',
    correct: 'incorrect',
    explanation: '價格穩定機制（如動態價格穩定措施）是延緩瞬間劇烈波動，並非阻止市場趨勢方向。',
    category: 'system',
  },
  {
    id: 5,
    question: '下單時報價與委託內容的驗證責任由期貨商與投資人共同承擔。',
    correct: 'incorrect',
    explanation: '下單報價與委託內容的確認責任在投資人，下單前應自行核對委託種類、價格、數量等。',
    category: 'risk',
  },
  {
    id: 6,
    question: '市價委託在流動性不足時可能產生較大滑價或無法成交。',
    correct: 'correct',
    explanation: '市價單以當時最佳買賣價成交，若盤口深度不足，可能產生明顯滑價或部分成交。',
    category: 'risk',
  },
  {
    id: 7,
    question: '期貨契約有到期日，到期前若欲持倉需進行轉倉或平倉。',
    correct: 'correct',
    explanation: '期貨為有到期之契約，到期前可平倉了結或轉倉至次月/次季契約。',
    category: 'system',
  },
  {
    id: 8,
    question: '原始保證金由交易所訂定，期貨商不得加收。',
    correct: 'incorrect',
    explanation: '期貨商得在交易所公告之保證金水準以上加收一定比例，以控管風險。',
    category: 'margin',
  },
  {
    id: 9,
    question: '維持保證金不足時，投資人須於期限內補足，否則可能被代為沖銷。',
    correct: 'correct',
    explanation: '權益數低於維持保證金時，期貨商會通知追繳；未於期限內補足，期貨商得代為沖銷部位。',
    category: 'margin',
  },
  {
    id: 10,
    question: '投資人應自行計算保證金需求，不需等待期貨商通知才補繳。',
    correct: 'correct',
    explanation: '保證金不足時期貨商會通知，但投資人負有自行監控義務，不應僅依賴通知才補繳。',
    category: 'margin',
  },
  {
    id: 11,
    question: '股票期貨與選擇權契約的保證金會隨標的價格變動而調整。',
    correct: 'correct',
    explanation: '股票期貨、選擇權之保證金依標的市價與波動率等計算，會隨市場變動。',
    category: 'margin',
  },
  {
    id: 12,
    question: '盤後保證金追繳的補繳期限與盤中相同。',
    correct: 'incorrect',
    explanation: '盤後追繳補繳期限依期貨商規定，通常為次一營業日一定時點前，與盤中即時追繳不同。',
    category: 'margin',
  },
  {
    id: 13,
    question: '當風險指標低於約定比例（如 25%）時，期貨商得代為沖銷（斷頭）全部或部分部位。',
    correct: 'correct',
    explanation: '風險指標低於約定門檻時，期貨商依受託契約得執行代為沖銷，以控管信用風險。',
    category: 'margin',
  },
  {
    id: 14,
    question: '代為沖銷時，期貨商僅會沖銷部分部位以維持風險指標。',
    correct: 'incorrect',
    explanation: '依契約與規定，代為沖銷可能為全數沖銷或依約定方式處理，非僅限部分沖銷。',
    category: 'margin',
  },
  {
    id: 15,
    question: '賣出價外選擇權部位，若標的價格朝不利方向變動，保證金可能大幅增加。',
    correct: 'correct',
    explanation: '賣出選擇權需繳交保證金，價外變價內或波動率上升時，保證金可能顯著提高。',
    category: 'risk',
  },
  {
    id: 16,
    question: '選擇權盤中浮動損益僅供參考，實際盈虧以結算或平倉為準。',
    correct: 'correct',
    explanation: '盤中浮動損益隨市價變動，實際損益以平倉或到期結算之成交價與權利金計算。',
    category: 'other',
  },
  {
    id: 17,
    question: '買賣報告書與對帳單應由期貨商依約定方式交付投資人。',
    correct: 'correct',
    explanation: '期貨商應依規定及契約約定交付買賣報告書、對帳單等予投資人。',
    category: 'other',
  },
  {
    id: 18,
    question: '指定之金融機構帳戶與期貨下單、出入金有直接關係，須為本人同名帳戶。',
    correct: 'correct',
    explanation: '出入金須透過約定之本人同名銀行帳戶，以確保資金安全與洗錢防制。',
    category: 'system',
  },
  {
    id: 19,
    question: '期貨商得代客戶保管款項、印鑑或存摺。',
    correct: 'incorrect',
    explanation: '法規禁止期貨商代客戶保管款項、印鑑、存摺等，款項須存入客戶專戶。',
    category: 'other',
  },
  {
    id: 20,
    question: '使用下單備援平台前，應先熟悉操作方式，以免緊急時無法順利下單。',
    correct: 'correct',
    explanation: '主系統異常時可能改以備援平台下單，投資人應事先了解操作流程。',
    category: 'system',
  },
]

export const QUESTIONS_PER_PAGE = 3
export const PASS_THRESHOLD = 16

# 元大期貨手機版線上開戶（MVP 原型）

本專案為 **「元大期貨手機版線上開戶 App」MVP 原型**，使用 React + Vite 建立，重點在於：

- **流程導向**：將線上開戶拆為可逐步完成的頁面流程
- **設計系統**：以「元大藍」為主色、卡片式 UI、圓角 12px
- **互動與回饋**：即時錯誤提示、分段進度條、資料暫存
- **無障礙**：Skip link、`aria-live` 錯誤朗讀、字體放大（保留 step label 字體）

> 注意：此為原型，包含「模擬拍照」、「OTP 驗證碼核對」等示意行為，尚未串接後端 API。

---

## 功能與流程（路由）

### 首頁（登入）
- **帳號 / 密碼**輸入
- **登入**
- **線上開戶**（導入開戶流程）
- **訪客登入**（原型占位）

### 線上開戶流程（MVP）
上方具備「**步驟進度條**」：基本資料 → 風險測驗 → 證件上傳 → 填寫資料 → 約定簽署

- **基本資料**：`/open-account/identity`
  - 身分證字號（格式檢核：大寫字母 + 9 碼數字）
  - 行動電話 OTP（含「發送驗證碼」確認彈窗 + 60 秒倒數）
  - 驗證碼（含「驗證碼核對」原型成功狀態）
  - 資格/身份勾選與動態欄位（身心障礙類別展開）
  - 隱私權聲明、得知管道、可電話訪查時段

- **風險測驗**：`/open-account/quiz`
  - 20 題是非題，**卡片式**、每頁 2–3 題、選錯即時顯示「正確觀念」小區塊

- **證件上傳**：`/open-account/upload`
  - 身分證、第二證件、存摺、手持合照等
  - 含相機遮罩引導（虛線框）與溫馨提示

- **填寫資料（拆成 5 頁）**：`/open-account/basic/1` ～ `/open-account/basic/5`
  - 上方附加 **1/5 進度條（20%/40%/60%/80%/100%）**
  - 1：填寫基本資料
  - 2：聯絡地址 + 開戶單位（含 Searchable Bottom Sheet）
  - 3：背景資料
  - 4：職業資料
  - 5：其他

- **重要約定事項**：`/open-account/agreements`
  - 期貨約定事項
  - 勾選同時開立證券戶時，顯示證券與 CMA 相關約定（條件分支）

- **自填徵信**：`/open-account/credit`
  - 年收入、總收入：下拉單選（五個區間）
  - 投資經歷、資金來源：複選

- **簽署**：`/open-account/sign`
  - 契約閱讀確認、共同行銷同意、送出完成

---

## 技術棧

- **React 19** + **TypeScript**
- **Vite**
- **React Router**
- **ESLint**

---

## 安裝與啟動

在專案根目錄：

```bash
npm install
npm run dev
```

常用指令：

- `npm run dev`：啟動開發伺服器
- `npm run dev:expose`：以 `vite --host` 對外開放（區網可連）
- `npm run build`：建置
- `npm run preview`：預覽建置結果
- `npm run lint`：Lint 檢查

> `dev:expose` 需在你自己的本機終端機執行；若在受限環境可能無法列舉網路介面。

---

## 資料暫存（Draft）

開戶流程資料會以 LocalStorage 模擬暫存（避免中途流失），Key：

- `yuanta-open-account-draft`

---

## 無障礙（已做的核心項目）

- **Skip link**：「跳至主內容」可用鍵盤 Tab 聚焦並跳轉至 `#main`
- **語系**：`index.html` 設為 `lang="zh-Hant"`
- **錯誤朗讀**：Identity 表單錯誤加入 `aria-live="polite"`（並以 `role="alert"` 呈現）
- **視覺可讀性**：全站字體加大（**保留** `.step-indicator__label` 字體不變）

---

## 專案結構（重點）

```
src/
  components/          # 共用元件（StepIndicator、SearchableSelect…）
  context/             # 開戶資料暫存（OpenAccountContext）
  data/                # 題庫、下拉選項、分公司/銀行等資料
  layouts/             # 流程版型（含步驟進度、填寫資料 1/5 進度條）
  pages/               # 各流程頁面
  types/               # 型別定義
  utils/               # 驗證/格式化工具
```

---

## 授權

此專案為 UX/Prototype 用途，授權與使用方式依專案需求另行約定。

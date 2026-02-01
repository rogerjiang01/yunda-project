import { useNavigate } from "react-router-dom";
import { useOpenAccount } from "../context/OpenAccountContext";
import { INCOME_OPTIONS, INVESTMENT_EXP_OPTIONS, FUND_SOURCE_OPTIONS } from "../data/creditOptions";
import "./Credit.css";

function toggleArray(arr: string[], value: string): string[] {
    return arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value];
}

export function Credit() {
    const navigate = useNavigate();
    const { getStep, updateStep } = useOpenAccount();
    const step7 = (getStep("step7") as Record<string, unknown>) ?? {};

    const annualIncome = (step7.annualIncome as string) ?? "";
    const totalIncome = (step7.totalIncome as string) ?? "";
    const investmentExp = (step7.investmentExp as string[]) ?? [];
    const fundSource = (step7.fundSource as string[]) ?? [];

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        navigate("/open-account/sign");
    };

    return (
        <form className="page-card credit-page" onSubmit={handleNext}>
            <h1 className="page-card__title">自填徵信</h1>
            <p className="credit-page__hint">請填寫財務與投資經歷狀況，供開戶審核參考。</p>

            <div className="form-field">
                <label className="form-field__label">本人年收入（新台幣）</label>
                <select className="form-field__input form-field__select" value={annualIncome} onChange={(e) => updateStep("step7", { annualIncome: e.target.value })}>
                    <option value="">請選擇</option>
                    {INCOME_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>
            <div className="form-field">
                <label className="form-field__label">家庭總收入（新台幣）</label>
                <select className="form-field__input form-field__select" value={totalIncome} onChange={(e) => updateStep("step7", { totalIncome: e.target.value })}>
                    <option value="">請選擇</option>
                    {INCOME_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>
            <div className="form-field">
                <label className="form-field__label">資產狀況（新台幣）</label>
                <input type="text" className="form-field__input" placeholder="請輸入資產總額或概況" value={(step7.assets as string) ?? ""} onChange={(e) => updateStep("step7", { assets: e.target.value })} />
            </div>
            <div className="form-field">
                <label className="form-field__label">投資經歷（可複選）</label>
                <div className="credit-page__chips">
                    {INVESTMENT_EXP_OPTIONS.map((opt) => (
                        <label key={opt.value} className="credit-page__chip">
                            <input
                                type="checkbox"
                                checked={investmentExp.includes(opt.value)}
                                onChange={() =>
                                    updateStep("step7", {
                                        investmentExp: toggleArray(investmentExp, opt.value),
                                    })
                                }
                            />
                            <span>{opt.label}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div className="form-field">
                <label className="form-field__label">資金來源（可複選）</label>
                <div className="credit-page__chips">
                    {FUND_SOURCE_OPTIONS.map((opt) => (
                        <label key={opt.value} className="credit-page__chip">
                            <input
                                type="checkbox"
                                checked={fundSource.includes(opt.value)}
                                onChange={() =>
                                    updateStep("step7", {
                                        fundSource: toggleArray(fundSource, opt.value),
                                    })
                                }
                            />
                            <span>{opt.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <button type="submit" className="btn-primary">
                下一步：簽署條款與聲明
            </button>
        </form>
    );
}

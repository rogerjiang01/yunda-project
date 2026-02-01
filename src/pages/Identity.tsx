import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useOpenAccount } from "../context/OpenAccountContext";
import type { DisabilityType, KnowFrom, CallTimeSlot } from "../types/openAccount";
import { validateMobile } from "../utils/validation";
import "./Identity.css";

const DISABILITY_OPTIONS: DisabilityType[] = ["視覺", "聽覺", "語言", "肢體", "精神及智能障礙", "其他"];

const KNOW_FROM_OPTIONS: KnowFrom[] = ["官網", "FB/Line@", "業務員推薦", "網路搜尋", "朋友介紹"];

const CALL_SLOT_OPTIONS: CallTimeSlot[] = ["9-12點", "12-13點", "13-16點"];

export function Identity() {
    const navigate = useNavigate();
    const { getStep, updateStep } = useOpenAccount();
    const data = getStep("step2") as Record<string, unknown>;
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [showSendConfirm, setShowSendConfirm] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [verifySuccess, setVerifySuccess] = useState(false);

    useEffect(() => {
        if (countdown <= 0) return;
        const t = setInterval(() => setCountdown((c) => c - 1), 1000);
        return () => clearInterval(t);
    }, [countdown]);

    const idNumber = (data?.idNumber as string) ?? "";
    const mobile = (data?.mobile as string) ?? "";
    const birthYear = (data?.birthYear as string) ?? "";
    const birthMonth = (data?.birthMonth as string) ?? "";
    const birthDay = (data?.birthDay as string) ?? "";
    const verifyCode = (data?.verifyCode as string) ?? "";
    const hasDisability = (data?.hasDisability as boolean) ?? false;
    const disabilityTypes = (data?.disabilityTypes as DisabilityType[]) ?? [];
    const openSecuritiesToo = (data?.openSecuritiesToo as boolean) ?? false;
    const statementOfAgeAndTax = (data?.statementOfAgeAndTax as boolean) ?? false;
    const knowFrom = (data?.knowFrom as KnowFrom[]) ?? [];
    const callTimeSlots = (data?.callTimeSlots as CallTimeSlot[]) ?? [];

    const toggleArray = <T,>(arr: T[], item: T): T[] => (arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const nextErrors: Record<string, string> = {};
        if (!idNumber.trim()) nextErrors.idNumber = "請輸入身分證字號";
        else if (!/^[A-Z][0-9]{9}$/.test(idNumber.trim())) nextErrors.idNumber = "身分證字號格式錯誤（開頭大寫英文字母＋9 碼數字）";
        if (!mobile.trim()) nextErrors.mobile = "請輸入行動電話";
        else if (!validateMobile(mobile)) nextErrors.mobile = "請輸入正確的手機號碼（09 開頭 10 碼）";
        if (!birthYear || !birthMonth || !birthDay) nextErrors.birth = "請填寫完整出生年月日（民國年/月/日）";
        if (!verifySuccess && !verifyCode.trim()) nextErrors.verifyCode = "請輸入驗證碼或點擊驗證碼核對";
        if (!statementOfAgeAndTax) nextErrors.statementOfAgeAndTax = "請勾選聲明：已年滿二十歲且僅具臺灣稅務居民身分";
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;
        updateStep("step2", {
            idNumber: idNumber.trim().toUpperCase(),
            mobile: mobile.replace(/\s/g, ""),
            birthYear,
            birthMonth,
            birthDay,
            verifyCode,
            knowFrom,
            callTimeSlots,
            statementOfAgeAndTax,
            openSecuritiesToo,
            hasDisability,
            disabilityTypes,
            privacyAgreed: true,
        });
        navigate("/open-account/quiz");
    };

    const handleSendCodeClick = () => setShowSendConfirm(true);
    const handleConfirmSend = () => {
        setShowSendConfirm(false);
        setCountdown(60);
    };
    const handleVerifyClick = () => {
        if (verifyCode.trim()) setVerifySuccess(true);
    };

    return (
        <form className="page-card identity-page" onSubmit={handleSubmit}>
            <h1 className="page-card__title">身分認證與初步資料</h1>

            <div className="form-field">
                <label className="form-field__label" htmlFor="idNumber">
                    身分證字號
                </label>
                <input id="idNumber" type="text" className={`form-field__input ${errors.idNumber ? "error" : ""}`} placeholder="請輸入身分證字號（開頭大寫）" maxLength={10} value={idNumber} onChange={(e) => updateStep("step2", { idNumber: e.target.value.toUpperCase() })} autoComplete="off" />
                {errors.idNumber && (
                    <p className="form-field__error" role="alert" aria-live="polite">
                        {errors.idNumber}
                    </p>
                )}
            </div>

            <div className="form-field">
                <label className="form-field__label" htmlFor="mobile">
                    行動電話（將發送 OTP 驗證）
                </label>
                <div className="identity-page__input-row">
                    <input id="mobile" type="tel" inputMode="numeric" className={`form-field__input ${errors.mobile ? "error" : ""}`} placeholder="09xxxxxxxx" value={mobile} onChange={(e) => updateStep("step2", { mobile: e.target.value.replace(/\D/g, "").slice(0, 10) })} />
                    <button type="button" className="identity-page__btn-send" onClick={handleSendCodeClick} disabled={countdown > 0}>
                        {countdown > 0 ? `${countdown} 秒後可再次寄送` : "發送驗證碼"}
                    </button>
                </div>
                {errors.mobile && (
                    <p className="form-field__error" role="alert" aria-live="polite">
                        {errors.mobile}
                    </p>
                )}
            </div>
            <div className="form-field">
                <label className="form-field__label" htmlFor="verifyCode">
                    驗證碼
                </label>
                <div className="identity-page__input-row">
                    <input id="verifyCode" type="text" className={`form-field__input ${errors.verifyCode && !verifySuccess ? "error" : ""} ${verifySuccess ? "identity-page__input--success" : ""}`} placeholder="請輸入簡訊驗證碼" value={verifyCode} onChange={(e) => updateStep("step2", { verifyCode: e.target.value })} />
                    <button type="button" className="identity-page__btn-verify" onClick={handleVerifyClick} disabled={verifySuccess}>
                        {verifySuccess ? "✓ 已核對" : "驗證碼核對"}
                    </button>
                </div>
                {verifySuccess && <p className="identity-page__verify-success" role="status">驗證碼正確</p>}
                {errors.verifyCode && !verifySuccess && (
                    <p className="form-field__error" role="alert" aria-live="polite">
                        {errors.verifyCode}
                    </p>
                )}
            </div>

            {showSendConfirm && (
                <div className="identity-page__confirm-backdrop" onClick={() => setShowSendConfirm(false)}>
                    <div className="identity-page__confirm-dialog" role="dialog" aria-labelledby="confirm-title" aria-modal="true" onClick={(e) => e.stopPropagation()}>
                        <h2 id="confirm-title" className="identity-page__confirm-title">確認發送驗證碼</h2>
                        <p className="identity-page__confirm-text">是否確認發送驗證碼至 {mobile || "上述門號"}？</p>
                        <div className="identity-page__confirm-actions">
                            <button type="button" className="identity-page__btn-cancel" onClick={() => setShowSendConfirm(false)}>取消</button>
                            <button type="button" className="identity-page__btn-confirm" onClick={handleConfirmSend}>確認</button>
                        </div>
                    </div>
                </div>
            )}

            <div className="form-field" role="group" aria-labelledby="birth-label">
                <label id="birth-label" className="form-field__label">
                    出生年月日（民國年/月/日）
                </label>
                <div className="identity-page__birth">
                    <input type="text" className={`form-field__input ${errors.birth ? "error" : ""}`} placeholder="年" maxLength={3} value={birthYear} onChange={(e) => updateStep("step2", { birthYear: e.target.value.replace(/\D/g, "").slice(0, 3) })} aria-label="出生年（民國）" aria-invalid={!!errors.birth} />
                    <span className="identity-page__birth-sep" aria-hidden="true">
                        /
                    </span>
                    <input type="text" className={`form-field__input ${errors.birth ? "error" : ""}`} placeholder="月" maxLength={2} value={birthMonth} onChange={(e) => updateStep("step2", { birthMonth: e.target.value.replace(/\D/g, "").slice(0, 2) })} aria-label="出生月" aria-invalid={!!errors.birth} />
                    <span className="identity-page__birth-sep" aria-hidden="true">
                        /
                    </span>
                    <input type="text" className={`form-field__input ${errors.birth ? "error" : ""}`} placeholder="日" maxLength={2} value={birthDay} onChange={(e) => updateStep("step2", { birthDay: e.target.value.replace(/\D/g, "").slice(0, 2) })} aria-label="出生日" aria-invalid={!!errors.birth} />
                </div>
                {errors.birth && (
                    <p className="form-field__error" role="alert" aria-live="polite">
                        {errors.birth}
                    </p>
                )}
            </div>

            <div className="identity-page__section">
                <p className="identity-page__section-title">身分與資格（請勾選是/否）</p>
                <YesNoField label="是否為美國籍" value={data?.isUSCitizen as boolean | undefined} onChange={(v) => updateStep("step2", { isUSCitizen: v })} />
                <YesNoField label="是否具有他國稅務居民身分" value={data?.isOtherTaxResident as boolean | undefined} onChange={(v) => updateStep("step2", { isOtherTaxResident: v })} />
                <YesNoField label="是否領有身心障礙手冊" value={hasDisability} onChange={(v) => updateStep("step2", { hasDisability: v })} />
                {hasDisability && (
                    <div className="identity-page__disability-types">
                        <p className="form-field__label">類別（可複選）</p>
                        <div className="identity-page__chips">
                            {DISABILITY_OPTIONS.map((opt) => (
                                <label key={opt} className="identity-page__chip">
                                    <input type="checkbox" checked={disabilityTypes.includes(opt)} onChange={() => updateStep("step2", { disabilityTypes: toggleArray(disabilityTypes, opt) })} />
                                    <span>{opt}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                )}
                <YesNoField label="是否要同時開立證券及國外股票買賣帳戶（買賣美股、港股、日股、海外債）" value={openSecuritiesToo} onChange={(v) => updateStep("step2", { openSecuritiesToo: v })} />
                <label className="identity-page__statement">
                    <input type="checkbox" checked={statementOfAgeAndTax} onChange={(e) => updateStep("step2", { statementOfAgeAndTax: e.target.checked })} />
                    <span>我是已年滿二十歲且僅具臺灣稅務居民身分之自然人</span>
                </label>
                {errors.statementOfAgeAndTax && (
                    <p className="form-field__error" role="alert" aria-live="polite">
                        {errors.statementOfAgeAndTax}
                    </p>
                )}
            </div>

            <p className="identity-page__privacy">隱私權保護聲明及個人資料保護法告知事項：點選「下一步」即視為同意。</p>

            <div className="identity-page__divider" aria-hidden />

            <div className="form-field">
                <label className="form-field__label">得知元大期貨線上開戶的管道（可複選）</label>
                <div className="identity-page__chips">
                    {KNOW_FROM_OPTIONS.map((opt) => (
                        <label key={opt} className="identity-page__chip">
                            <input type="checkbox" checked={knowFrom.includes(opt)} onChange={() => updateStep("step2", { knowFrom: toggleArray(knowFrom, opt) })} />
                            <span>{opt}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-field">
                <label className="form-field__label">方便進行電話訪查的時段（可複選）</label>
                <div className="identity-page__chips">
                    {CALL_SLOT_OPTIONS.map((opt) => (
                        <label key={opt} className="identity-page__chip">
                            <input type="checkbox" checked={callTimeSlots.includes(opt)} onChange={() => updateStep("step2", { callTimeSlots: toggleArray(callTimeSlots, opt) })} />
                            <span>{opt}</span>
                        </label>
                    ))}
                </div>
            </div>

            <p className="identity-page__hint identity-page__hint--bottom">
                <span className="identity-page__trust">SSL 加密傳輸中</span>
                <span> · 元大期貨嚴格保護您的個資</span>
            </p>
            <button type="submit" className="btn-primary">
                下一步：風險測驗
            </button>
        </form>
    );
}

function YesNoField({ label, value, onChange }: { label: string; value: boolean | undefined; onChange: (v: boolean) => void }) {
    return (
        <div className="identity-page__yesno">
            <span className="form-field__label">{label}</span>
            <div className="identity-page__yesno-btns">
                <button type="button" className={`identity-page__yesno-btn ${value === true ? "active" : ""}`} onClick={() => onChange(true)}>
                    是
                </button>
                <button type="button" className={`identity-page__yesno-btn ${value === false ? "active" : ""}`} onClick={() => onChange(false)}>
                    否
                </button>
            </div>
        </div>
    );
}

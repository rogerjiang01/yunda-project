import { useNavigate } from "react-router-dom";
import { useOpenAccount } from "../context/OpenAccountContext";
import "./BasicInfo.css";

export function BasicInfoStep5() {
    const navigate = useNavigate();
    const { getStep, updateStep } = useOpenAccount();
    const step5 = (getStep("step5") as Record<string, unknown>) ?? {};

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        navigate("/open-account/agreements");
    };

    return (
        <form className="page-card basic-info-page" onSubmit={handleNext}>
            <h1 className="page-card__title">其他</h1>

            <div className="form-field">
                <label className="form-field__label">開戶原因</label>
                <div className="basic-info-page__row">
                    <label className="basic-info-page__radio">
                        <input type="radio" name="openReason" checked={(step5.openReason as string) === "投資"} onChange={() => updateStep("step5", { openReason: "投資" })} />
                        <span>投資</span>
                    </label>
                    <label className="basic-info-page__radio">
                        <input type="radio" name="openReason" checked={(step5.openReason as string) === "避險"} onChange={() => updateStep("step5", { openReason: "避險" })} />
                        <span>避險</span>
                    </label>
                </div>
            </div>
            <div className="form-field">
                <label className="form-field__label">緊急聯絡人姓名</label>
                <input type="text" className="form-field__input" placeholder="請輸入" value={(step5.emergencyName as string) ?? ""} onChange={(e) => updateStep("step5", { emergencyName: e.target.value })} />
            </div>
            <div className="form-field">
                <label className="form-field__label">與緊急聯絡人關係</label>
                <input type="text" className="form-field__input" placeholder="請輸入" value={(step5.emergencyRelation as string) ?? ""} onChange={(e) => updateStep("step5", { emergencyRelation: e.target.value })} />
            </div>
            <div className="form-field">
                <label className="form-field__label">緊急聯絡人電話</label>
                <input type="tel" className="form-field__input" placeholder="請輸入" value={(step5.emergencyPhone as string) ?? ""} onChange={(e) => updateStep("step5", { emergencyPhone: e.target.value })} />
            </div>

            <div className="basic-info-page__nav">
                <button type="button" className="btn-secondary" onClick={() => navigate("/open-account/basic/4")}>
                    上一步
                </button>
                <button type="submit" className="btn-primary">
                    下一步
                </button>
            </div>
        </form>
    );
}

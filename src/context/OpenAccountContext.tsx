import {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
  type ReactNode,
} from 'react'
import type { OpenAccountForm } from '../types/openAccount'
import { OPEN_ACCOUNT_STORAGE_KEY } from '../types/openAccount'

const defaultForm: OpenAccountForm = {
  step2: {},
  step3: {},
  step4: {},
  step5: {},
  step6: {},
  step7: {},
  step9: {},
}

type OpenAccountContextValue = {
  form: OpenAccountForm
  updateStep: (step: keyof OpenAccountForm, data: Record<string, unknown>) => void
  getStep: <K extends keyof OpenAccountForm>(step: K) => OpenAccountForm[K]
  clearDraft: () => void
}

const OpenAccountContext = createContext<OpenAccountContextValue | null>(null)

function loadDraft(): OpenAccountForm {
  try {
    const raw = localStorage.getItem(OPEN_ACCOUNT_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as OpenAccountForm
      return { ...defaultForm, ...parsed }
    }
  } catch (_) {}
  return { ...defaultForm }
}

function saveDraft(form: OpenAccountForm) {
  try {
    localStorage.setItem(OPEN_ACCOUNT_STORAGE_KEY, JSON.stringify(form))
  } catch (_) {}
}

export function OpenAccountProvider({ children }: { children: ReactNode }) {
  const [form, setForm] = useState<OpenAccountForm>(loadDraft)

  useEffect(() => {
    saveDraft(form)
  }, [form])

  const updateStep = useCallback(
    (step: keyof OpenAccountForm, data: Record<string, unknown>) => {
      setForm((prev) => {
        const current = (prev[step] ?? {}) as Record<string, unknown>
        return {
          ...prev,
          [step]: { ...current, ...data },
        }
      })
    },
    []
  )

  const getStep = useCallback(
    <K extends keyof OpenAccountForm>(step: K): OpenAccountForm[K] => {
      return (form[step] ?? {}) as OpenAccountForm[K]
    },
    [form]
  )

  const clearDraft = useCallback(() => {
    setForm({ ...defaultForm })
    localStorage.removeItem(OPEN_ACCOUNT_STORAGE_KEY)
  }, [])

  return (
    <OpenAccountContext.Provider
      value={{ form, updateStep, getStep, clearDraft }}
    >
      {children}
    </OpenAccountContext.Provider>
  )
}

export function useOpenAccount() {
  const ctx = useContext(OpenAccountContext)
  if (!ctx) throw new Error('useOpenAccount must be used within OpenAccountProvider')
  return ctx
}

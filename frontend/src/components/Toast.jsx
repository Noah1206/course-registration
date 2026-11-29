import { createContext, useCallback, useContext, useState } from 'react'

const ToastCtx = createContext(() => {})

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const show = useCallback((msg, type = 'ok') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 2500)
  }, [])
  return (
    <ToastCtx.Provider value={show}>
      {children}
      {toast && (
        <div className="position-fixed top-0 start-50 translate-middle-x p-3" style={{ zIndex: 1100 }}>
          <div className={`alert ${toast.type === 'error' ? 'alert-danger' : 'alert-dark'} py-2 px-3 mb-0 shadow-sm`}>{toast.msg}</div>
        </div>
      )}
    </ToastCtx.Provider>
  )
}

export const useToast = () => useContext(ToastCtx)

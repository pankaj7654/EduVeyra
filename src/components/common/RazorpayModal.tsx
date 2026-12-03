import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, ShieldCheck, CreditCard, Smartphone, Building2, Lock } from 'lucide-react';
import { downloadCsNoteFile, downloadProjectZip } from '../../utils/zipGenerator';

const MODAL_EASE = [0.16, 1, 0.3, 1] as const;

export const RazorpayModal: React.FC = () => {
  const {
    checkoutProject,
    setCheckoutProject,
    checkoutNote,
    setCheckoutNote,
    currentUser,
    completeProjectPurchase,
    completeNotePurchase,
  } = useApp();
  const [method, setMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [processing, setProcessing] = useState(false);

  const isProject = Boolean(checkoutProject);
  const activeItem = checkoutProject || checkoutNote;

  const handleClose = () => {
    if (processing) return;
    setCheckoutProject(null);
    setCheckoutNote(null);
  };

  const handleConfirmPayment = async () => {
    setProcessing(true);
    setTimeout(async () => {
      const paymentId = 'pay_Rzp' + Math.random().toString(36).substring(2, 10).toUpperCase();
      if (checkoutProject) {
        completeProjectPurchase(checkoutProject, paymentId);
        setProcessing(false);
        await downloadProjectZip(checkoutProject);
      } else if (checkoutNote) {
        completeNotePurchase(checkoutNote, paymentId);
        setProcessing(false);
        downloadCsNoteFile(checkoutNote);
      } else {
        setProcessing(false);
      }
    }, 850);
  };

  return (
    <AnimatePresence>
      {activeItem && (
        <motion.div
          data-motion-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: MODAL_EASE }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: MODAL_EASE }}
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="bg-blue-800 text-white px-6 py-5 flex items-start justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-wider font-semibold text-blue-200">
                  {isProject ? 'Project Secured Checkout' : 'Premium CS Note Checkout'}
                </div>
                <h3 className="text-lg font-bold mt-0.5 line-clamp-1">{activeItem.title}</h3>
                <p className="text-2xl font-extrabold mt-2 tabular-nums">
                  ₹{activeItem.price.toLocaleString('en-IN')}
                </p>
              </div>
              <button
                onClick={handleClose}
                className="text-blue-200 hover:text-white p-1 rounded-lg hover:bg-white/10"
                aria-label="Close checkout"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between">
                <span>Account:</span>
                <span className="font-semibold text-slate-900">
                  {currentUser?.email || 'student@gmail.com'}
                </span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setMethod('upi')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                      method === 'upi'
                        ? 'border-blue-600 bg-blue-50 text-blue-800 shadow-xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>UPI / QR</span>
                  </button>
                  <button
                    onClick={() => setMethod('card')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                      method === 'card'
                        ? 'border-blue-600 bg-blue-50 text-blue-800 shadow-xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card</span>
                  </button>
                  <button
                    onClick={() => setMethod('netbanking')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                      method === 'netbanking'
                        ? 'border-blue-600 bg-blue-50 text-blue-800 shadow-xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>NetBanking</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {isProject
                    ? 'Instant .ZIP source code, SQL database, setup guide & viva notes unlocked after payment.'
                    : 'Full CS Note chapters, code references, exam tips & instant download unlocked immediately after payment.'}
                </span>
              </div>

              <button
                disabled={processing}
                onClick={handleConfirmPayment}
                className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Lock className={`w-4 h-4 ${processing ? 'animate-pulse' : ''}`} />
                <span>
                  {processing
                    ? 'Verifying Payment Signature...'
                    : `Pay ₹${activeItem.price.toLocaleString('en-IN')} & Unlock`}
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

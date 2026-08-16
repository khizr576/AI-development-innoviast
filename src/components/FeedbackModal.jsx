import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Send, CheckCircle, Sparkles, X } from 'lucide-react';

export default function FeedbackModal({ isOpen, onClose, feedbackType, itemTitle, onSubmitFeedback }) {
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onSubmitFeedback({
        type: feedbackType,
        itemTitle,
        comments,
        timestamp: new Date().toISOString()
      });
      setSubmitted(false);
      setComments('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-cyber-card border border-cyber-border rounded-xl shadow-2xl p-6 overflow-hidden">
        
        {/* Glowing top line */}
        <div className={`absolute top-0 left-0 right-0 h-1 ${feedbackType === 'positive' ? 'bg-cyber-emerald' : 'bg-cyber-amber'}`} />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-cyber-surface transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-cyber-emerald/20 border border-cyber-emerald/40 flex items-center justify-center text-cyber-emerald">
              <CheckCircle className="w-6 h-6 animate-bounce" />
            </div>
            <h3 className="text-lg font-bold text-white">Feedback Logged for RLHF Fine-Tuning</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              Your feedback has been queued to refine prompt weights in the next model evaluation pipeline.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className={`p-2.5 rounded-xl border ${
                feedbackType === 'positive'
                  ? 'bg-cyber-emerald/10 text-cyber-emerald border-cyber-emerald/30'
                  : 'bg-cyber-amber/10 text-cyber-amber border-cyber-amber/30'
              }`}>
                {feedbackType === 'positive' ? <ThumbsUp className="w-5 h-5" /> : <ThumbsDown className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">
                  {feedbackType === 'positive' ? 'Positive Reinforcement' : 'Refine AI Analysis Output'}
                </h3>
                <p className="text-xs text-slate-400">Item: <span className="text-slate-200 font-mono">{itemTitle}</span></p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5">
                {feedbackType === 'positive'
                  ? 'Why was this review accurate? (Optional)'
                  : 'What was inaccurate or how should the prompt be refined?'}
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder={
                  feedbackType === 'positive'
                    ? 'e.g. Accurate CWE classification and precise patch suggestion.'
                    : 'e.g. False positive on line 14: SQL parameterization is handled in upstream middleware.'
                }
                rows={4}
                className="w-full bg-cyber-surface border border-cyber-border rounded-lg p-3 text-xs font-mono text-slate-100 placeholder-slate-500 focus:border-cyber-violet focus:ring-1 focus:ring-cyber-violet outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyber-cyan" />
                Triggering CodeGuard RLHF Refinement
              </span>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-cyber-surface transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-cyber cursor-pointer ${
                    feedbackType === 'positive'
                      ? 'bg-cyber-emerald text-slate-950 hover:bg-emerald-400'
                      : 'bg-gradient-to-r from-cyber-violet to-cyber-cyan text-white hover:opacity-90'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Feedback</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Share2, 
  MessageSquare, 
  FileText, 
  Send,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/audio';

export default function ShareModal({ 
  isOpen, 
  onClose, 
  result, 
  subjects 
}) {
  const [copiedFormat, setCopiedFormat] = useState(null);

  if (!isOpen || !result) return null;

  // Format Plain Text
  const plainText = `📊 AttendIQ Attendance Report
---------------------------------
• Current Attendance: ${result.percentage}% (${result.attended}/${result.total} classes)
• Classes Missed: ${result.missed}
• Required Criteria: ${result.required}%
• Status: ${result.statusLabel}
${result.isPassing 
  ? `• Bunk Allowance: Can safely miss ${result.classesCanMiss} upcoming classes.` 
  : `• Recovery Needed: Attend next ${result.classesNeeded} consecutive classes.`}

Calculated using AttendIQ`;

  // Format WhatsApp
  const whatsappText = `📊 *AttendIQ Attendance Summary*
━━━━━━━━━━━━━━━━━━
🎯 *Current:* ${result.percentage}% (${result.attended}/${result.total})
❌ *Missed:* ${result.missed}
⚖️ *Required:* ${result.required}%
🚦 *Status:* ${result.statusLabel}

${result.isPassing 
  ? `✅ *Bunk Cushion:* You can miss *${result.classesCanMiss}* classes safely.` 
  : `⚠️ *Recovery Goal:* Need to attend *${result.classesNeeded}* classes in a row.`}

_Generated via AttendIQ_`;

  // Format Discord Markdown
  const discordText = `\`\`\`diff
+ AttendIQ Academic Attendance Summary
------------------------------------
Current Attendance : ${result.percentage}% (${result.attended}/${result.total})
Classes Missed     : ${result.missed}
Required Target    : ${result.required}%
Status             : ${result.statusLabel}
${result.isPassing 
  ? `+ Safe Bunk Cushion: Can miss ${result.classesCanMiss} classes` 
  : `- Recovery Target  : Need ${result.classesNeeded} consecutive classes`}
\`\`\``;

  const handleCopy = (text, formatName) => {
    soundManager.playSuccess();
    navigator.clipboard.writeText(text);
    setCopiedFormat(formatName);

    // Trigger subtle confetti celebration
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 }
    });

    setTimeout(() => {
      setCopiedFormat(null);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg rounded-3xl bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 p-6 sm:p-8 shadow-2xl relative">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white dark:text-white light:text-slate-900">
                Share Attendance Snapshot
              </h3>
              <p className="text-xs text-slate-400">Copy formatted summary for friends or study groups</p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Copy Options */}
        <div className="mt-6 space-y-4">
          
          {/* WhatsApp Card */}
          <div className="p-4 rounded-2xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white dark:text-white light:text-slate-900">WhatsApp & Messages</h4>
                <p className="text-xs text-slate-400">Formatted with emojis & bold tags</p>
              </div>
            </div>

            <button
              onClick={() => handleCopy(whatsappText, 'whatsapp')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-600/20"
            >
              {copiedFormat === 'whatsapp' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedFormat === 'whatsapp' ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>

          {/* Discord Card */}
          <div className="p-4 rounded-2xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white dark:text-white light:text-slate-900">Discord Code Block</h4>
                <p className="text-xs text-slate-400">Syntax highlighted diff format</p>
              </div>
            </div>

            <button
              onClick={() => handleCopy(discordText, 'discord')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/20"
            >
              {copiedFormat === 'discord' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedFormat === 'discord' ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>

          {/* Plain Text Card */}
          <div className="p-4 rounded-2xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-slate-800 text-slate-300">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white dark:text-white light:text-slate-900">Clean Plain Text</h4>
                <p className="text-xs text-slate-400">For Notion, notes, or emails</p>
              </div>
            </div>

            <button
              onClick={() => handleCopy(plainText, 'plain')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all"
            >
              {copiedFormat === 'plain' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedFormat === 'plain' ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>

        </div>

        {/* Close button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-all"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

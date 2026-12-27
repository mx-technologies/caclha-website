'use client';

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { submitGiving } from '@/lib/api';
import { HeartHandshake, CheckCircle2, Landmark } from 'lucide-react';

const PRESET_AMOUNTS = [5000, 10000, 25000, 50000];

export default function GivePage() {
  const [category, setCategory] = useState<'tithe' | 'offering' | 'donation'>('tithe');
  const [amount, setAmount] = useState('10000');
  const [contributorName, setContributorName] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!numericAmount || numericAmount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await submitGiving({
        contributorName: contributorName.trim() || 'Anonymous Giver',
        category,
        amount: numericAmount,
        notes: notes.trim() || `Online ${category} via CACLHA Website`,
      });
      setSuccess(true);
      setContributorName('');
      setNotes('');
    } catch (err: any) {
      setError(err?.message || 'Unable to process your giving record.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Give"
        title="Tithes, Offerings & Kingdom Partnership"
        subtitle="“Give, and it will be given to you. A good measure, pressed down, shaken together and running over...” — Luke 6:38"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-stone-200 bg-white p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-700/10 text-red-700 flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-stone-900">Give Online</h2>
                <p className="text-xs text-stone-500">
                  Log your tithe, offering, or building project seed directly with the assembly.
                </p>
              </div>
            </div>

            {success && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  Thank you for your generous seed! Your giving record has been received by CAC
                  Lighthouse Assembly.
                </span>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-stone-700 block">
                  Giving Category
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['tithe', 'offering', 'donation'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`py-2.5 rounded-xl border text-xs font-semibold capitalize transition-all ${
                        category === cat
                          ? 'bg-red-700 text-white border-red-700'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {cat === 'donation' ? 'Project Seed' : cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-stone-700 block">Amount (₦)</label>
                <div className="flex flex-wrap gap-2 pb-1">
                  {PRESET_AMOUNTS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(String(preset))}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${
                        amount === String(preset)
                          ? 'bg-amber-500/15 border-amber-600 text-amber-900'
                          : 'bg-stone-50 border-stone-200 text-stone-600'
                      }`}
                    >
                      ₦{preset.toLocaleString()}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min="100"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm text-stone-900 focus:outline-none focus:border-red-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-stone-700 block">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bro. Tunde Adeyemi"
                    value={contributorName}
                    onChange={(e) => setContributorName(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-red-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-stone-700 block">
                    Prayer / Purpose Note
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Thanksgiving Seed"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-red-700"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-sm font-semibold shadow-sm transition-colors disabled:opacity-60"
              >
                {submitting ? 'Recording Giving...' : `Give ₦${Number(amount || 0).toLocaleString()}`}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-stone-950 text-white p-8 space-y-5 border border-stone-800">
            <div className="flex items-center gap-3">
              <Landmark className="w-6 h-6 text-amber-400" />
              <h3 className="font-display text-xl font-bold">Direct Bank Transfer</h3>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              You can also remit your tithes, offerings, and kingdom seeds via direct bank transfer
              using the assembly account details below:
            </p>
            <div className="space-y-3 p-4 rounded-2xl bg-stone-900 border border-stone-800 text-xs">
              <div className="flex justify-between">
                <span className="text-stone-400">Account Name</span>
                <span className="font-semibold text-white">CAC Lighthouse Assembly</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Bank</span>
                <span className="font-semibold text-white">Zenith Bank Plc</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Account Number</span>
                <span className="font-mono font-bold text-amber-400">1012345678</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


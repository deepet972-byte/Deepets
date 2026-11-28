'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import type { CmsRecentBooking } from '@/lib/cms/types';
import { adminFetch, btnPrimary, inputCls, Label, Notice } from './shared';

const SERVICES = [
    'Home Vet Visit',
    'General Checkup & Vitals',
    'Vaccination',
    'Puppy Vaccination Package',
    'Kitten Vaccination Package',
    'Blood Test',
    'Emergency Home Visit',
    'Skin & Allergy Care',
    'Pet Grooming',
    'Pet Boarding',
];

const today = () => new Date().toISOString().slice(0, 10);
const empty = () => ({ name: '', area: '', service: SERVICES[0], pet: '', date: today() });

export function RecentBookingsManager() {
    const [items, setItems] = useState<CmsRecentBooking[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [status, setStatus] = useState<string | null>(null);
    const [form, setForm] = useState(empty);

    useEffect(() => {
        adminFetch<{ items: CmsRecentBooking[] }>('/api/admin/bookings')
            .then((d) => setItems(d.items))
            .catch((e) => setStatus(`Error: ${e instanceof Error ? e.message : 'Failed to load'}`))
            .finally(() => setLoading(false));
    }, []);

    const set = (k: keyof ReturnType<typeof empty>) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm((f) => ({ ...f, [k]: e.target.value }));

    const add = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setStatus(null);
        try {
            const d = await adminFetch<{ item: CmsRecentBooking }>('/api/admin/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            setItems((prev) => [d.item, ...prev].sort((a, b) => b.date.localeCompare(a.date)));
            setForm((f) => ({ ...empty(), date: f.date }));
            setStatus('Saved! It now shows on the homepage.');
        } catch (err) {
            setStatus(`Error: ${err instanceof Error ? err.message : 'Save failed'}`);
        } finally {
            setSaving(false);
        }
    };

    const remove = async (item: CmsRecentBooking) => {
        if (!confirm(`Remove "${item.name} – ${item.service}" from the homepage?`)) return;
        try {
            await adminFetch(`/api/admin/bookings?id=${encodeURIComponent(item.id)}`, { method: 'DELETE' });
            setItems((prev) => prev.filter((i) => i.id !== item.id));
        } catch (err) {
            alert(err instanceof Error ? err.message : 'Delete failed');
        }
    };

    const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    return (
        <div className="space-y-4">
            <div>
                <h1 className="text-xl font-bold text-slate-900">Recent Bookings</h1>
                <p className="text-xs text-slate-500 mt-0.5">
                    Add real bookings here, including phone and WhatsApp ones. They scroll under the homepage banner with their
                    real date. Only the last 30 days are shown (up to 20); if there are none, the strip hides. Use first name + last
                    initial only (e.g. &quot;Madhu V.&quot;) and only with the customer&apos;s OK.
                </p>
            </div>

            <form onSubmit={add} className="bg-white border border-slate-200 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                <div>
                    <Label>Customer name</Label>
                    <input className={inputCls} value={form.name} onChange={set('name')} placeholder="Madhu V." maxLength={40} required />
                </div>
                <div>
                    <Label>Area</Label>
                    <input className={inputCls} value={form.area} onChange={set('area')} placeholder="Gurgaon Sec 45" maxLength={60} required />
                </div>
                <div>
                    <Label>Service</Label>
                    <input className={inputCls} list="booking-services" value={form.service} onChange={set('service')} maxLength={60} required />
                    <datalist id="booking-services">
                        {SERVICES.map((s) => <option key={s} value={s} />)}
                    </datalist>
                </div>
                <div>
                    <Label hint="optional">Pet</Label>
                    <input className={inputCls} value={form.pet} onChange={set('pet')} placeholder="Labrador" maxLength={40} />
                </div>
                <div>
                    <Label>Booking date</Label>
                    <input className={inputCls} type="date" value={form.date} max={today()} onChange={set('date')} required />
                </div>
                <div className="sm:col-span-2 lg:col-span-5">
                    <button type="submit" className={btnPrimary} disabled={saving}>
                        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                        {saving ? 'Saving…' : 'Add booking'}
                    </button>
                </div>
            </form>

            <Notice message={status} />

            <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
                {loading ? (
                    <p className="py-8 text-center text-slate-400 text-xs">Loading…</p>
                ) : items.length === 0 ? (
                    <p className="py-8 text-center text-slate-400 text-xs">No bookings yet. The homepage strip is hidden until you add one.</p>
                ) : (
                    items.map((it) => (
                        <div key={it.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                            <div className="text-xs min-w-0">
                                <span className="font-semibold text-slate-900">{it.name}</span>
                                <span className="text-slate-500"> · {it.service}{it.pet ? ` (${it.pet})` : ''} · {it.area}</span>
                                <span className="text-slate-400"> · {it.date}</span>
                                {it.date < cutoff && <span className="ml-2 text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">older than 30 days, hidden</span>}
                            </div>
                            <button type="button" onClick={() => remove(it)} className="text-rose-600 hover:text-rose-700 p-1" aria-label="Remove">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

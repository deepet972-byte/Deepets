import { NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { requireAdmin } from '@/lib/adminAuth';
import { explainError, db } from '@/lib/firebase/admin';
import { refreshContent } from '@/lib/cms/revalidate';

export const dynamic = 'force-dynamic';

// Real bookings (phone, WhatsApp or website) shown in the homepage strip.
const col = () => db().collection('recentBookings');
const clean = (v: unknown, max = 60) => String(v ?? '').trim().slice(0, max);

export async function GET() {
    const denied = await requireAdmin();
    if (denied) return denied;
    try {
        const snap = await col().orderBy('date', 'desc').limit(100).get();
        return NextResponse.json({ success: true, items: snap.docs.map((d) => ({ ...d.data(), id: d.id, createdAt: undefined })) });
    } catch (error) {
        console.error('Error loading bookings:', error);
        return NextResponse.json({ success: false, error: explainError(error, 'Failed to load bookings') }, { status: 500 });
    }
}

// POST { name, area, service, pet, date }
export async function POST(req: Request) {
    const denied = await requireAdmin();
    if (denied) return denied;
    try {
        const body = await req.json();
        const item = {
            name: clean(body.name, 40),
            area: clean(body.area),
            service: clean(body.service),
            pet: clean(body.pet, 40),
            date: /^\d{4}-\d{2}-\d{2}$/.test(String(body.date)) ? String(body.date) : new Date().toISOString().slice(0, 10),
        };
        if (!item.name || !item.area || !item.service) {
            return NextResponse.json({ success: false, error: 'Name, area and service are required' }, { status: 400 });
        }
        const ref = await col().add({ ...item, createdAt: FieldValue.serverTimestamp() });
        refreshContent('bookings');
        return NextResponse.json({ success: true, item: { ...item, id: ref.id } });
    } catch (error) {
        console.error('Error adding booking:', error);
        return NextResponse.json({ success: false, error: explainError(error, 'Failed to add booking') }, { status: 500 });
    }
}

// DELETE ?id=x
export async function DELETE(req: Request) {
    const denied = await requireAdmin();
    if (denied) return denied;
    try {
        const id = new URL(req.url).searchParams.get('id');
        if (!id) return NextResponse.json({ success: false, error: 'Missing id' }, { status: 400 });
        await col().doc(id).delete();
        refreshContent('bookings');
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting booking:', error);
        return NextResponse.json({ success: false, error: explainError(error, 'Failed to delete booking') }, { status: 500 });
    }
}

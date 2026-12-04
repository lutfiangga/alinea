import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_CLASSES,
  STUDIO_DISPLAY_PHONE,
  STUDIO_WHATSAPP_NUMBER,
  buildWhatsAppBookingUrl,
  calculateMembershipPrice,
  filterClasses,
  formatIdr,
  reserveClassSpot,
  validateBookingInput,
} from './studioLogic.ts';

test('filterClasses filters accurately by day and level', () => {
  const todayAll = filterClasses(INITIAL_CLASSES, 'All', 'Today');
  assert.equal(todayAll.length, 4);

  const todayDynamic = filterClasses(INITIAL_CLASSES, 'Dynamic', 'Today');
  assert.equal(todayDynamic.length, 1);
  assert.equal(todayDynamic[0].title, 'Kinetic Precision Flow');

  const weekendAthletic = filterClasses(INITIAL_CLASSES, 'Athletic', 'Weekend');
  assert.equal(weekendAthletic.length, 0);
});

test('calculateMembershipPrice applies 15% discount on quarterly cadence', () => {
  const monthly = calculateMembershipPrice(2000000, 'monthly');
  assert.equal(monthly.effectiveMonthlyIdr, 2000000);
  assert.equal(monthly.savingsPct, 0);

  const quarterly = calculateMembershipPrice(2000000, 'quarterly');
  assert.equal(quarterly.effectiveMonthlyIdr, 1700000);
  assert.equal(quarterly.savingsPct, 15);
});

test('formatIdr formats currency consistently with comma grouping', () => {
  assert.equal(formatIdr(1450000), 'IDR 1,450,000');
});

test('validateBookingInput rejects invalid name and email, accepts valid input', () => {
  const bad = validateBookingInput({ fullName: 'A', email: 'not-an-email' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);

  const good = validateBookingInput({ fullName: 'Sari Dewi', email: 'sari@example.com' });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});

  const badId = validateBookingInput({ fullName: 'A', email: 'salah' }, 'id');
  assert.equal(badId.valid, false);
  assert.match(badId.errors.fullName ?? '', /minimal 2 karakter/);
  assert.match(badId.errors.email ?? '', /email yang valid/);
});

test('buildWhatsAppBookingUrl uses 08123456789 (628123456789) and includes applicant form details', () => {
  assert.equal(STUDIO_DISPLAY_PHONE, '08123456789');
  assert.equal(STUDIO_WHATSAPP_NUMBER, '628123456789');

  const trialUrlEn = buildWhatsAppBookingUrl(
    {
      kind: 'trial',
      applicant: {
        fullName: 'Nadia Hartono',
        email: 'nadia@example.com',
        experience: 'New to Reformer Pilates',
      },
    },
    'en'
  );
  assert.ok(trialUrlEn.startsWith('https://wa.me/628123456789?text='));
  const decodedTrial = decodeURIComponent(trialUrlEn);
  assert.match(decodedTrial, /Intro Trial Pilates Session/);
  assert.match(decodedTrial, /Name: Nadia Hartono/);
  assert.match(decodedTrial, /Email: nadia@example\.com/);

  const classUrlId = buildWhatsAppBookingUrl(
    {
      kind: 'class',
      classTitle: 'Kinetic Precision Flow',
      dayLabel: 'Hari Ini',
      time: '09:30',
      apparatus: 'Reformer Sampanye',
      applicant: {
        fullName: 'Sari Dewi',
        email: 'sari@contoh.com',
        experience: 'Pemula Reformer Pilates',
      },
    },
    'id'
  );
  const decodedClassId = decodeURIComponent(classUrlId);
  assert.match(decodedClassId, /Kinetic Precision Flow.*Hari Ini pukul 09:30/);
  assert.match(decodedClassId, /Nama: Sari Dewi/);
  assert.match(decodedClassId, /Pengalaman: Pemula Reformer Pilates/);

  const planUrlEn = buildWhatsAppBookingUrl(
    {
      kind: 'plan',
      planName: 'Kinetic 12',
      cadenceLabel: 'Quarterly',
      priceLabel: 'IDR 3,060,000',
    },
    'en'
  );
  assert.match(decodeURIComponent(planUrlEn), /Kinetic 12 membership/);
});

test('reserveClassSpot decrements spotsLeft without mutating input array', () => {
  const targetId = 'cls-1';
  const originalSpots = INITIAL_CLASSES.find((c) => c.id === targetId)?.spotsLeft ?? 0;

  const { updatedClasses, reservedClass } = reserveClassSpot(INITIAL_CLASSES, targetId);
  assert.ok(reservedClass);
  assert.equal(reservedClass.spotsLeft, originalSpots - 1);
  assert.equal(
    INITIAL_CLASSES.find((c) => c.id === targetId)?.spotsLeft,
    originalSpots
  );
  assert.equal(
    updatedClasses.find((c) => c.id === targetId)?.spotsLeft,
    originalSpots - 1
  );
});

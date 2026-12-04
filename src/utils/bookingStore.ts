import { useSyncExternalStore } from 'react';
import {
  INITIAL_CLASSES,
  reserveClassSpot,
  type BillingCadence,
  type MembershipPlan,
  type StudioClass,
} from './studioLogic';

export type BookingTarget =
  | { type: 'trial' }
  | { type: 'class'; studioClass: StudioClass }
  | { type: 'plan'; plan: MembershipPlan; cadence: BillingCadence };

interface BookingState {
  target: BookingTarget | null;
  classes: StudioClass[];
  bookedClassIds: string[];
}

// Astro islands are separate React roots; a module-level store is how they share state.
let state: BookingState = { target: null, classes: INITIAL_CLASSES, bookedClassIds: [] };
const listeners = new Set<() => void>();

function setState(next: Partial<BookingState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useBooking(): BookingState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

export const openBooking = (target: BookingTarget) => setState({ target });
export const closeBooking = () => setState({ target: null });

export function confirmClass(classId: string) {
  setState({
    classes: reserveClassSpot(state.classes, classId).updatedClasses,
    bookedClassIds: state.bookedClassIds.includes(classId)
      ? state.bookedClassIds
      : [...state.bookedClassIds, classId],
  });
}

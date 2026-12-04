import type { APIRoute } from 'astro';
import { FAQ } from '../utils/faq';
import { TRANSLATIONS } from '../utils/i18n';
import { MEMBERSHIP_PLANS, formatIdr } from '../utils/studioLogic';

// llms.txt (llmstxt.org): a plain-markdown brief that AI assistants can cite.
export const GET: APIRoute = ({ site }) => {
  const t = TRANSLATIONS.en;
  const body = `# ALINEA Movement Studio

> Small-group reformer Pilates studio at Jl. Senopati No. 48, Kebayoran Baru, Jakarta, Indonesia. Open daily 06:00–21:00. Classes on Reformer, Cadillac Tower and Stability Chair, max 8 people per class.

## Links

- [Website (English)](${new URL('/', site).href}): classes, schedule, memberships and FAQ
- [Website (Bahasa Indonesia)](${new URL('/id/', site).href}): the same page in Indonesian
- [Email](mailto:hello@alineastudio.id): hello@alineastudio.id
- [WhatsApp](https://wa.me/628123456789): +62 812-3456-789, bookings

## Intro trial

${t.booking.trialSummary}

## Memberships

${MEMBERSHIP_PLANS.map((p) => `- ${t.membership.plans[p.id]?.name ?? p.name}: ${formatIdr(p.monthlyPriceIdr)} per month, ${t.membership.plans[p.id]?.sessionsPerMonth ?? p.sessionsPerMonth}. Quarterly billing saves 15%.`).join('\n')}

## FAQ

${FAQ.en.items.map((i) => `### ${i.q}\n\n${i.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

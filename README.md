# Team ALL-IN developer exercise

Use your usual AI tools if you like. Aim for 30–45 minutes total, including a short follow-up after we receive your first design answer. You can reply in English or French.

## Booking design

You're the only developer on a coaching app with ten coaches and a few hundred members. The app uses React and Supabase, and everyone signs in. Members can see available slots and their own reservations. Coaches can see reservations on their own calendars. Each slot can have at most one confirmed reservation. Two members might try to reserve the same slot at once. One member might also click twice or retry after a timeout, even if their first attempt succeeded.

- Describe the plausible designs you would consider. Compare direct access with the Supabase client and row-level security, API routes that check permissions on the server, and any combination you think fits. Where do reads, writes, and permission checks happen in each?
- Compare practical ways to prevent double bookings and handle retries. Walk us through what each member sees when they try to book the same slot, and what happens if one member repeats the same attempt after a timeout. For each approach, explain what can go wrong and what you would have to maintain.
- Tell us what you would ship first, why, and what would change your mind. If a missing fact matters, tell us what you'd ask and continue with a stated assumption. Explain what you'd verify before shipping.

You can write your answer, explain it with a sketch, or record a short walkthrough. This part requires no code.

## Small coding sample

Use Node.js 24.12 or newer. Unzip the assignment, open a terminal in the extracted folder, run `npm ci` and `npm run dev`, then open the local URL shown in your terminal. Run the existing test with `npm test` and check the build with `npm run build`. The dashboard uses sample data and needs no credentials or external service.

On the jobs dashboard, choosing **Failed** can show an empty list even though there are failed jobs on later pages. Make a small fix so the displayed rows and total count both reflect the filter across pages. Add a regression test that fails on the starter and passes after your fix. Record a short walkthrough showing the failure, your change, and what you checked.

Reply in the same email thread with your design answer, a link to the code changes or a text patch, and a recording link we can open. You can send the design first if the coding sample is still in progress.

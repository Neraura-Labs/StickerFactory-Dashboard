# StickerFactory Dashboard

A lightweight, responsive Arabic RTL administration console for StickerFactory. The dashboard is a static frontend; it has no server-side secret storage and no build step.

## Setup

1. Configure `config.js` with:
   - `SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY`
   - `API_BASE_URL` (the deployed StickerFactory backend origin)
2. Publish the repository with GitHub Pages or any static hosting provider.
3. Set the backend `CORS_ALLOWED_ORIGINS` to the exact dashboard origin (for GitHub Pages, for example `https://neraura-labs.github.io`). Do not use a wildcard origin.
4. Create admin users through the controlled Supabase Auth process and grant the appropriate row in `public.admin_roles`.
5. Sign in with the admin user's email and password.

Never place `SUPABASE_SECRET_KEY`, a service-role key, Telegram bot token, or provider API key in this repository or browser configuration.

## Included screens

- Overview metrics and latest generation/report activity.
- Users and their credit balances.
- Generation jobs and execution status.
- Open community reports.
- Subscription plans.
- Provider configuration with sensitive-looking keys redacted by the backend.
- Administrative audit log.

All data is loaded from the role-protected `/v1/admin/*` backend endpoints. The frontend does not query privileged Supabase tables directly. Access is verified by the backend on every admin API request using the protected `admin_roles` table.

## Current scope

The dashboard includes controlled management actions for account status, credit adjustments, report moderation, publication review, provider activation, and plan edits. Every action is shown only when the backend advertises its feature gate for the signed-in role. Privileged changes are validated server-side and written through audited database operations. Features whose SQL proposals are not yet deployed remain disabled and are not activated by frontend configuration alone.


## Public sticker moderation

The dashboard includes a **مراجعة النشر** queue for owner, admin, and moderator roles. It lists assets awaiting publication and exposes approve/reject actions only when the backend reports `publication_review=true`. Decisions require confirmation and a note, and are recorded by the backend's transactional moderation RPC. The queue can be inspected while the action gate remains disabled.


## Expired generation recovery

The generation screen can expose three audited recovery actions when the backend advertises `generation_reconciliation=true` to an owner/admin:

- Finalize an already committed result and settle the recorded provider usage.
- Refund and fail only when there is no committed asset or provider usage and the operator confirms the provider attempt has stopped.
- Requeue while preserving the reservation only when no committed asset/provider usage exists and the operator confirms the old attempt has stopped.

The dashboard creates and retains an idempotency key for retry after an uncertain network result. The backend and database remain authoritative: they verify the role, expired lease, billing state, provider-usage rows, and action safety. The dashboard never bypasses those checks. Keep the feature hidden until the reconciliation migration is applied and verified on the target Supabase project.

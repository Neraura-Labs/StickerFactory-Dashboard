# StickerFactory Dashboard

Public repository for the Sticker Factory administration interface.

The dashboard is a client application only. It must call the trusted StickerFactory backend for administrative operations; it must never contain Supabase secret/service-role keys, Telegram bot tokens, or AI provider credentials.

## Security model

- Admin authorization is enforced by the backend and the private `admin_roles` table.
- Never trust client-side role flags or user-editable profile metadata for authorization.
- Public browser configuration may contain only the Supabase project URL and publishable key when direct client access is intentionally enabled.
- Billing, credits, provider settings, moderation decisions, and audit logging are performed server-side.

The visual framework and deployment target will be selected before the dashboard implementation begins.

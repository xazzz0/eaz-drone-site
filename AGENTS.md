# AGENTS.md — EAZ Drones Website (`eazdrones.com`)

Canonical agent instructions for `xazzz0/eaz-drone-site` (`C:\Users\Zoulo\Downloads\eaz-drone-site`).

## 1. Branch & Deployment Rules (Critical)
- **Production branch is `test`** (NOT `main` — `main` is stale).
- Always work on a dedicated feature branch created from `test`.
- **Never** merge into `test`, push directly to `test`, or deploy production changes without explicit user approval.

## 2. Build & Validation Commands
- Build site: `npm run build` (`scripts/build_site.ps1`)
- Optimize images: `npm run optimize:images`
- Validate/test site: `npm test` (`node scripts/validate-site.js`)

## 3. Business Integrations & Account Isolation
- **Business Google identity**: `info@eazdrones.com` (`AGY_ACCOUNT=info@eazdrones.com`). Never mix with `alz10@students.uwf.edu` or `chungerstudio@gmail.com`.
- **Master CRM Sheet**: `10o2sRf9NO4yRi3Q-B_zlYXYqNi--dvQSCfuaASQoXmM`
- **Form Responses Sheet**: `1K0okBL5d9CDnlMe6tj6XEl5Wz2SqSPfVhDnwKL91yzc`
- **Working baselines & drafts**: `C:\Users\Zoulo\OneDrive\Documents\ChatGPT\EAZ Drones\work\`

## 4. Guardrails & Handoffs
- Preserve Codex's weekly Monday `eaz-drones-seo-and-aeo` automation — do not create duplicate schedules.
- **Never** contact prospects/clients, publish content, change prices, or spend advertising budget without explicit approval.
- Persist cross-provider checkpoints in `xazzz0/personal-ai` (`state/checkpoints/eaz-drone-site.json`).
- Default timezone: `America/Chicago`.

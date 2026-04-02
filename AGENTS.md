# RideRational Agent Rules

Non-negotiable:
- Bright, clean, premium — NOT dark SaaS
- Image-led, not text-heavy
- Email-first MVP
- No dashboard browsing MVP
- No generic AI-looking UI
- No cluttered layouts
- No fake backend claims
- Use mock data first
- Separate desktop and mobile image handling

Design:
- Fewer sections, stronger sections
- High-quality image slots from the beginning
- Bright, optimistic, premium consumer feel
- Closer to a polished membership/concierge brand than a tech dashboard

Engineering:
- Strong typing
- Clean modular structure
- No hardcoded secrets
- No node_modules committed
- Secure by default
- Mock mode clearly separated from real backend mode

Process:
- Always respect the markdown docs in the repo
- Always update progress docs
- Do not drift product scope
- Do not rebuild the rejected dark design direction

Git (canonical remote):
- Remote `origin`: https://github.com/CyrusAIDev/RideRationalUi101.git
- Default branch: `master`
- After each agent prompt completes: commit any meaningful changes with a clear message, then `git push origin master` (or the current branch). Do not push secrets or `.env` (only `.env.example` is tracked).

Goal:
Build a premium, conversion-focused, studio-quality frontend for RideRational.
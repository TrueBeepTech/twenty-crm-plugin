# Changelog

All notable changes to this application are documented in this file.

## 0.3.1

- Timeline: TrueBeep entries read "Twenty logged TrueBeep activity for <person>" (Twenty shows a custom entry as author, label, record; the detail is in the expanded entry).
- List composer says "everyone on it" for a single list.
- Marketplace gallery: four 1600x1000 screens with fictional demo data.

## 0.3.0

- **Send via TrueBeep on Twenty Lists and Campaigns**: a TrueBeep campaign to everyone on the list (a Campaign uses its list), with the same template, audience and cost preview and confirm step.
- Marketplace listing fields (author, category, website, terms, support email, issue URL, pricing) and the twenty-app keyword.

## 0.2.2

- Connection providers show the TrueBeep logo (path is relative to the app root: public/logo.svg).

## 0.2.1

- **TrueBeep logo** on the app and both connection providers (was Twenty's placeholder).
- Settings tab text: connect by sign-in or API key under Connection providers.
- Target Twenty version is v2.65.0 (README, SETUP).

## 0.2.0 (pilot)

- **Connect TrueBeep with sign-in** (OAuth discovery): Twenty registers with TrueBeep, the user picks the team and approves scopes; preferred over an API key when both exist.
- **Campaign mode**: more than 25 selected, or *select all*, is sent as a TrueBeep campaign (template, audience and cost preview, confirm).
- **Activity feed**: TrueBeep interactions on the person timeline, delivered signed; on/off in the app's settings tab.
- **TrueBeep tab** on people: channels with consent, points, recent activity and campaigns.
- **Send via TrueBeep** on people and deals (point of contact), with a per-person preview and result.
- **Start TrueBeep workflow** command; Twenty workflow steps *Send message*, *Start workflow*, *Find customer*.
- API-key connection; app role reads people and deals, writes only timeline entries.

## 0.1.0

- Initial application scaffolded with `twenty app init`.

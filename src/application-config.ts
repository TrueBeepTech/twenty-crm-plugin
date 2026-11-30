import { defineApplication } from 'twenty-sdk/define';

import {
  APP_DESCRIPTION,
  APP_DISPLAY_NAME,
  APPLICATION_UNIVERSAL_IDENTIFIER,
  TRUEBEEP_API_BASE_VARIABLE_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  // Bundled from public/ (external URLs are ignored). Same file as the connection providers.
  logo: 'public/logo.svg',
  // Marketplace gallery: real app screens at 1600×1000, fictional demo data only.
  galleryImages: ['public/gallery/1-truebeep-tab.png', 'public/gallery/2-send-composer.png', 'public/gallery/3-list-campaign.png', 'public/gallery/4-timeline.png'],
  author: 'TrueBeep, Inc',
  category: 'Communication',
  websiteUrl: 'https://truebeep.com',
  termsUrl: 'https://truebeep.com/terms',
  emailSupport: 'support@truebeep.com',
  issueReportUrl: 'https://github.com/TrueBeepTech/twenty-crm-plugin/issues',
  billing: {
    description:
      'Free app. Requires a TrueBeep account: a free plan for up to 100 subscribers, or paid plans from $99/month with a ' +
      '14-day trial. Messages use pay-as-you-go TrueBeep credits. See https://truebeep.com/pricing',
  },
  applicationVariables: {
    // Where the TrueBeep public API (the processor's /v1) lives. Overridden per workspace
    // for local development, e.g. http://host.docker.internal:7001
    TRUEBEEP_API_BASE: {
      universalIdentifier: TRUEBEEP_API_BASE_VARIABLE_UNIVERSAL_IDENTIFIER,
      label: 'TrueBeep API URL',
      description: 'Base URL of the TrueBeep API. Leave as is unless TrueBeep support asks you to change it.',
      value: 'https://api.truebeep.com',
      isRequired: true,
      scope: 'WORKSPACE',
    },
  },
});

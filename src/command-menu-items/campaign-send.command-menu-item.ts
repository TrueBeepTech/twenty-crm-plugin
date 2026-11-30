import { defineCommandMenuItem, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import {
  TRUEBEEP_CAMPAIGN_SEND_COMMAND_UNIVERSAL_IDENTIFIER,
  TRUEBEEP_SEND_COMPOSER_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// "Send via TrueBeep" on Twenty's Campaigns: sends to the campaign's list as a
// TrueBeep campaign, so it needs no verified sending domain in Twenty.
export default defineCommandMenuItem({
  universalIdentifier: TRUEBEEP_CAMPAIGN_SEND_COMMAND_UNIVERSAL_IDENTIFIER,
  label: 'Send to its list via TrueBeep',
  shortLabel: 'Send via TrueBeep',
  isPinned: true,
  availabilityType: 'RECORD_SELECTION',
  availabilityObjectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.messageCampaign.universalIdentifier,
  frontComponentUniversalIdentifier: TRUEBEEP_SEND_COMPOSER_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
});

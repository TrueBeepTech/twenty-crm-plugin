import { defineCommandMenuItem, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import {
  TRUEBEEP_LIST_SEND_COMMAND_UNIVERSAL_IDENTIFIER,
  TRUEBEEP_SEND_COMPOSER_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// "Send via TrueBeep" on Twenty's Lists: a TrueBeep campaign to everyone on the list.
export default defineCommandMenuItem({
  universalIdentifier: TRUEBEEP_LIST_SEND_COMMAND_UNIVERSAL_IDENTIFIER,
  label: 'Send to this list via TrueBeep',
  shortLabel: 'Send via TrueBeep',
  isPinned: true,
  availabilityType: 'RECORD_SELECTION',
  availabilityObjectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.messageList.universalIdentifier,
  frontComponentUniversalIdentifier: TRUEBEEP_SEND_COMPOSER_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
});

import { defineTimelineActivityType } from 'twenty-sdk/define';

import {
  TRUEBEEP_TIMELINE_ACTIVITY_TYPE_UNIVERSAL_IDENTIFIER,
  TRUEBEEP_TIMELINE_ITEM_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// One entry per TrueBeep customer interaction (message sent, reply, opt-out,
// purchase…), created by the events route on the matching person's timeline.
// Twenty draws a custom type's collapsed row as "<author> <label> <record>" and
// shows the item component only when expanded, so the label is a verb phrase
// like Twenty's own ("was created by"): "Twenty logged TrueBeep activity for Olivia Bennett".
export default defineTimelineActivityType({
  universalIdentifier: TRUEBEEP_TIMELINE_ACTIVITY_TYPE_UNIVERSAL_IDENTIFIER,
  name: 'truebeepActivity',
  label: 'logged TrueBeep activity for',
  icon: 'IconMessage',
  frontComponentUniversalIdentifier: TRUEBEEP_TIMELINE_ITEM_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
});

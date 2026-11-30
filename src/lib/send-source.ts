// What the user selected in Twenty before clicking "Send via TrueBeep", and how
// the bulk route should resolve it to people. Pure, so it is unit-tested.

export type SendSource = 'person' | 'opportunity' | 'messageList' | 'messageCampaign';

/** Twenty's Lists and Campaigns: always sent as a TrueBeep campaign, to everyone on the list. */
export const isListSource = (source: SendSource | null): source is 'messageList' | 'messageCampaign' =>
  source === 'messageList' || source === 'messageCampaign';

/** The selected object's nameSingular → a source this app can send from (null for anything else). */
export const sourceOf = (nameSingular: string | undefined | null): SendSource | null => {
  switch (nameSingular) {
    case 'person':
    case 'opportunity':
    case 'messageList':
    case 'messageCampaign':
      return nameSingular;
    default:
      return null;
  }
};

const NOUNS: Record<SendSource, [one: string, many: string]> = {
  person: ['person', 'people'],
  opportunity: ['deal', 'deals'],
  messageList: ['list', 'lists'],
  messageCampaign: ['campaign', 'campaigns'],
};

export const sourceNoun = (source: SendSource, count: number) => NOUNS[source][count === 1 ? 0 : 1];

export type BulkTarget =
  | { filter: unknown; object: SendSource }
  | { object: 'messageList' | 'messageCampaign'; recordIds: string[] }
  | { personIds: string[]; opportunityIds: string[] };

/** The body the bulk route needs for this selection ("select all" gives a filter instead of ids). */
export const bulkTarget = (source: SendSource, ids: string[], filter?: unknown): BulkTarget => {
  if (filter) return { filter, object: source };
  if (isListSource(source)) return { object: source, recordIds: ids };
  return source === 'opportunity' ? { opportunityIds: ids, personIds: [] } : { personIds: ids, opportunityIds: [] };
};

/** Campaigns → their list ids; campaigns with no list are counted, not sent. */
export const listIdsOfCampaigns = (campaigns: Array<{ listId?: string | null }>) => {
  const listIds = [...new Set(campaigns.map((c) => c.listId).filter((id): id is string => !!id))];
  return { listIds, withoutList: campaigns.filter((c) => !c.listId).length };
};

/** List members → unique person ids, capped (members without a person are dropped). */
export const personIdsOfMembers = (members: Array<{ personId?: string | null }>, cap: number) =>
  [...new Set(members.map((m) => m.personId).filter((id): id is string => !!id))].slice(0, cap);

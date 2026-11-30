import { describe, expect, it } from 'vitest';

import { bulkTarget, isListSource, listIdsOfCampaigns, personIdsOfMembers, sourceNoun, sourceOf } from 'src/lib/send-source';

describe('sourceOf', () => {
  it('recognises people, deals, Twenty Lists and Twenty Campaigns, and nothing else', () => {
    expect(sourceOf('person')).toBe('person');
    expect(sourceOf('opportunity')).toBe('opportunity');
    expect(sourceOf('messageList')).toBe('messageList');
    expect(sourceOf('messageCampaign')).toBe('messageCampaign');
    expect(sourceOf('company')).toBeNull();
    expect(sourceOf(undefined)).toBeNull();
  });
});

describe('isListSource', () => {
  it('is true only for Lists and Campaigns, which always go out as a TrueBeep campaign', () => {
    expect(isListSource('messageList')).toBe(true);
    expect(isListSource('messageCampaign')).toBe(true);
    expect(isListSource('person')).toBe(false);
    expect(isListSource('opportunity')).toBe(false);
    expect(isListSource(null)).toBe(false);
  });
});

describe('bulkTarget', () => {
  it('sends selected Lists as record ids for the list lookup, never as person ids', () => {
    expect(bulkTarget('messageList', ['l1', 'l2'])).toEqual({ object: 'messageList', recordIds: ['l1', 'l2'] });
    expect(bulkTarget('messageCampaign', ['c1'])).toEqual({ object: 'messageCampaign', recordIds: ['c1'] });
  });

  it('keeps the people and deal shapes the route already understands', () => {
    expect(bulkTarget('person', ['p1'])).toEqual({ personIds: ['p1'], opportunityIds: [] });
    expect(bulkTarget('opportunity', ['o1'])).toEqual({ opportunityIds: ['o1'], personIds: [] });
  });

  it('passes "select all" as a filter tagged with the object it came from', () => {
    const filter = { name: { like: '%x%' } };
    expect(bulkTarget('messageList', [], filter)).toEqual({ filter, object: 'messageList' });
    expect(bulkTarget('person', [], filter)).toEqual({ filter, object: 'person' });
  });
});

describe('listIdsOfCampaigns', () => {
  it('takes each campaign’s list once and counts campaigns that have no list', () => {
    expect(listIdsOfCampaigns([{ listId: 'l1' }, { listId: 'l1' }, { listId: null }, { listId: 'l2' }])).toEqual({
      listIds: ['l1', 'l2'],
      withoutList: 1,
    });
  });
});

describe('personIdsOfMembers', () => {
  it('dedupes people on several lists, drops members without a person and applies the cap', () => {
    const members = [{ personId: 'p1' }, { personId: 'p2' }, { personId: 'p1' }, { personId: null }, { personId: 'p3' }];
    expect(personIdsOfMembers(members, 10)).toEqual(['p1', 'p2', 'p3']);
    expect(personIdsOfMembers(members, 2)).toEqual(['p1', 'p2']);
  });
});

describe('sourceNoun', () => {
  it('names the selection in the composer', () => {
    expect(sourceNoun('messageList', 1)).toBe('list');
    expect(sourceNoun('messageCampaign', 3)).toBe('campaigns');
    expect(sourceNoun('person', 2)).toBe('people');
  });
});

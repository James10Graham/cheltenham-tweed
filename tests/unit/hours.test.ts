import { describe, expect, it } from 'vitest';
import { getOpenStatus } from '../../src/lib/hours';
import { site } from '../../src/lib/site';

const at = (iso: string, overrides: Parameters<typeof getOpenStatus>[2] = []) =>
  getOpenStatus(new Date(iso), site.hours, overrides);

describe('getOpenStatus (London time)', () => {
  it('is open during Monday hours', () => {
    expect(at('2026-11-23T10:30:00Z')).toEqual({
      isOpen: true,
      text: 'Open now, until 17:00',
    });
  });

  it('is closed before opening and says when it opens today', () => {
    expect(at('2026-11-23T09:59:00Z').text).toBe(
      'Closed, opens at 10:00 today',
    );
  });

  it('closes on the closing minute', () => {
    expect(at('2026-11-23T17:00:00Z').isOpen).toBe(false);
    expect(at('2026-11-23T16:59:00Z').isOpen).toBe(true);
  });

  it('uses Sunday hours', () => {
    expect(at('2026-11-29T15:59:00Z').text).toBe('Open now, until 16:00');
    expect(at('2026-11-29T16:00:00Z').text).toBe(
      'Closed, opens at 10:00 tomorrow',
    );
    expect(at('2026-11-29T10:59:00Z').text).toBe(
      'Closed, opens at 11:00 today',
    );
  });

  it('names tomorrow when Sunday opens late', () => {
    expect(at('2026-11-28T17:30:00Z').text).toBe(
      'Closed, opens at 11:00 tomorrow',
    );
  });

  it('follows British Summer Time', () => {
    // 16:30 UTC is 17:30 in London in June: closed. In November it is open.
    expect(at('2026-06-15T16:30:00Z').isOpen).toBe(false);
    expect(at('2026-06-15T15:59:00Z').isOpen).toBe(true);
    expect(at('2026-11-23T16:30:00Z').isOpen).toBe(true);
  });

  it('honours a closed-all-day override and names the next open day', () => {
    const status = at('2026-11-23T17:30:00Z', [{ date: '2026-11-24' }]);
    expect(status.text).toBe('Closed, opens Wednesday at 10:00');
  });

  it('honours shorter override hours', () => {
    const o = [{ date: '2026-11-23', open: '10:00', close: '15:00' }];
    expect(at('2026-11-23T14:59:00Z', o).isOpen).toBe(true);
    expect(at('2026-11-23T15:00:00Z', o).isOpen).toBe(false);
  });
});

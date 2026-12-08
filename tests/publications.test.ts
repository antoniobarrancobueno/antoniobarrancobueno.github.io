import assert from 'node:assert/strict';
import test from 'node:test';
import { mixClientPublications } from '../src/publications.ts';

test('el carrusel reparte las piezas de un cliente pequeño y conserva las de todos', () => {
  const bar = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'];
  const shop = ['b1', 'b2'];
  const mixed = mixClientPublications([bar, shop], () => 0.5);
  assert.deepEqual([...mixed].sort(), [...bar, ...shop]);
  const positions = mixed.flatMap((item, index) => shop.includes(item) ? [index] : []);
  assert(positions[0] > 0 && positions[1] < mixed.length - 1);
  assert(positions[1] - positions[0] >= 3);
  assert.notDeepEqual(mixed, mixClientPublications([bar, shop], () => 0.1));
});

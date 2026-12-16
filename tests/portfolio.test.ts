import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/content.ts';
import { embedUrl } from '../src/links.ts';

test('los proyectos conservan identificadores únicos y enlaces de Instagram válidos sin duplicados', () => {
  const ids = projects.map(project => project.id);
  assert.equal(new Set(ids).size, ids.length);
  const links = new Set<string>();
  for (const project of projects) {
    for (const publication of project.publications ?? []) {
      if (publication.platform !== 'instagram' || publication.unavailable) continue;
      const link = embedUrl(publication);
      assert.ok(link, project.title);
      assert.ok(!links.has(link), link);
      links.add(link);
    }
  }
});

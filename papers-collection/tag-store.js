// Only tag overrides live in this file, keyed by the stable IDs in papers.json.
const repository = '/repos/llm4protein/llm4protein.github.io';
const file = repository + '/contents/papers-collection/tags.json';

function encode(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data, null, 2) + '\n');
  return btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
}

function decode(content) {
  const bytes = Uint8Array.from(atob(content), char => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function connectOwner(token) {
  async function request(path, update) {
    const response = await fetch('https://api.github.com' + path, {
      method: update ? 'PUT' : 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      redirect: 'error',
      credentials: 'omit',
      cache: 'no-store',
      signal: AbortSignal.timeout(20000),
      body: update && JSON.stringify(update)
    });
    if (!response.ok) throw new Error(String(response.status));
    return response.json();
  }

  async function latest() {
    const {sha, content} = await request(file + '?ref=main');
    return {sha, tags: decode(content)};
  }

  const user = await request('/user');
  if (user.id !== 19902238 || user.login !== 'llm4protein') throw new Error('owner');
  const repo = await request(repository);
  if (repo.owner.id !== user.id || !repo.permissions?.push) throw new Error('403');
  const initial = await latest();

  async function save(paper, before, after) {
    // Reapply just this edit to the newest file. Preserve other papers and concurrent additions.
    const removed = before.filter(tag => !after.includes(tag));
    const added = after.filter(tag => !before.includes(tag));
    for (let attempt = 0; ; attempt++) {
      const {sha, tags} = await latest();
      const current = tags[paper.id] ?? paper.tags;
      const merged = current.filter(tag => !removed.includes(tag));
      for (const name of added) {
        if (!merged.some(tag => tag.toLowerCase() === name.toLowerCase())) merged.push(name);
      }
      if (JSON.stringify(current) === JSON.stringify(merged)) return tags;
      if (JSON.stringify(merged) === JSON.stringify(paper.tags)) delete tags[paper.id];
      else tags[paper.id] = merged;

      try {
        await request(file, {
          message: 'Update collection tags for ' + paper.title,
          content: encode(tags), sha, branch: 'main'
        });
        return tags;
      } catch (error) {
        if (attempt >= 2 || !['409', '422'].includes(error.message)) throw error;
      }
    }
  }
  return {tags: initial.tags, save};
}

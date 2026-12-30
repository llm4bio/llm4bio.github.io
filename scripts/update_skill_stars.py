#!/usr/bin/env python3
"""Refresh the LLM4Bio Skills snapshot. Standard library only, Python 3.9+."""

import concurrent.futures
import datetime as dt
import gzip
from http.client import HTTPException
import json
import os
from pathlib import Path
import re
import sys
import tempfile
import threading
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / 'skills/directory.json'
MAPPING = ROOT / 'scripts/skill_repositories.json'
OUTPUT = ROOT / 'skills/stars.json'
REPO = re.compile(r'[a-zA-Z0-9-]+/[a-zA-Z0-9_.-]+')
TOKEN = os.environ.get('GITHUB_TOKEN') or os.environ.get('GH_TOKEN')


def unique_keys(pairs):
    result = {}
    for name, value in pairs:
        if name in result:
            raise ValueError(f'Duplicate key: {name}')
        result[name] = value
    return result


def read_mapping():
    catalog = json.loads(CATALOG.read_text(encoding='utf-8'))
    entries = {item['id']: item for item in catalog['entries']}
    tasks = {task for group in catalog['groups'] for task in group['tags']}
    if not entries or len(entries) != len(catalog['entries']):
        raise ValueError('Expected a non-empty directory with distinct entry IDs')
    mapping = json.loads(MAPPING.read_text(encoding='utf-8'), object_pairs_hook=unique_keys)
    ids = set()
    sources = {source.get('project', '').lower() for source in catalog['sources'].values()}
    mapped = set()
    for repo, tool in mapping.items():
        if not REPO.fullmatch(repo) or repo.lower() in sources:
            raise ValueError(f'Expected an upstream tool repository: {repo}')
        if not tool['name'].strip() or not tool['entries'] or not isinstance(tool['id'], int):
            raise ValueError(f'Incomplete mapping: {repo}')
        if tool['id'] in ids:
            raise ValueError(f'Repeated repository ID: {repo}')
        ids.add(tool['id'])
        for entry_id, expected_name in tool['entries'].items():
            if entry_id not in entries or entries[entry_id]['name'] != expected_name:
                raise ValueError(f'Review changed entry: {repo} / {entry_id} / {expected_name}')
            mapped.add(entry_id)
        for entry_id, roles in tool.get('roles', {}).items():
            if entry_id not in tool['entries'] or not isinstance(roles, dict) or not roles:
                raise ValueError(f'Invalid role mapping: {repo} / {entry_id}')
            allowed = tasks.intersection(entries[entry_id]['tags'])
            for model, tags in roles.items():
                if (not model.strip() or not isinstance(tags, list) or not tags
                        or not all(isinstance(tag, str) and tag in allowed for tag in tags)
                        or len(tags) != len(set(tags))):
                    raise ValueError(f'Review model tasks: {repo} / {entry_id} / {model}')
    if not mapping:
        raise ValueError('Repository list is empty')
    print(f'{len(mapping)} repositories · {len(mapped)}/{len(entries)} entries', flush=True)
    return mapping


def page_metadata(page):
    # GitHub renders abbreviated text (e.g. 1.3k) but embeds an exact integer as well.
    meta = dict(re.findall(r'<meta name="octolytics-dimension-repository_([a-z_]+)" content="([^"]+)"', page))
    name = meta['nwo']
    # Only count the current repository, never a recommendation or a parent project.
    counts = set(re.findall(r'"stargazerCount":(\d+),[^{}]{0,240}?"stargazersPath":"/'
                            + re.escape(name) + r'/stargazers"', page, re.I))
    if meta['public'] != 'true' or meta['is_fork'] != 'false' or len(counts) != 1:
        raise ValueError('Expected one exact star count for a public non-fork')
    return int(meta['id']), name, int(counts.pop())


def fetch(repo, tool):
    headers = {'User-Agent': 'LLM4Bio-Skills (github.com/llm4bio/llm4bio.github.io)',
               'Accept-Encoding': 'gzip'}
    if TOKEN:
        # The numeric endpoint continues to resolve after a rename or transfer.
        url = f"https://api.github.com/repositories/{tool['id']}"
        headers['Accept'] = 'application/vnd.github+json'
    else:
        url = 'https://github.com/' + repo
    request = Request(url, headers=headers)
    if TOKEN:
        request.add_unredirected_header('Authorization', 'Bearer ' + TOKEN)
    with urlopen(request, timeout=25) as response:
        body = response.read()
        if response.headers.get('Content-Encoding') == 'gzip':
            body = gzip.decompress(body)
        if TOKEN:
            data = json.loads(body)
            if data['private'] or data['fork']:
                raise ValueError('Expected a public non-fork')
            repo_id, name, stars = data['id'], data['full_name'], data['stargazers_count']
        else:
            repo_id, name, stars = page_metadata(body.decode('utf-8'))
    if repo_id != tool['id'] or not REPO.fullmatch(name):
        raise ValueError(f'Unexpected repository identity: {name} ({repo_id})')
    if type(stars) is not int or stars < 0:
        raise ValueError('Invalid count')
    if name != repo:
        print(f'Renamed: {repo} → {name}', flush=True)
    record = {'name': tool['name'], 'repo': name, 'stars': stars, 'entries': list(tool['entries'])}
    if 'roles' in tool:
        record['roles'] = tool['roles']
    return record


def collect(mapping):
    stop = threading.Event()

    def retrieve(repo):
        for attempt in range(3):
            if stop.is_set():
                return None
            try:
                result = fetch(repo, mapping[repo])
                if not TOKEN:
                    time.sleep(0.5)
                return result
            except HTTPError as error:
                if error.code in (401, 403, 429):
                    stop.set()
                if error.code < 500 or attempt == 2:
                    raise
            except (HTTPException, URLError, OSError, EOFError, ValueError, KeyError):
                if attempt == 2:
                    raise
            stop.wait(3 * (attempt + 1))

    records = []
    failures = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=1 if TOKEN else 4) as pool:
        jobs = {pool.submit(retrieve, repo): repo for repo in mapping}
        for job in concurrent.futures.as_completed(jobs):
            try:
                record = job.result()
                if record is not None:
                    records.append(record)
                    if len(records) % 25 == 0:
                        print(f'{len(records)}/{len(mapping)}', flush=True)
            except Exception as error:
                failures.append(f'{jobs[job]}: {error}')
                if len(failures) >= 10:
                    stop.set()
    if failures or len(records) != len(mapping):
        raise RuntimeError('Refresh incomplete. Previous snapshot retained.\n' + '\n'.join(failures))
    if len({record['repo'].lower() for record in records}) != len(records):
        raise ValueError('Multiple records resolved to the same repository')
    return sorted(records, key=lambda item: item['repo'].lower())


def main():
    mapping = read_mapping()
    records = collect(mapping)
    updated = dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds')
    # One repository per line keeps later reviews of star changes short.
    lines = [json.dumps(record, ensure_ascii=False) for record in records]
    snapshot = '{\n  "updatedAt": "' + updated + '",\n  "repositories": [\n    '
    snapshot += ',\n    '.join(lines) + '\n  ]\n}\n'
    with tempfile.NamedTemporaryFile('w', dir=OUTPUT.parent, encoding='utf-8', delete=False) as tmp:
        tmp.write(snapshot)
    path = Path(tmp.name)
    try:
        path.chmod(0o644)
        path.replace(OUTPUT)
    finally:
        path.unlink(missing_ok=True)
    print(f'Saved {len(records)} repositories to {OUTPUT} at {updated}')


if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, ValueError, OSError, KeyError) as error:
        sys.exit(str(error))

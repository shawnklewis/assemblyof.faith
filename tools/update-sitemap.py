#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Set every <lastmod> in sitemap.xml from the file's own last commit date.

The dates used to be typed by hand, which meant they were right on the day
they were written and quietly wrong afterwards. Run this after changing any
page:

    python tools/update-sitemap.py

It prints what it changed and exits non-zero if the sitemap points at a file
that is not in the repository.
"""
import io
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITEMAP = os.path.join(ROOT, 'sitemap.xml')
SITE = 'https://assemblyof.faith/'
ENTRY = re.compile(r'(<loc>(?P<loc>[^<]+)</loc>.*?<lastmod>)(?P<date>[^<]+)(</lastmod>)', re.S)


def file_for(loc):
    tail = loc[len(SITE):] if loc.startswith(SITE) else loc
    return os.path.join(ROOT, tail or 'index.html')


def committed(path):
    """The date of the last commit to touch this file, YYYY-MM-DD."""
    out = subprocess.run(
        ['git', 'log', '-1', '--format=%cs', '--', os.path.relpath(path, ROOT)],
        cwd=ROOT, capture_output=True, text=True, check=True).stdout.strip()
    return out or None


def main():
    text = io.open(SITEMAP, encoding='utf-8').read()
    missing, changed = [], []

    def replace(match):
        path = file_for(match.group('loc'))
        if not os.path.exists(path):
            missing.append(match.group('loc'))
            return match.group(0)
        date = committed(path)
        if not date:
            return match.group(0)
        if date != match.group('date'):
            changed.append((match.group('loc'), match.group('date'), date))
        return match.group(1) + date + match.group(4)

    updated = ENTRY.sub(replace, text)

    if missing:
        for loc in missing:
            print('sitemap points at a file that is not here:', loc, file=sys.stderr)
        return 1

    if updated != text:
        io.open(SITEMAP, 'w', encoding='utf-8', newline='\n').write(updated)
    for loc, was, now in changed:
        print('%s  %s -> %s' % (loc, was, now))
    print('%d entries, %d updated' % (len(ENTRY.findall(text)), len(changed)))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())

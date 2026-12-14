#!/usr/bin/env python3
"""Download the communications releases and write their pages.

``communications.json`` lists the release tags of the public artifacts. For each tag the script
downloads the assets of the release in ``spokes3d/spokes3d.github.io``, unzips the slides into
``public/communications/<tag>/slides/``, and writes the event page and the section index under
``src/content/docs/communications/``.

Both output folders are generated and ignored by git. ``package.json`` runs this script before
``astro dev`` and ``astro build``, so a missing release or asset fails the build instead of
publishing a page with dead links.
"""

from __future__ import annotations

import datetime as dt
import json
import shutil
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REPO = "spokes3d/spokes3d.github.io"
BASE = f"https://github.com/{REPO}/releases/download"
OUT = ROOT / "public" / "communications"
DOCS = ROOT / "src" / "content" / "docs" / "communications"


def download(tag: str, asset: str, target: Path) -> None:
    """Download one asset of the release ``tag``."""
    url = f"{BASE}/{tag}/{asset}"
    request = urllib.request.Request(url, headers={"User-Agent": "spokes3d-communications"})
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        with urllib.request.urlopen(request) as response, target.open("wb") as file:
            shutil.copyfileobj(response, file)
    except urllib.error.HTTPError as error:
        raise SystemExit(f"{url}: {error.code} {error.reason}") from error


def unzip(source: Path, target: Path) -> None:
    """Extract ``source`` into ``target``, refusing paths outside it."""
    root = target.resolve()
    with zipfile.ZipFile(source) as archive:
        for member in archive.infolist():
            path = (root / member.filename).resolve()
            if path != root and root not in path.parents:
                raise SystemExit(f"{source}: {member.filename} escapes {root}")
        archive.extractall(root)


def date_label(value: str) -> str:
    """``2026-12-04`` as ``4 December 2026``."""
    return dt.date.fromisoformat(value).strftime("%-d %B %Y")


def write_page(meta: dict, folder: Path) -> None:
    """The event page, with a link for every asset that was downloaded."""
    base = f"/communications/{meta['event']}"
    when = date_label(meta["date"])
    talk = meta.get("talk", meta["title"])
    description = f"{talk} at the {meta['venue']}, {when}."
    links = []
    if (folder / "slides" / "index.html").exists():
        links.append(f"- [The slides, in the browser]({base}/slides/index.html)")
    if (folder / "slides.pdf").exists():
        links.append(f"- [The slides, as PDF]({base}/slides.pdf)")
    if (folder / "poster.pdf").exists():
        links.append(f"- [The poster, as PDF]({base}/poster.pdf)")

    lines = [
        "---",
        f"title: {json.dumps(meta['title'])}",
        f"description: {json.dumps(description)}",
        "editUrl: false",
        "---",
        "",
        description,
        "",
        str(meta.get("summary", "")).strip(),
        "",
        *links,
    ]
    if (folder / "poster.png").exists() and (folder / "poster.pdf").exists():
        lines += ["", f"[![The poster]({base}/poster.png)]({base}/poster.pdf)"]
    (DOCS / f"{meta['event']}.mdx").write_text("\n".join(lines).rstrip() + "\n")


def write_index(events: list[dict]) -> None:
    """The section index, newest first."""
    lines = [
        "---",
        'title: "Communications"',
        'description: "Talks and posters of the SPOKES3D project."',
        "editUrl: false",
        "---",
        "",
        "Talks and posters of the SPOKES3D project, newest first.",
        "",
    ]
    for meta in sorted(events, key=lambda item: item["date"], reverse=True):
        lines.append(
            f"- {date_label(meta['date'])}, {meta['venue']}: "
            f"[{meta['title']}](/communications/{meta['event']}/), {meta['kind']}."
        )
    (DOCS / "index.mdx").write_text("\n".join(lines).rstrip() + "\n")


def main() -> None:
    tags = json.loads((ROOT / "communications.json").read_text())
    if OUT.exists():
        shutil.rmtree(OUT)
    if DOCS.exists():
        shutil.rmtree(DOCS)
    OUT.mkdir(parents=True)
    DOCS.mkdir(parents=True)

    events = []
    for tag in tags:
        folder = OUT / tag
        folder.mkdir(parents=True)
        download(tag, "communication.json", folder / "communication.json")
        meta = json.loads((folder / "communication.json").read_text())
        if meta["event"] != tag:
            raise SystemExit(f"{tag}: communication.json names {meta['event']}")
        for asset in meta["assets"]:
            if asset == "communication.json":
                continue
            download(tag, asset, folder / asset)
        archive = folder / "slides.zip"
        if archive.exists():
            unzip(archive, folder / "slides")
            archive.unlink()
        (folder / "communication.json").unlink()
        events.append(meta)
        print(f"communications: {tag}")

    for meta in events:
        write_page(meta, OUT / meta["event"])
    write_index(events)


if __name__ == "__main__":
    main()

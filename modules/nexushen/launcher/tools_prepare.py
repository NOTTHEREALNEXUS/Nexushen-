# -*- coding: utf-8 -*-
"""Régénère assets.json et SHA256SUMS.txt du lanceur NEXUSHEN.

À lancer après tout remplacement de nexushen.bin ou des fichiers du chargeur :

    python tools_prepare.py

Le script écrit dans le dossier qui le contient. Il ne modifie aucun autre
fichier et n'envoie rien sur le réseau.
"""
import hashlib
import io
import json
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
FILES = [
    "nexushen.bin",
    "run.html",
    "runner.js",
    "gate.js",
    "journal.js",
    "observer.js",
    "slopkit/afterglow.js",
    "slopkit/core.js",
    "slopkit/int64.js",
    "slopkit/jb.js",
    "slopkit/mem.js",
    "slopkit/ps4_offsets.js",
    "slopkit/rpc_worker.js",
    "slopkit/patches/1402.bin",
]


def digest(path):
    h = hashlib.sha256()
    with open(path, "rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    entries = []
    for rel in FILES:
        path = os.path.join(ROOT, rel.replace("/", os.sep))
        if not os.path.isfile(path):
            print("Fichier manquant : " + rel, file=sys.stderr)
            return 1
        size = os.path.getsize(path)
        entries.append({"path": rel, "size": size, "sha256": digest(path)})

    manifest = {
        "format": "nexushen-local-hen-assets",
        "firmware": "14.02",
        "files": entries,
    }
    with io.open(os.path.join(ROOT, "assets.json"), "w", encoding="utf-8", newline="\n") as handle:
        handle.write(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")

    with io.open(os.path.join(ROOT, "SHA256SUMS.txt"), "w", encoding="utf-8", newline="\n") as handle:
        for item in entries:
            handle.write("%s  %s\n" % (item["sha256"], item["path"]))

    for item in entries:
        print("%9d  %s  %s" % (item["size"], item["sha256"], item["path"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())

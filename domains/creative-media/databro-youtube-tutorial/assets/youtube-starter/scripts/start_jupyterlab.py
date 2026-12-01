#!/usr/bin/env python3
"""Start a local JupyterLab for live-coding captures, set up for recording.

  python scripts/start_jupyterlab.py <workspace dir> [--port 8899] [--python <python with jupyterlab>]

* Listens on 127.0.0.1 only, without a token, so Playwright can open notebooks directly
  (http://127.0.0.1:<port>/lab/tree/<notebook>.ipynb). Nothing is reachable from the network.
* Uses capture/jupyter-settings/ as JUPYTERLAB_SETTINGS_DIR: dark theme, 17 px code font, line numbers,
  no bracket auto-closing, no news popup. Your normal JupyterLab settings are not touched.
* The workspace should hold only the tutorial's notebooks and public or fictional data, never secrets
  (API keys come from environment variables and are never printed in a cell).
* JupyterLab is not installed by this script. If it is missing, ask the creator before installing it
  (pip install jupyterlab pandas matplotlib into a venv) and pass that venv's python with --python.

Runs in the foreground; stop it with Ctrl+C (or stop the background task) after recording.
"""
import argparse
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SETTINGS = os.path.normpath(os.path.join(HERE, "..", "capture", "jupyter-settings"))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("workspace", help="folder with the tutorial notebooks and data (created if missing)")
    ap.add_argument("--port", type=int, default=8899)
    ap.add_argument("--python", default=sys.executable, help="python that has jupyterlab installed (default: this one)")
    ap.add_argument("--dry-run", action="store_true", help="print the command and settings folder, start nothing")
    a = ap.parse_args()

    os.makedirs(a.workspace, exist_ok=True)
    cmd = [a.python, "-m", "jupyterlab", "--no-browser", f"--ServerApp.port={a.port}", "--ServerApp.ip=127.0.0.1",
           "--IdentityProvider.token=", "--ServerApp.password=", f"--ServerApp.root_dir={os.path.abspath(a.workspace)}"]
    env = dict(os.environ, JUPYTERLAB_SETTINGS_DIR=SETTINGS)
    info = {"url": f"http://127.0.0.1:{a.port}/lab/tree", "settings": SETTINGS, "command": cmd}
    if a.dry_run:
        import json
        print(json.dumps(info, indent=1))
        return
    check = subprocess.run([a.python, "-c", "import jupyterlab"], capture_output=True)
    if check.returncode != 0:
        sys.exit(f"error: jupyterlab is not installed for {a.python}. Ask the creator, then install it "
                 "(for example: python -m venv .venv-lab && .venv-lab/Scripts/pip install jupyterlab pandas matplotlib) "
                 "and pass --python .venv-lab/Scripts/python.exe")
    print(f"JupyterLab: {info['url']}  (settings: {SETTINGS})", flush=True)
    subprocess.run(cmd, env=env)


if __name__ == "__main__":
    main()

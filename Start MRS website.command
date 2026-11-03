#!/bin/bash
# Double-click this file to run the MRS Builders website locally.
# It opens http://localhost:5173 in your browser. Keep this window open while you use the site.
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js is not installed on this Mac."
  echo "Download the LTS version from https://nodejs.org, install it, then double-click this file again."
  read -n 1 -s -r -p "Press any key to close."
  exit 1
fi
if [ ! -d node_modules ]; then npm install; fi
(sleep 4; open "http://localhost:5173") &
npm run dev

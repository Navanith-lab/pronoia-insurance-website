#!/bin/zsh
# Double-click to run the Pronoia website on http://localhost:5173
cd "$(dirname "$0")"
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
[ -f /opt/homebrew/bin/brew ] && eval "$(/opt/homebrew/bin/brew shellenv)"
if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js is not installed. Install it from https://nodejs.org (LTS), then double-click this file again."
  read -k1 "?Press any key to close..."
  exit 1
fi
echo "Node $(node -v) found."
if [ ! -d node_modules ]; then
  echo "Installing packages (first run only, about a minute)..."
  npm install || { read -k1 "?Install failed. Press any key..."; exit 1; }
fi
echo ""
echo "Starting Pronoia website at http://localhost:5173  (keep this window open; Ctrl+C to stop)"
npm run dev

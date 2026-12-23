# Project Vanta — Rebrand Notes

This tree is a full rebrand of ALXS-RL-Mod (GPL-3.0-or-later) to **Project Vanta**.

## What changed
- Product name, window title, package names → Project Vanta / project-vanta
- Identifier → `com.projectvanta.mod`
- Data directory → `%LOCALAPPDATA%\Project-Vanta`
- All icons replaced with the Project Vanta logo
- GitHub / website URLs set to placeholders (`yourname/Project-Vanta`) — edit them

## Original project
Original work © ALXS, licensed under GPL-3.0-or-later.  
See `LICENSE`. You must keep the license and copyright notices when distributing.

## Next steps for you
1. Replace `yourname` in URLs with your actual GitHub username / org.
2. Install deps and run:
   ```sh
   bun install
   bun run app        # dev
   bun run prod       # release installer
   ```
3. Place your `keys.txt` at `src-tauri/resources/keys/keys.txt` (gitignored).
4. (Optional) Generate a proper `icon.icns` with:
   ```sh
   # on macOS, or use an online converter / tauri icon
   ```
5. Update the updater pubkey in `tauri.conf.json` when you set up your own releases.

## Build requirements
- Bun, Rust (stable), Tauri Windows prerequisites

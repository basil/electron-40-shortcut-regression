# Electron Global Shortcut Regression Repro

Minimal standalone testcase for a regression in global shortcut handling between Electron 39 and Electron 40 on Linux Wayland.

## Environment

- OS: Fedora 43
- Display server: Wayland
- Works on: Electron 39
- Fails on: Electron 40

## Reproduction Steps

1. Open terminal A and run Electron 39 example:

```bash
cd electron39
npm install
npm start
```

2. Focus another app/window and press the configured global shortcut.
3. Confirm the shortcut is handled correctly in Electron 39.
4. Open terminal B and run Electron 40 example:

```bash
cd electron40
npm install
npm start
```

5. Focus another app/window and press the same global shortcut.

## Expected Result

The global shortcut should register and activate successfully, matching Electron 39 behavior.

## Actual Result

On Electron 40, pressing the global shortcut fails and logs this error every time the shortcut is pressed:

```text
[6840:0216/121241.310365:ERROR:ui/base/accelerators/global_accelerator_listener/global_accelerator_listener_linux.cc:304] Failed to parse Activated signal.
```

## Notes

- This testcase was created to provide a minimal reproduction for maintainers.
- This appears to be a regression specific to Electron 40 on Linux Wayland.

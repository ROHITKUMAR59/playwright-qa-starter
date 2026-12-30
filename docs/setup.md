# Setup help

Run `npm run check` first. It names what is missing.

## Windows: "running scripts is disabled on this system"

PowerShell blocks `npm` by default on many laptops. Either use **Command Prompt** or
**Git Bash**, or run this once in PowerShell and open a new window:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

On an office laptop, ask your IT team before changing this.

## `node` is not recognized

Install Node.js 24 LTS from https://nodejs.org, then close and reopen the terminal.
Check with `node -v`.

## Browser download fails

Usually an office proxy or antivirus. Try your home network first. Behind a proxy
(use the address your IT team gives you):

```bash
# PowerShell
$env:HTTPS_PROXY = "http://proxy.example.com:8080"
# Command Prompt
set HTTPS_PROXY=http://proxy.example.com:8080
# Git Bash, macOS, Linux
export HTTPS_PROXY=http://proxy.example.com:8080
```

Then run `npx playwright install chromium` again. If it stops half way, add `--force`.

## Linux

```bash
npx playwright install --with-deps chromium
```

## "http://127.0.0.1:4320 is already used"

Another program uses the port. Close it, or use another one:

```bash
# PowerShell
$env:PORT = "4400"; npm test
# Git Bash, macOS, Linux
PORT=4400 npm test
```

## Tests behave oddly after you changed the app

A practice app you started yourself (`npm run app`) is reused by the tests.
Stop it with `Ctrl+C` and run the tests again.

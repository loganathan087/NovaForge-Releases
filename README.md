# NovaForge for Windows

**Vanakkam! Namma team Tamil Nadu la irundhu!** Welcome to NovaForge.

NovaForge is an independent Windows launcher for compatible GTA VI community builds. Find a build for your hardware, review what its publisher offers, install a supported version, and launch it with local game files you are authorized to use.

[Download](#download-and-verify) · [Install and launch](#install-a-build-and-launch) · [Network and privacy](#network-privacy-and-windows-firewall) · [Support](#troubleshooting-and-support)

## What NovaForge does

- Browse community releases, compare packages, and check their requirements and release notes before installing.
- Keep supported builds and versions in separate folders. Use **Rollbacks** to select an older version you still have installed.
- Prepare shaders on supported builds and manage local shader caches and save backups.

NovaForge is an unaffiliated community project. Community builds come from their own publishers. Supply your game files separately.

## Requirements

- **Windows.** Windows 11 x64 is the tested platform. Check the release notes for Windows 10 x64 compatibility. NovaForge uses the Microsoft Edge WebView2 Evergreen Runtime. Microsoft provides a standalone x64 installer. [Microsoft WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/)
- **Hardware.** Check the CPU, GPU, and graphics driver requirements in **Review package** before downloading. Leave space for the build, shaders, and any backups you create.
- **Game files.** Have a compatible local game folder and executable ready. Use files you are authorized to use and keep their original folder structure.
- **Network and permissions.** Internet access is needed for fresh catalog data, downloads, and updates. Windows may ask for administrator approval to apply or remove firewall rules.

## Download and verify

On a published release, download `NovaForge-Windows-x64.zip` from **Assets**. GitHub also lists repository snapshots under **Source code**. The runnable app is in the named Windows ZIP. You can download it without a GitHub account. An empty Releases page means the Windows ZIP is still pending. [Browse releases](https://github.com/loganathan087/NovaForge-Releases/releases) · [GitHub release assets](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)

The portable ZIP contains `NovaForge.exe`, a quickstart in `README.txt`, `SHA256SUMS.txt` for the packaged files, and dependency notices in `licenses/`.

To check the ZIP before opening it, run this command in PowerShell from your download folder. Compare the result with the `.zip.sha256` file attached to the same release. If they differ, stop and report the mismatch.

```powershell
Get-FileHash .\NovaForge-Windows-x64.zip -Algorithm SHA256
```

## Install a build and launch

1. Extract the whole ZIP to a folder you can write to and open `NovaForge.exe`. If Windows asks for WebView2, install the Microsoft runtime and reopen the launcher.
2. On a fresh start, the public edition attempts to open the two project YouTube channels, one tab per channel. It prefers Chrome when registered and uses the Windows default browser as a fallback. Close the tabs if you like, then choose **Continue to launcher** on the support prompt. Subscribing is your choice.
3. In **Builds**, choose a build, open **Releases**, and select **Review package**. Read the publisher’s requirements before choosing **Download & Install**.
4. Open **Launch Game**. Under **Before you play**, choose the compatible game folder and executable, confirm you are authorized to use the files, and select **Save installation**.
5. Select an available **Play** mode. If the build supports shader preparation, you can prepare the cache first or follow the option shown in the launch dialog. NovaForge closes after Windows starts the runtime.

## Network, privacy, and Windows Firewall

| What connects | What it uses the connection for |
| --- | --- |
| **NovaForge launcher** | Reads release information over HTTPS from community publishers and release hosts such as GitHub, GTA Hub, and LarpCity. It can also read community benchmark data from PortWatch Lab and check the NovaForge update feed when configured. |
| **Package downloads** | Fetches the selected build from its release host. Some builds also need a Microsoft Direct3D dependency. NovaForge verifies supported packages before installing them. |
| **Your browser** | Opens the two YouTube pages at public startup. Links you choose can open Discord, GitHub Issues, or a publisher’s page. Each site handles those visits under its own privacy practices. |

NovaForge stores your selected game paths, preferences, caches, and backups on your PC. It reads hardware information locally to suggest builds. The issue button opens GitHub in your browser, where you choose what to include in your report.

**Windows Firewall.** During a managed installation, NovaForge applies outbound block rules to the verified build executables. Before launch or supported shader preparation, it also applies and verifies an outbound block for the selected game executable. Windows may ask for administrator approval to apply or remove those rules. If NovaForge cannot verify the required rules, the affected operation stops. Check **Runtime & privacy → Network settings** for the current state.

The rules cover outbound traffic for the specified executable paths and persist after you exit NovaForge. Launcher downloads and browser activity use their own connections. Review a community build and its publisher before installing it. [Microsoft outbound program rules](https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/configure#create-an-outbound-program-or-service-rule)

## Updates, rollback, and removal

- **Launcher updates.** The public build checks for NovaForge updates when its feed is configured. It verifies the signed update manifest and executable checksum before replacing the launcher. Check **Updates** for status.
- **Build updates.** Use **Update & Play** where available. Use **Rollbacks** to return to a version you still have installed. Back up saves before switching versions.
- **Storage.** The default app data folder is `%LOCALAPPDATA%\NovaForge`. **Settings → Storage** can put new downloads, builds, and shader caches in a separate local folder.
- **Removal.** Close the game and use **Remove build** inside NovaForge for each installed build so it can clean up its firewall rules. Exit NovaForge, including from the notification area if it is minimized there, then delete the extracted launcher folder. Keep your app data and custom storage folder if you want to retain settings, saves, or backups.

## Troubleshooting and support

- **App window does not open.** Finish extracting the ZIP and check that WebView2 Evergreen is installed. Reopen `NovaForge.exe` from the extracted folder.
- **Build cannot start.** Recheck the selected local files, the publisher’s hardware and driver requirements, and **Network settings**. Read the release notes for build-specific limitations. [Browse release notes](https://github.com/loganathan087/NovaForge-Releases/releases)
- **Need setup help?** Use `#support` on Discord. Check `#known-issues` for confirmed problems and workarounds. [Join Discord](https://discord.gg/a5KYRFWHeX)
- **Found a bug?** Include the NovaForge version, Windows version, affected build, and steps to reproduce it. Remove account details, tokens, and personal paths from logs or screenshots. [Report a bug](https://github.com/loganathan087/NovaForge-Releases/issues/new/choose)
- **Found a security issue?** [Report it privately](SECURITY.md).

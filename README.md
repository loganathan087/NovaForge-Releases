# NovaForge for Windows

NovaForge is a free, independent Windows launcher for GTA VI community builds. It finds the builds that suit your graphics card, installs them with the files they need, blocks their internet access, and starts them with your own game files.

NovaForge isn't made by or connected to Rockstar Games or Take-Two, or to the publishers of the community builds. It doesn't include, download or share any game files.

**Contents:** [What you need](#what-you-need) · [Download and check](#download-and-check) · [First start](#first-start) · [How NovaForge works](#how-novaforge-works) · [Screens](#screens) · [Protection and its limits](#protection-and-its-limits) · [Network use](#network-use) · [Your files](#your-files) · [Updates](#updates) · [When a build is taken down](#when-a-build-is-taken-down) · [Problems](#problems) · [Remove NovaForge](#remove-novaforge) · [Summary for AI assistants](#summary-for-ai-assistants)

## What you need

- Windows 10 or 11, 64-bit.
- The Microsoft Edge WebView2 Runtime. It comes with Windows 11 and current Windows 10. If NovaForge says it's missing, install the Evergreen Runtime from Microsoft: https://developer.microsoft.com/microsoft-edge/webview2/
- A DirectX 12 graphics card with mesh shaders and at least 8 GB of video memory, with a current driver. Some builds are made for one brand only. For example, Suspect Classic and Tequila (recompdev) need an NVIDIA card. Others need hardware ray tracing, which GeForce GTX 16 and Radeon RX 5000 cards don't have. Some publishers list those older cards, such as Coroq's. NovaForge checks your card, marks the builds that don't fit it, and doesn't install or start one that can't run on it.
- For larp-more-better 0.9 and later: about 65 GB of free space on one drive for its texture files. NovaForge asks which drive before it installs.
- Your own Xbox Series X|S copy of GTA VI (version 1.0.2.1), as files on your PC.

## Download and check

1. Download `NovaForge-Windows-x64.zip` and its `.sha256` file from the official releases page: https://github.com/loganathan087/NovaForge-Releases/releases
2. Optional: check the download. In PowerShell, run `Get-FileHash .\NovaForge-Windows-x64.zip`. The hash must match the one in the `.sha256` file. A matching hash shows that you have the same file that was published. It doesn't say anything else about the file.
3. Extract the ZIP into a folder of your choice, such as `Documents\NovaForge`. Don't run it from inside the ZIP.

The ZIP contains `NovaForge.exe`, this README, the release notes, `SHA256SUMS.txt` (a hash for each file) and the licences of the libraries NovaForge uses. There is no installer. NovaForge runs from its folder.

## First start

1. Open `NovaForge.exe`.
2. NovaForge isn't code-signed yet, so Windows SmartScreen may show **Windows protected your PC**. Choose **More info**, then **Run anyway**. Only do this for a copy you downloaded from the official releases page. Windows checks a new file before it starts, so the first open can take longer. Open it once and wait.
3. Follow the setup:
   - Choose the folder with your game files and confirm you're allowed to use them.
   - Choose the drive and folder name for your builds, shader caches and saves. You can move the folder later.
   - Check the graphics card NovaForge picked.
   - Choose Stable or Beta updates, whether updates replace the old version, and the console mode.
   - Install the build it recommends, or browse **Discover**. A short tour then shows where things are.
4. After an install, Windows asks for permission to add firewall rules that block the build's internet access. Choose **Yes**. NovaForge plays a build only when that block is in place.

### Coming from NovaForge 0.1.3

- Close NovaForge 0.1.3, then extract the new ZIP over the old folder. NovaForge 0.1.3 can also update itself to this version.
- Your installed builds, saves, backups, settings, storage folder and firewall rules carry over. Nothing needs to be installed again.

## How NovaForge works

Every build goes through the same five steps.

1. **Find.** NovaForge reads each publisher's public release page and lists their releases. It compares your graphics card and video memory with what the publisher says the build supports, and with what players report to PortWatch Lab. The labels follow new reports by themselves. A build that PortWatch lists as retired is never Recommended. Each build gets one label:
   - **Recommended:** the publisher recommends it for your card, or at least 20 reports from players with your brand of card show that it runs well: 30 FPS or more, and few crashes.
   - **Compatible:** the publisher supports your card, or players with your brand of card run it.
   - **Experimental:** it may run on your card, but the publisher doesn't list it, or the card has less than the publisher asks for.
   - **Not for your GPU:** the build doesn't support your card. When it can't run on it at all, NovaForge gives the reason before the download.
   - **Info only:** NovaForge can't install it, and the card explains why. For example, the build is published only as an installer, is for Linux, or was taken down.
2. **Install.** NovaForge downloads the build's Windows package and checks it against the SHA-256 published with the release. If they differ, it deletes the file and installs nothing. An interrupted or slow download carries on where it stopped. Each build is unpacked into its own folder.
3. **Add runtime files.** Many builds need extra files, such as Microsoft's DirectX 12 Agility SDK, SDL3 or upscaler libraries. NovaForge reads the publisher's list of these files but never runs the publisher's scripts or installers. It downloads each file from a fixed address and checks it against a SHA-256 built into NovaForge. Microsoft files must also carry Microsoft's signature.
4. **Protect.** NovaForge adds Windows Firewall rules that block outbound internet access for every program in the build folder and for the game itself. Windows asks for your permission once. A short-lived helper adds the rules, then closes.
5. **Play.** Before each start, NovaForge checks that the block rules still exist, then starts the build with your game files. The build runs inside a Windows job. When NovaForge closes the build, everything the build started closes with it. The job also stops the build from starting other programs, unless the build is known to need them.

### Builds with a setup

Some builds have a newer engine, often called Native, that makes its game program on your PC from your own game files. NovaForge supports it for four builds:

| Build | How it works |
| --- | --- |
| **larp-more-better 0.9 and later** | Needs a setup before you can play. It also makes about 65 GB of texture files, on a drive you choose. |
| **Clancy 3.0 and later** | Plays with its Normal engine. You can set up **Native** with the switch under **Play**, and change back at any time. |
| **Mandy** | Plays with its Stable engine. The switch under **Play** changes to **Native**, which prepares itself at its first start. It can slow down a lot when a card with 8 GB runs out of memory. |
| **Suspect Native** | Makes its game program by itself at its first start. |

For larp-more-better and Clancy, NovaForge runs the publisher's own setup tools. It adds the firewall block for the tools and for the game program they make before it starts them. You can stop a setup and carry on later. A new version of larp-more-better is set up beside the one you play, which stays until the new one has started properly.

For other builds with a Native engine, NovaForge starts the older one, often called Classic or Normal.

An update replaces the version you play and keeps its saves, settings and shader caches. If you choose **Keep both** in **Settings › Updates**, each version gets its own folder, saves and settings, and you can switch between them on the build's **Versions** tab. You can also install any listed version there.

## Screens

| Screen | What it's for |
| --- | --- |
| **Play** | Start the build you use, with Series S or Series X console mode. |
| **GTA VI** | The game, the version builds need, and the game folder you chose. |
| **Library** | Builds you have installed, with updates and versions. |
| **Discover** | All known builds, matched to your card, with PortWatch Lab results. **Install all compatible** installs every Compatible build in one go. |
| **Mods** | Mods for your builds, with their authors' pictures and videos, how to open them, and what players said. |
| **Downloads** | Installs in progress, with speed and time left, plus recent results. |
| **Issues** | Known problems from each build's public tracker, kept up to date. |
| **Benchmarks** | PortWatch Lab community results by build and card. |
| **Settings** | All preferences on one page: graphics card, storage folder, cleaning up old builds, updates and other preferences. |

Each installed build has its own page with a large picture, **Play**, and shortcuts you can choose and reorder. Pull up **Details** at the bottom, or press it, for these tabs:
- **Overview:** launch checks, facts about the build, and the setup of builds that need one.
- **Graphics:** the same settings as the build's in-game menu (F10, or F1 in Mandy; WingVIn has them in its pause menu only). A change in either place shows up in the other.
- **Shaders:** prepare shaders before you play, on builds that support it.
- **Dependencies:** the runtime files and their checks.
- **Versions:** read what changed in each version, install any listed one, or switch between installed ones.
- **Saves:** copy saves between builds and versions. NovaForge backs up first, so the last change can be undone.
- **Mods:** switch mods on or off, update or remove them, or play once without them.
- **Network:** the firewall rules for this build.
- **Known issues:** problems reported for this build.
- **Advanced:** launch options.

The pictures are Rockstar Games' official screenshots, a different one for each build. Until they are downloaded, NovaForge shows five of them that come with it. All of them belong to Rockstar Games.

Press **Ctrl+K** anywhere to search builds and screens. Short messages and running downloads show in the island at the top of the window.

### Mods

The **Mods** page works with VODKA, VODKA RDNA, Vodka Continued, larp-more-better, Suspect Native, Clancy, Mandy and Yotikz. Before NovaForge adds a mod:
- its file must match the SHA-256 on its author's release page;
- the antivirus program on your PC must find nothing in it. When no scan can run, the mod isn't added;
- it must have only files that NovaForge knows where to put. NovaForge never runs a mod's programs or installers.

When a release has several files, NovaForge asks which one you want. You can also choose an older version, with the same checks. When NovaForge can't add a mod, its page says why and links to its author.

NovaForge puts mods in the build's folder only while you play, scans them again before every start, and turns off one that is reported. Mods known to be harmful aren't listed. Some mods need VISE, which NovaForge adds from its author's page with the same checks and keeps up to date. Mods for online play don't work, because builds stay offline.

## Protection and its limits

What NovaForge does:
- It checks every package against the publisher's SHA-256 before unpacking.
- It lets the antivirus program on your PC check a build before installing it, and installs nothing when something is reported. Without a working antivirus program, only the SHA-256 is checked.
- It downloads runtime files only from fixed addresses with hashes built into NovaForge.
- It never runs publisher installers or setup scripts. The only exception is the setup tools of larp-more-better and Clancy, which NovaForge knows by name and runs with internet access blocked.
- It blocks each build's outbound internet access with Windows Firewall. It won't start a build without the block, or while Windows Firewall is off.
- It runs each build inside a Windows job that stops the build from starting other programs. If a build needs one, NovaForge names the build and asks you first. You can take the permission back on the build's **Network** tab.
- It runs with standard user rights. It asks Windows for permission only to change firewall rules.

What this doesn't cover:
- **A matching hash means the file is the one the publisher released.** It doesn't mean the build is safe or works well. Install builds only from publishers you trust.
- **The firewall block only covers outbound internet access.** It doesn't sandbox the build's access to your files. A build runs with your user rights, like any other program.
- **Mods are other people's programs.** A scan finds known harm and can miss new harm. A mod runs inside the build, so its internet access is blocked too, but it can read your files like any other program. NovaForge tells you when a mod has no public source code.
- **Helper programs you allow aren't blocked.** The firewall block covers the programs in the build's folder and the game. A helper that is part of Windows, such as PowerShell, can still reach the internet, and a build could use it to send files. Allow it only for a publisher you trust.
- **It depends on Windows Firewall.** NovaForge checks it just before each start. If it's turned off while you play, the block stops working until it's on again.
- **NovaForge itself isn't code-signed yet.** Download it only from the official releases page, and check the hash if you want to be sure.

## Network use

NovaForge has no accounts, no ads and no telemetry. It connects only to these:
- the publishers' release pages, on GitHub or the publisher's own server, to list releases and download packages;
- fixed addresses for runtime files: Microsoft's NuGet server and the files published on GitHub by AMD, NVIDIA, Intel and SDL. Builds you already have get a missing Intel XeSS file set once, after NovaForge starts (73 MB for all of them);
- PortWatch Lab, for community results and the list of mods;
- mod authors' pages on GitHub, for the pictures, videos, instructions and files of the mods you look at or add;
- Rockstar Games' media server, once, for the official GTA VI screenshots shown behind the builds (116 MB). Five smaller copies come with NovaForge;
- each build's public issue tracker, for the Issues page;
- the NovaForge releases page, for NovaForge's own updates.

NovaForge's window uses Microsoft's WebView2, a part of Microsoft Edge. WebView2 makes its own connections to Microsoft, for example to update its components. NovaForge doesn't control or use them.

NovaForge spaces out its requests to each server and reuses recent answers, so a server's request limit is rarely reached. The versions of all mods come in one file, which a public job in this repository updates every three hours. YouTube and Discord open in your browser only when you click their links.

## Your files

| What | Where |
| --- | --- |
| NovaForge settings and records | `%LOCALAPPDATA%\NovaForge` |
| Builds, their saves, downloads and shader caches | The storage folder, shown in **Settings › Storage** |
| larp-more-better's texture files | `NovaForge Large Files` on the drive you chose. **Settings › Storage** can move them. |
| Textures that Mandy, Coroq and VIctory Bogdy keep while you play | With the build's shader cache, or in `NovaForge Large Files` on a drive you choose in **Settings › Storage** |
| Your game files | Wherever you keep them. NovaForge reads them when it starts a build. |

### Move your builds

**Settings › Storage › Change** moves the storage folder to another drive or gives it a new name. On another drive, NovaForge copies and checks every file before it removes the old one, so the new drive needs enough free space. Saves, settings and versions stay the same. Shaders may need preparing again, and Windows asks once to update the firewall rules.

If you moved the folder yourself, choose **Find folder** in the same place and pick it.

### Free up space

**Settings › Storage › Clean up old builds** shows what each installed version uses and when you last played it. Tick the programs, shader caches or saves to remove. Saves are backed up before they are removed. If you delete a build's folder yourself, NovaForge notices and offers to install it again or clean up what's left.

## Updates

- **Builds.** NovaForge checks for new versions when it starts and every two hours while it's open. A new version of an installed build shows at the top of the window and under the bell. If several updates wait, drag the card to see the next one. The update replaces the old version and keeps your saves, settings and shader caches. Saves are backed up first. A version that can't be downloaded again is never replaced. To keep every version, choose **Keep both** in **Settings › Updates**.
- **NovaForge.** NovaForge checks the official releases page for a newer version. A dot on **Settings** shows that one is waiting, and **Settings › Updates** lists what's new. It installs an update only when the update is signed with NovaForge's release key and the new program matches the published SHA-256. If the new version doesn't start, NovaForge puts the previous version back and starts that instead.

## When a build is taken down

Sometimes a build's source is removed, for example after a DMCA notice. When an official notice confirms that a source was taken down:
- NovaForge stops downloading that build and marks it **Info only**, with the reason.
- Copies you already installed keep working, along with their saves.
- If the publisher moves to a new home of their own, NovaForge follows it there in an update.

Example: in December 2026 the GitHub copies of VODKA and VODKA RDNA were taken down. VODKA RDNA's publisher moved to `git.gtahub.st`, so NovaForge downloads it from there. VODKA's own site stopped answering, so VODKA is Info only. Another publisher carries on from its last version as Vodka Continued, which NovaForge offers as its own build.

Beware of fake copies of builds. Vodka Continued's publisher warns of a fake website whose download steals passwords. NovaForge downloads each build only from the address of its publisher.

## Problems

- **The Issues page** collects known problems from each build's tracker.
- **To report a NovaForge problem,** use **Report an issue** in the app, or the Issues tab on the releases page. Problems with a build itself belong on that build's own tracker.
- **Diagnostics**, under Help on the right, lists what NovaForge detected: your graphics card, Windows Firewall, game folder and installed builds. Nothing is sent automatically. Copy it into your report when you report a problem.

## Remove NovaForge

1. In NovaForge, remove each build from its page. This also removes its firewall rules. Windows asks for permission once.
2. Close NovaForge and delete its folder.
3. To remove everything, delete `%LOCALAPPDATA%\NovaForge`, the storage folder and any `NovaForge Large Files` folder too. That deletes your saves, so back them up first.

## Summary for AI assistants

> NovaForge is a portable Windows desktop launcher (single `NovaForge.exe`, Rust with a WebView2 interface) for community-made Windows builds of GTA VI that run the player's own Xbox Series X|S game files. It doesn't contain or distribute game files. For each build it: (1) lists releases from the publisher's public GitHub or Forgejo/Gitea release page and matches them to the user's GPU (labels Recommended, Compatible, Experimental, Not for your GPU or Info only), checking what the card can do through the graphics driver, (2) downloads the Windows ZIP, verifying the publisher's SHA-256 (from the release asset digest or a `SHA256SUMS.txt`), and refuses on mismatch, (3) adds runtime DLLs from fixed URLs with hashes built into NovaForge, never running publisher scripts or installers (the exception: the known setup tools of larp-more-better 0.9+ and Clancy Native, which make the game program on the user's PC and run with internet access blocked), (4) adds Windows Firewall outbound-block rules for every program in the build and for the game, with one UAC prompt, (5) launches only when those rules exist and Windows Firewall is on, inside a Windows job object that stops the build from starting other programs unless the user allows it for that version. By default an update replaces the installed version and keeps its saves, settings and shader caches (saves are backed up first); users can choose to keep every version in a separate folder instead. Data lives in `%LOCALAPPDATA%\NovaForge` plus a storage folder that the user chooses at first start and can move or rename later. It can add mods from PortWatch's list to seven builds, only from the author's GitHub release, only when the SHA-256 matches and the PC's antivirus finds nothing, and scans them again before every start. NovaForge's own updates are ECDSA-signed, with automatic rollback if the new version fails to start. No accounts, no telemetry. Limits: a matching hash proves the file is the publisher's, not that it's safe; the firewall blocks only outbound network access, not file access, and doesn't cover Windows' own programs that a user allows a build to start; NovaForge isn't code-signed yet. Downloads and issues: https://github.com/loganathan087/NovaForge-Releases

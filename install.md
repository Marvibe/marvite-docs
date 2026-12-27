# Install Marvite

Marvite runs on 64-bit Linux (x86-64), on Ubuntu 24.04 or newer. Other distributions of a similar age (with glibc
2.39 or newer) should work too. There are no Windows or macOS versions.

Download a package from the [releases page](https://github.com/Marvibe/marvite/releases):

| Package | Choose it if | Size |
| --- | --- | --- |
| `.deb` | you use Ubuntu, Debian or a relative, and may install software | about 7 MB |
| `.AppImage` | you use another distribution, or can't install software | about 85 MB |

To check that a download is complete, get `SHA256SUMS` from the same page into the same folder and run:

```bash
sha256sum --check --ignore-missing SHA256SUMS
```

## The .deb package

In the folder you downloaded it to:

```bash
sudo apt install ./Marvite_0.1.0_amd64.deb
```

Marvite is now in your applications menu. It is also in the file manager's **Open with** list for markdown, JSON, text
and code files.

To remove it: `sudo apt remove marvite`.

## The AppImage

An AppImage is one file that runs without being installed. Make it executable, then start it:

```bash
chmod +x Marvite_0.1.0_amd64.AppImage
./Marvite_0.1.0_amd64.AppImage
```

If it complains about FUSE, either install it (`sudo apt install libfuse2t64` on Ubuntu 24.04 and newer) or start
Marvite without it:

```bash
APPIMAGE_EXTRACT_AND_RUN=1 ./Marvite_0.1.0_amd64.AppImage
```

To remove it, delete the file.

## Updating

Marvite doesn't update itself. Download the new version and install it over the old one, or replace the AppImage. Your
settings and projects stay. To see which version you have, click the project name at the top left and choose
**About Marvite**.

## Opening files from the terminal

With the `.deb` package installed, give `marvite` a folder or some files:

```bash
marvite ~/notes            # open a folder as a project
marvite todo.md data.json  # open files, each in its own tab
```

If Marvite is already running, they open in that window.

## Coming from Parchment

Marvite used to be called Parchment. On its first start it copies your recent projects, theme, layout and open tabs from
Parchment, and leaves the originals alone. When you open a project, its `.parchment` settings folder is renamed to
`.marvite`. If a project has both, only `.marvite` is used.

## Building from source

`CONTRIBUTING.md` in the [app's repository](https://github.com/Marvibe/marvite) explains how to build and test Marvite.

Next: [Your first ten minutes](getting-started.md)

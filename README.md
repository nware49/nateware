<div align="center">

# nateware.md

**My corner of the internet: a markdown file, open in a text editor, on 45 operating systems.**

[![Live site](https://img.shields.io/badge/live-nware49.github.io%2Fnateware-0969da?style=flat-square)](https://nware49.github.io/nateware/)
[![Skins](https://img.shields.io/badge/skins-45-ff8c00?style=flat-square)](#the-skins)
[![No build step](https://img.shields.io/badge/build%20step-none-2ea043?style=flat-square)](#how-it-works)
[![GitHub stars](https://img.shields.io/github/stars/nware49/nateware?style=flat-square)](https://github.com/nware49/nateware/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/nware49/nateware?style=flat-square)](https://github.com/nware49/nateware/commits)

<img src="docs/media/tour.gif" alt="The site cycling through Windows 8, 95, XP, 7, 11, System 1, Mac OS 9, Tiger, Big Sur and Tahoe skins, with their skin pickers open" width="900" />

**[Open the site](https://nware49.github.io/nateware/)** · [Browse the skins](#the-skins) · [How it works](#how-it-works) · [Add a skin](#add-a-skin)

</div>

---

## What is this?

It's my personal site: who I am, what I'm building, what I've shipped. It's written as a
markdown file with line numbers and a blinking cursor, and that file sits in a window on a desktop.

You pick the desktop. It opens on **Windows XP**, Bliss wallpaper and all. Hit Start and the whole thing turns into
Windows 95, a 1984 Macintosh, Aqua-era Mac OS X, or macOS Tahoe's liquid glass, along with
**41 others**.

It's one HTML file, one stylesheet and one script, with no frameworks or build step. Every title bar,
Start button and dock is drawn with CSS, and so is every wallpaper except XP's Bliss photo.

## Features

- **45 skins.** Every major version of Windows (1.0 → 11) and Mac OS (System 1 → macOS 26).
- **A skin picker that matches the OS.** Windows 8 gets a full-screen Start screen with live tiles.
  Windows 95 has its vertical banner Start menu, XP its blue two-column menu, and Windows 11 a centered
  menu with an icon grid. On Mac skins it drops down from the menu bar, and on Windows 3.1 it's a Control Panel dialog.
- **A real-ish desktop.** Drag the window by its title bar. Minimize, maximize, close and restore it from
  the taskbar, the dock or a desktop icon. Double-click the title bar to zoom.
- **Shareable looks.** Add `?skin=<id>` to the URL to open a specific skin, like
  [`?skin=win95`](https://nware49.github.io/nateware/?skin=win95) or [`?skin=sys1`](https://nware49.github.io/nateware/?skin=sys1). The last skin you picked is remembered.
- **Dark mode where it existed.** Windows 10 and 11 and macOS Mojave onward get a light/dark toggle.
  Windows 95 does not.
- **Search.** Type in the picker to filter by name, codename or year (`leopard`, `luna`, `1995`).
  Arrow keys and <kbd>Enter</kbd> work too, and <kbd>Esc</kbd> closes it.
- **Phone-ready.** On a phone the window fills the screen, menus open as full-width sheets, and the
  Start screen scrolls vertically.

<div align="center">
<img src="docs/media/phones.jpg" alt="The site on a phone as Windows 95, the Windows 8 Start screen, and macOS Big Sur" width="760" />
</div>

## The skins

<div align="center">
<img src="docs/media/all-skins.jpg" alt="A grid of all 45 skins" width="900" />
</div>

Each link opens the live site in that skin.

<table>
<tr><th>Windows</th><th>Mac OS</th></tr>
<tr><td valign="top">

| Year | Skin | ID |
| ---: | --- | --- |
| 1985 | [Windows 1.0](https://nware49.github.io/nateware/?skin=win1) | `win1` |
| 1987 | [Windows 2.0](https://nware49.github.io/nateware/?skin=win2) | `win2` |
| 1992 | [Windows 3.1](https://nware49.github.io/nateware/?skin=win3) | `win3` |
| 1995 | [Windows 95](https://nware49.github.io/nateware/?skin=win95) | `win95` |
| 1998 | [Windows 98](https://nware49.github.io/nateware/?skin=win98) | `win98` |
| 2000 | [Windows 2000](https://nware49.github.io/nateware/?skin=win2000) | `win2000` |
| 2000 | [Windows Me](https://nware49.github.io/nateware/?skin=winme) | `winme` |
| 2001 | [Windows XP](https://nware49.github.io/nateware/?skin=winxp) | `winxp` |
| 2007 | [Windows Vista](https://nware49.github.io/nateware/?skin=vista) | `vista` |
| 2009 | [Windows 7](https://nware49.github.io/nateware/?skin=win7) | `win7` |
| 2012 | [Windows 8](https://nware49.github.io/nateware/?skin=win8) | `win8` |
| 2013 | [Windows 8.1](https://nware49.github.io/nateware/?skin=win81) | `win81` |
| 2015 | [Windows 10](https://nware49.github.io/nateware/?skin=win10) | `win10` |
| 2021 | [Windows 11](https://nware49.github.io/nateware/?skin=win11) | `win11` |

</td><td valign="top">

| Year | Skin | ID |
| ---: | --- | --- |
| 1984 | [System 1](https://nware49.github.io/nateware/?skin=sys1) | `sys1` |
| 1985 | [System 2](https://nware49.github.io/nateware/?skin=sys2) | `sys2` |
| 1986 | [System 3](https://nware49.github.io/nateware/?skin=sys3) | `sys3` |
| 1987 | [System 4](https://nware49.github.io/nateware/?skin=sys4) | `sys4` |
| 1987 | [System 5](https://nware49.github.io/nateware/?skin=sys5) | `sys5` |
| 1988 | [System 6](https://nware49.github.io/nateware/?skin=sys6) | `sys6` |
| 1991 | [System 7](https://nware49.github.io/nateware/?skin=sys7) | `sys7` |
| 1997 | [Mac OS 8](https://nware49.github.io/nateware/?skin=os8) | `os8` |
| 1999 | [Mac OS 9](https://nware49.github.io/nateware/?skin=os9) | `os9` |
| 2001 | [Mac OS X 10.0 Cheetah](https://nware49.github.io/nateware/?skin=cheetah) | `cheetah` |
| 2001 | [Mac OS X 10.1 Puma](https://nware49.github.io/nateware/?skin=puma) | `puma` |
| 2002 | [Mac OS X 10.2 Jaguar](https://nware49.github.io/nateware/?skin=jaguar) | `jaguar` |
| 2003 | [Mac OS X 10.3 Panther](https://nware49.github.io/nateware/?skin=panther) | `panther` |
| 2005 | [Mac OS X 10.4 Tiger](https://nware49.github.io/nateware/?skin=tiger) | `tiger` |
| 2007 | [Mac OS X 10.5 Leopard](https://nware49.github.io/nateware/?skin=leopard) | `leopard` |
| 2009 | [Mac OS X 10.6 Snow Leopard](https://nware49.github.io/nateware/?skin=snowleopard) | `snowleopard` |
| 2011 | [Mac OS X 10.7 Lion](https://nware49.github.io/nateware/?skin=lion) | `lion` |
| 2012 | [OS X 10.8 Mountain Lion](https://nware49.github.io/nateware/?skin=mountainlion) | `mountainlion` |
| 2013 | [OS X 10.9 Mavericks](https://nware49.github.io/nateware/?skin=mavericks) | `mavericks` |
| 2014 | [OS X 10.10 Yosemite](https://nware49.github.io/nateware/?skin=yosemite) | `yosemite` |
| 2015 | [OS X 10.11 El Capitan](https://nware49.github.io/nateware/?skin=elcapitan) | `elcapitan` |
| 2016 | [macOS 10.12 Sierra](https://nware49.github.io/nateware/?skin=sierra) | `sierra` |
| 2017 | [macOS 10.13 High Sierra](https://nware49.github.io/nateware/?skin=highsierra) | `highsierra` |
| 2018 | [macOS 10.14 Mojave](https://nware49.github.io/nateware/?skin=mojave) | `mojave` |
| 2019 | [macOS 10.15 Catalina](https://nware49.github.io/nateware/?skin=catalina) | `catalina` |
| 2020 | [macOS 11 Big Sur](https://nware49.github.io/nateware/?skin=bigsur) | `bigsur` |
| 2021 | [macOS 12 Monterey](https://nware49.github.io/nateware/?skin=monterey) | `monterey` |
| 2022 | [macOS 13 Ventura](https://nware49.github.io/nateware/?skin=ventura) | `ventura` |
| 2023 | [macOS 14 Sonoma](https://nware49.github.io/nateware/?skin=sonoma) | `sonoma` |
| 2024 | [macOS 15 Sequoia](https://nware49.github.io/nateware/?skin=sequoia) | `sequoia` |
| 2025 | [macOS 26 Tahoe](https://nware49.github.io/nateware/?skin=tahoe) | `tahoe` |

</td></tr>
</table>

## How it works

```
index.html   the page itself: the markdown-styled content plus the desktop markup
skins.css    the shell and every OS family, picker style and wallpaper
skins.js     the skin list, the picker, window controls, clocks and line numbers
assets/      bliss.jpg, the Windows XP wallpaper
```

- **Families, not 45 stylesheets.** Skins that share a look share a *family*: `w-9x` covers
  95/98/2000/Me, `m-aqua` covers Cheetah through Tiger, and so on. There are 17 families in all.
  Each version then adds its own wallpaper and accents.
- **All of it is driven by attributes on `<html>`.** `data-f` is the family, `data-skin` the version,
  `data-os` win or mac, and `data-theme` light or dark. CSS does everything else.
- **No flash of the wrong OS.** `skins.js` loads in `<head>` and sets those attributes before the
  first paint. Everything that needs the page body waits for `DOMContentLoaded`.
- **Wallpapers are (almost) pure CSS.** The Leopard nebula and the Yosemite peaks are stacked
  `radial-`, `linear-` and `conic-gradient`s. XP is the exception: it uses the real Bliss photo
  (`assets/bliss.jpg`), with CSS hills underneath while it loads. Each one is defined once as `--wp` and reused for the
  desktop, the picker thumbnails and the little monitor icon.
- **Retro skins use the pixel font Pixelify Sans.** Browsers only download it when a skin uses it.

## Run it locally

There's nothing to install. Clone it and open `index.html`, or serve the folder:

```bash
git clone https://github.com/nware49/nateware && cd nateware
python3 -m http.server 8000   # then open http://localhost:8000
```

It's a static site, so GitHub Pages serves it straight from the repo.

## Add a skin

1. **Register it** in the `SKINS` list at the top of `skins.js`:
   ```js
   { id: 'winnt4', os: 'win', f: 'w-9x', year: 1996, name: 'Windows NT 4.0', short: 'NT 4.0' },
   ```
   Pick an existing family (`f`) if the window style matches. Add `dark: true` if the OS had a dark mode.
2. **Give it a wallpaper** in the wallpapers section of `skins.css`:
   ```css
   [data-wp="winnt4"] { --wp: #008080; }
   ```
3. **Optional:** add version-specific accents under `[data-skin="winnt4"]`, or write a whole new family
   if the window chrome is different.

The picker, search, thumbnails and `?skin=` link all pick it up automatically.

## Also in here

- `supabase/` and `.github/workflows/supabase-keepalive.yml`: the backend from the site's old waitlist
  (a welcome-email function, plus a keepalive that stops the free-tier project from pausing). See
  [`supabase/README.md`](supabase/README.md).

## Star history

<a href="https://www.star-history.com/#nware49/nateware&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=nware49/nateware&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=nware49/nateware&type=Date" />
   <img alt="Star history chart for nware49/nateware" src="https://api.star-history.com/svg?repos=nware49/nateware&type=Date" />
 </picture>
</a>

---

<div align="center">

Built by **Nate** · [@nateware.md](https://www.instagram.com/nateware.md) · [GitHub](https://github.com/nware49) · [LinkedIn](https://www.linkedin.com/in/nware49/)

<sub>Windows and Mac OS are trademarks of Microsoft and Apple. This is a fan tribute and isn't affiliated with either company.</sub>

</div>

## Common 

**Launch options**
With Sway most games don't grab the cursor correctly and don't allow a higher resolution then 1080p.
```
PROTON_ENABLE_WAYLAND=1 gamemoderun gamescope --force-grab-cursor -w 2560 -h 1440 -r 144 -- %command%
```

**Justfile for non Steam installs**
```justfile
export STEAM_COMPAT_CLIENT_INSTALL_PATH := "~/.steam/steam"
export STEAM_COMPAT_DATA_PATH := justfile_dir()
export WINEPREFIX := justfile_dir() / "pfx"

proton_bin := home_dir() / ".steam/root/steamapps/common/Proton - Experimental/proton"

run-installer:
	"{{proton_bin}}" run {{justfile_dir()}}/...Installer.exe
	

run:
	"{{proton_bin}}" run "{{justfile_dir()}}/pfx/drive_c/...."


# Debug
run-regedit:
	wine regedit

run-wine +CMD:
	wine {{CMD}}

run-winecfg:
	winecfg

printenv:
    printenv
```


## Troubleshooting
### Long "Processing Vulkan Shaders"

Update `~/.steam/steam/steam_dev.cfg` add `unShaderBackgroundProcessingThreads X` replace X with the core count of your CPU.

```bash
$ echo "unShaderBackgroundProcessingThreads $(nproc)" >> ~/.steam/steam/steam_dev.cfg
```


## Game configs
### Hunt Showdown
**Proton** `GE-Proton11-1`
**Launch Options**
```bash
PROTON_ENABLE_WAYLAND=1 gamemoderun gamescope --force-grab-cursor -w 2560 -h 1440 -f -r 144 -- %command%
```
**Notes**
With Proton Experimental and `gamescope` i had a problem where the keyboard input did not work. 

### Mass Effect Legendary Edition
**Proton** `GE-Proton11-1`
**Launch Options**
```bash
PROTON_ENABLE_WAYLAND=1 gamemoderun gamescope --force-grab-cursor -w 2560 -h 1440 -f -r 144 -- %command%
```
**Notes**
This is one of the game where the mouse is not grabbed

### Anno 2070

This justfile has the commands to install Ubisoft connect and run Anno 2070 from it. The game sometimes fails to start -> `killall Anno5.exe` to stop it then.

```bash
export STEAM_COMPAT_CLIENT_INSTALL_PATH := "~/.steam/steam"
export STEAM_COMPAT_DATA_PATH := justfile_dir()
export WINEPREFIX := justfile_dir() / "pfx"

proton_bin := home_dir() / ".steam/root/steamapps/common/Proton - Experimental/proton"

# Get installer from: https://www.ubisoft.com/de-de/ubisoft-connect
run-installer:
	"{{proton_bin}}" run {{justfile_dir()}}/UbisoftConnectInstaller.exe
	
# Run this next to install Anno 2070.
# PROTON_FORCE_WINDOWED=1 fixes weird behavior of the ubisoft connect window, but this could be due to sway
run-ubisoft:
	PROTON_FORCE_WINDOWED=1 PROTON_USE_WINED3D11=1 WINE_CPU_TOPOLOGY=4:0,1,2,3 PROTON_SET_GAME_DRIVE=1 "{{proton_bin}}" run "{{justfile_dir()}}/pfx/drive_c/Program Files (x86)/Ubisoft/Ubisoft Game Launcher/upc.exe"

# Run this to start the game. For Sway/Tiling stop Ubisoft connect first
run:
	PROTON_ENABLE_WAYLAND=1 gamescope -w 1920 -h 1080 -r 144 -- "{{proton_bin}}" run "{{justfile_dir()}}/pfx/drive_c/Program Files (x86)/Ubisoft/Ubisoft Game Launcher/upc.exe" "-uplay_silent" "uplay://launch/22/0"

# Debug
run-regedit:
	wine regedit

run-wine +CMD:
	wine {{CMD}}

run-winecfg:
	winecfg

printenv:
    printenv
```

### Command & Conquer™ Generals Zero Hour
**Launch Options**
Run with  gamescope game does not seem to correctly start otherwise.
```bash
PROTON_ENABLE_WAYLAND=1 gamemoderun gamescope --force-grab-cursor -w 2560 -h 1440 -f -r 144 -- %command%
```
#### Generals online
```justfile
# Generals Online for C&C Generals Zero Hour (Steam) on Linux
#
# Needs: just, gamescope, protontricks, and the game installed through Steam.
# Start the game once from Steam first, so its Proton prefix exists.
#
# Any variable below can be changed per run, e.g.:
#   just width=1920 height=1080 refresh=60 run
#   just installer=/path/to/genonline_setup.exe run-installer

# Command & Conquer™ Generals Zero Hour
appid     := "2732960"
# Download the installer from: https://cdn.generals.online/genonline_setup.exe
installer := home_dir() / "Downloads/genonline_setup.exe"

# Steam library that contains the game. Change this if it is on another drive.
library   := home_dir() / ".steam/root"

# Your monitor
width     := "2560"
height    := "1440"
refresh   := "144"

prefix    := library / "steamapps/compatdata" / appid / "pfx"
launcher  := prefix / "drive_c/users/steamuser/AppData/Local/genonline/genonline_launcher.exe"

# List all recipes
default:
    @just --list --justfile "{{justfile()}}"

# 1. Install Generals Online (without gamescope the window can stay white)
# Note: I used the other open source anticheat not Easy anti cheat + no desktop entry or other shortcut
# Note: Pressing "Start the launcher" after install will close the windows without doing anything. This is an expected side effect of gamescope
run-installer:
    gamescope -W 1280 -H 800 -w 1280 -h 800 -- protontricks-launch --appid {{appid}} "{{installer}}"

# 2. Start the Generals Online launcher
run:
    gamescope -W {{width}} -H {{height}} -w {{width}} -h {{height}} -r {{refresh}} -- protontricks-launch --appid {{appid}} "{{launcher}}"

# Debug: the launcher in a small window
run-windowed:
    gamescope -W 1280 -H 800 -w 1280 -h 800 -- protontricks-launch --appid {{appid}} "{{launcher}}"

# Debug: show the launcher's log
log:
    cat "{{parent_directory(launcher)}}/logs/genonline_launcher.log"

# Debug: run a wine command in the game's prefix, e.g. `just run-wine regedit`
run-wine +CMD:
    protontricks -c 'wine {{CMD}}' {{appid}}

# Debug: open the registry editor
run-regedit: (run-wine "regedit")

# Debug: open the wine settings
run-winecfg: (run-wine "winecfg")
```

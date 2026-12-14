# Hi, I'm zipperson 👋

I build things that cross the line between software and hardware: Arduino devices, mobile apps,
web apps, and a bit of machine learning. Most of what's here started as a side project or a
competition entry and got built end to end.

![Languages](https://img.shields.io/badge/C-A8B9CC?style=flat&logo=c&logoColor=black)
![C++](https://img.shields.io/badge/C++-00599C?style=flat&logo=cplusplus&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?style=flat&logo=kotlin&logoColor=white)
![C#](https://img.shields.io/badge/C%23-512BD4?style=flat&logo=csharp&logoColor=white)
![Arduino](https://img.shields.io/badge/Arduino-00979D?style=flat&logo=arduino&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat&logo=firebase&logoColor=black)

---

## ⭐ Featured projects

### 🖐️ [robotHand](https://github.com/zipperson/robotHand)
A robot hand with five servo-driven fingers that mirrors a real hand in real time.

- **Computer vision (Python, MediaPipe):** tracks a webcam hand, computes per-finger curl from 3D joint angles, and smooths it.
- **Terminal GUI (C, ncurses):** five toggle buttons, mouse and arrow-key control, an auto mode driven by vision, and ramped servo motion.
- **Windows systems code (C):** Win32 serial port to the Arduino and a non-blocking Winsock TCP server that receives the vision stream.
- **Firmware (Arduino):** parses a simple line protocol and drives the servos.
- Includes a hidden Atari-style Asteroids game written in C.

`C` `Python` `MediaPipe` `ncurses` `Win32` `Arduino`

### 🚀 [lineFree](https://github.com/zipperson/lineFree_SaaS_Startup)
Startup competition entry: a SaaS product with a live deployment.
[Live demo](https://line-free-saa-s-startup.vercel.app)

`TypeScript` `Vercel`

### 🛡️ [textfilter](https://github.com/zipperson/textfilter) and [textfilter_web](https://github.com/zipperson/textfilter_web)
Text moderation that layers three checks: custom term lists, the Detoxify toxicity model, and a Hugging Face toxicity BERT model.
The web version wraps it in a browser interface.

`Python` `Detoxify` `Hugging Face`

### 📷 [Siyot (gFPhotoApp)](https://github.com/zipperson/gFPhotoApp)
A rule-based camera app built in Kotlin.

`Kotlin`

### 🔍 [Lost and Found with Firebase](https://github.com/zipperson/Lost-and-Found-App-using-Firebase-services)
A lost-and-found app where users post items as lost or found. It uses a Firebase database with email sign-up and authentication.

`Kotlin` `Firebase`

---

## 🔧 Arduino and hardware

| Project | What it does |
|---|---|
| [Arduino_Floodcontrol_Project](https://github.com/zipperson/Arduino_Floodcontrol_Project) | Trash diversion system that uses an ultrasonic sensor |
| [Arduino_Catapult](https://github.com/zipperson/Arduino_Catapult) | Bluetooth-controlled hobby catapult |
| [Catapult_APP](https://github.com/zipperson/Catapult_APP) | Companion web app for the catapult |
| [Arduino_AFS_Project](https://github.com/zipperson/Arduino_AFS_Project) | Arduino code for a RIM project |

## 📱 Apps and web

| Project | What it does |
|---|---|
| [poetryWebsite](https://github.com/zipperson/poetryWebsite) | Poetry site published with GitHub Pages |
| [colorCards_PartyApp](https://github.com/zipperson/colorCards_PartyApp) | Party game app for friends |
| [holidayApp](https://github.com/zipperson/holidayApp) | Answers "when is the next holiday?" (C#) |
| [photoboothApp](https://github.com/zipperson/photoboothApp) | Photobooth app made for a wedding |
| [englishclub_diceroller](https://github.com/zipperson/englishclub_diceroller) | Dice roller for an English club (GitHub Pages) |

## 📚 Learning
- [coding-interview-university](https://github.com/zipperson/coding-interview-university): a fork of the computer science study plan I'm working through.

---

<!-- SNAKES:START -->
## 🎲 Snakes & Ladders

Everyone shares this board. Click the link, submit the prefilled issue, and a GitHub Action rolls the dice for you and updates this page.

### [🎲 Roll the dice](https://github.com/zipperson/zipperson/issues/new?title=snakes%3A%20roll&body=Just%20click%20'Submit%20new%20issue'%20to%20roll%20the%20dice.)

| | | | | | | | | | |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 🏆 100 | 🐍 99→78 | 98 | 97 | 96 | 🐍 95→75 | 94 | 🐍 93→73 | 92 | 91 |
| 81 | 82 | 83 | 84 | 85 | 86 | 🐍 87→24 | 88 | 89 | 90 |
| 80 | 79 | 78 | 77 | 76 | 75 | 74 | 73 | 72 | 🪜 71→91 |
| 61 | 🐍 62→19 | 🪜 63→81 | 🐍 64→60 | 65 | 66 | 67 | 68 | 69 | 70 |
| 60 | 59 | 58 | 57 | 56 | 55 | 🐍 54→34 | 53 | 52 | 🪜 51→67 |
| 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 |
| 🪜 40→59 | 39 | 38 | 37 | 36 | 35 | 34 | 33 | 32 | 31 |
| 21 ♟️ | 22 | 23 | 24 | 25 | 26 | 27 | 🪜 28→84 | 29 | 30 |
| 🪜 20→38 | 19 | 18 | 🐍 17→7 | 16 | 15 | 14 | 13 | 12 | 11 |
| 1 | 2 | 3 | 🪜 4→14 | 5 | 6 | 7 | 8 | 🪜 9→31 | 10 |

♟️ = a player is here, 🪜 = ladder, 🐍 = snake. Reach 100 with an exact roll to win.

**Players**

- [@zipperson](https://github.com/zipperson): square 21

**Recent moves**

- @zipperson rolled a 6, moved 15 -> 21
- @zipperson rolled a 4, moved 11 -> 15
- @zipperson rolled a 5, moved 6 -> 11
- @zipperson rolled a 6, moved 0 -> 6

**Winners**

- None yet
<!-- SNAKES:END -->

---

## 📬 Contact
Open an issue on any repo, or reach out through GitHub.

<!-- Optional extras once you want them:
![Stats](https://github-readme-stats.vercel.app/api?username=zipperson&show_icons=true&hide_border=true)
![Top Langs](https://github-readme-stats.vercel.app/api/top-langs/?username=zipperson&layout=compact&hide_border=true)
-->

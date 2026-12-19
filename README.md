# Wiggle Room
**How close is your robot program to a crash?**

Hack the Future · Robotics & Physical AI, OGR Torino, 19 December 2026. Track: Checking the plan.
Team Token Mafia: Fakrul Islam, Hamid Sajjadi, Shayaan Raza Khan, Fazil Sathar.

Before an arm moves, a check can say "safe". But it only knows the cell as it was drawn. Wiggle Room tests a robot program hundreds of times in simulation, each time with a small real-life mistake, and tells the person beside the arm how much can go wrong: *"Safe, if the box stays within 1.5 cm. Check the box first."*

## What is here
| | |
|---|---|
| [drafts/wiggleroom-test-video.mp4](drafts/wiggleroom-test-video.mp4) | The 30-second idea video |
| [drafts/abstract-wiggleroom-FINAL.txt](drafts/abstract-wiggleroom-FINAL.txt) | The abstract |
| [drafts/abstract-wiggleroom.md](drafts/abstract-wiggleroom.md) | Where every number comes from, and the limits |
| [drafts/sim-kit/](drafts/sim-kit/) | The test, and our helpers for KUKA's simulator |
| [drafts/wiggleroom-test-video/](drafts/wiggleroom-test-video/) | Source of the video |
| [docs/hackathon-brief.md](docs/hackathon-brief.md) | Rules, criteria and deadlines of the event |

## Run the test
```
cd drafts/sim-kit
python -m venv .venv
.venv\Scripts\pip install mujoco numpy
.venv\Scripts\python margin_test.py iisy11.urdf example\kuka_main_run.csv
```

## What works today, and what does not yet
- **Works:** one KUKA program, checked 300 times with a box in slightly wrong places. Up to 5 cm off, 87 of 300 runs crash. It stays clear up to 1.5 cm.
- **Not built yet:** checking again automatically when the program changes, the saved record, other kinds of mistakes (a longer part, a person closer), and a screen.
- **Invented for the demo:** the box, where it stands and the size of the mistakes.
- **Model:** the movement was recorded from KUKA's simulator (an LBR iisy 6 cell); the check uses the open LBR iisy 11 model. The outer shapes of the two arms were not compared.
- It works next to the robot's own safety system and does not replace it.

## Made with
Claude (code and text) and Kokoro (voice). MuJoCo, NumPy, three.js, GSAP, HyperFrames. Robot model: [kuka_robot_descriptions](https://github.com/kroshu/kuka_robot_descriptions), Apache-2.0. The simulator helpers, the test and the first version of the video were made the night before and the morning of the event. We are not partners of KUKA.

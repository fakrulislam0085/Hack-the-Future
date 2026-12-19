# Preflight
**Safe or not, and why, before the robot moves.**

Hack the Future · Robotics & Physical AI, OGR Torino, 19 December 2026. Track: Checking the plan.
Team Token Mafia: Fakrul Islam, Hamid Sajjadi, Shayaan Raza Khan, Fazil Sathar.

A robot arm is about to move next to a person. The plan can come from a colleague, an old program or an AI model. Preflight plays the whole plan in simulation first, says in one sentence what is wrong, looks for a safer path and waits for a yes.

![Preflight says not safe: the plan passes 4 cm from the hand](docs/preflight-screen.png)

## Start it
With [uv](https://docs.astral.sh/uv/) installed:
```
cd builds/arif/preflight
uv run --with mujoco --with numpy python server.py
```
It opens http://localhost:8010. The first start needs internet, then it works offline. **With a webcam:** open http://localhost:8010/camera.html, and the hand on the screen follows yours ([how to set it up](builds/arif/preflight/README.md#find-the-hand-with-a-camera-new-optional)). More ways to start it, and all the rules: [builds/arif/preflight](builds/arif/preflight/).

## Test score
`python test_plans.py`: **9 of 10 right.** 4 of 5 faults caught, 1 missed, 0 false alarms. We wrote the plans and the expected answers ourselves. The one it missed has an object nobody told Preflight about.

## What works, and what does not yet
- **Works in simulation:** the check, the safer path, the yes, the 10 test plans and the saved checks.
- **New, early:** the camera page. We tried it today with a phone as the webcam and a real hand. It finds one hand, never an object.
- **Fixed rules decide.** On the camera page, an AI model finds where the hand is. No AI model decides what is safe or writes the sentences.
- **Our examples:** the object, the plans, and the 20 cm and 0.25 m/s rule. That rule is not a safety standard.
- **Not yet:** it has never controlled a real arm, and no user has confirmed they want it. For the KUKA arm in the room (LBR iisy 6) we wrote the path as [points to type in by hand](docs/robot-points.pdf).
- It doesn't replace the robot's own safety system or emergency stop.

## How we got here
We started the day with Wiggle Room: how far can a box move before a robot program crashes? After talking to the jury we changed to Preflight, in the same track. This repository now holds only Preflight, which was built during the event. The first idea, with the simulator helpers, test and video we made the night before and that morning, is in [an earlier version](https://github.com/fakrulislam0085/Hack-the-Future/tree/7847b45).

## Made with
Claude (code and text) and Kokoro (voice in the idea video). MuJoCo, NumPy, three.js, MediaPipe (finds the hand), GSAP, HyperFrames. Robot model: [kuka_robot_descriptions](https://github.com/kroshu/kuka_robot_descriptions), Apache-2.0. We are not partners of KUKA.

## Licence
Our own code and text: [MIT](LICENSE). The robot model and MediaPipe are Apache-2.0, and the fonts are under the SIL Open Font License; they keep their own licences.

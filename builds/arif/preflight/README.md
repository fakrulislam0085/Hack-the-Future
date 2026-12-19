# Preflight
**Safe or not, and why, before the robot moves.** Track 8, "Checking the plan". By Token Mafia.

## Start it (one command)
With [uv](https://docs.astral.sh/uv/): `uv run --with mujoco --with numpy python server.py`
With pip: `pip install -r requirements.txt`, then `python server.py`

It opens http://localhost:8010. The first start needs internet to install MuJoCo. After that it works offline.

## Try it
1. Press **Check the plan**. It says what is wrong, in one sentence.
2. Press **Find a safer path**, then **Yes, move**.
3. Drag the hand while the arm moves: the simulated move stops, because the yes was for the old scene.
4. Press **Add an object**, or **Run the 10 test plans**.

## Find the hand with a camera (new, optional)
Open http://localhost:8010/camera.html and press **Find my hand with a camera**. Any webcam works.
1. Tape a rectangle on the table, 60 cm wide and 40 cm deep. Point the camera at all of it and don't move the camera again.
2. Click its 4 corners in the picture, in the order the screen asks ([picture](../../../docs/camera-corners.png)).
3. Lay one hand flat inside it. The hand on the screen follows yours.

An AI model (Google's MediaPipe Hand Landmarker) only finds the hand. The fixed rules below still decide. If the camera sees no hand, the plan is checked against the table, the joints and the object only. If a hand appears during the move, the simulated move stops. If the camera has no picture, there is no answer. The pictures stay in the browser and are not saved. MediaPipe normally sends usage numbers to Google; the page blocks every connection except to this computer.
Limits: one hand, flat on the table. It can miss a hand, so "no hand" is not proof that nobody is there. It does not see objects or the rest of the body. Moves under 1.2 cm are ignored as camera noise.

## How it decides
`checker.py` plays the whole plan in MuJoCo, 121 positions, and measures real distances between the 3D shapes.

| Rule | Limit | Where it comes from |
|---|---|---|
| Table | no contact | geometry |
| Object | 2 cm | our example |
| Joint angles | `LIM` in `checker.py` | KUKA robot model |
| Joint speed | 200 degrees per second | the lowest joint limit in the KUKA robot model |
| Hand | never closer than 5 cm; within 20 cm, at most 0.25 m/s | our example, not a safety standard |

The path search changes the height, how close the path stays to the robot and, if needed, the speed. If nothing works, it says "No safe path". A yes counts once, for exactly one plan, hand and object, for 2 minutes.

## Test score
`python test_plans.py` gives **9 of 10 right**: 4 of 5 faults caught, 1 missed, 0 false alarms. We wrote the plans and the expected answers ourselves. The missed one has an object that nobody told Preflight about: it only checks what it knows.

## What is not real yet
- Simulation only. It has never run on a real arm.
- On the main page, the hand and the object are placed with the mouse. The camera page finds one hand, never an object.
- The sentences are fixed templates, not written by an AI model.
- It checks before the move. It doesn't replace the robot's own safety system or the emergency stop.

## Made with
Claude (code), MuJoCo, three.js, MediaPipe (hand finder, Apache-2.0), [kuka_robot_descriptions](https://github.com/kroshu/kuka_robot_descriptions) (robot model, Apache-2.0).
To change the screen, edit `src/app.js`, then run `npm i three esbuild @mediapipe/tasks-vision` and `sh build.sh`.

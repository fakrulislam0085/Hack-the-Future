# sim-kit: small helpers tested on the night before the event (19 Dec 2026, about 01:20 to 01:40)
Connectors and one proof of connection. Not the product. If we use them, say they were made before the event, with Claude.
- `sim_live.py` reads the robot's joints live from iiQWorks.Sim (read-only).
- `write_krl.py` turns a plan (JSON) into a KUKA program (.src + .dat) that the simulator imports.
- `cell_programs.py` copies the robot programs out of a .vcmx cell file.
- `live_check.py` / `CHECK.bat`: MuJoCo watches the simulator's robot for a table hit and for closeness to a hand.
- `m/`, `iisy11.urdf`: KUKA LBR iisy 11 R1300 model, Apache-2.0 (kuka_robot_descriptions).
Setup on another laptop: `python -m venv .venv`, then `.venv\Scripts\pip install mujoco numpy`.
- `margin_test.py`: the test behind the Wiggle Room video. Run: `.venv\Scripts\python margin_test.py iisy11.urdf example\kuka_main_run.csv`
- `example/kuka_main_run.csv`: KUKA's program "Main", recorded from iiQWorks.Sim with `sim_live.py`.

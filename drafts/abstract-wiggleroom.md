# Wiggle Room: how close is your robot program to a crash?
OLDER DRAFT, kept for its facts. **The text we submit is abstract-wiggleroom-FINAL.txt** (1,175 characters; the limit is 1,200). Nothing described here is built yet, except the small test behind the video.

Before a robot arm moves, a check can say "safe". But that check only knows the cell as it was drawn. In real life someone moves a box by three centimetres, and the same safe program hits it.

Wiggle Room is the release check for robot programs. It takes one program and runs it in simulation hundreds of times, each time with a small real-life mistake: the box is a little off, or turned. Then it tells the person beside the robot, in one sentence, how much can go wrong before something is hit, and what to check first: "Safe, if the box stays within 1.5 cm. Check the box first."

It is for the people who change robot programs: the integrator who sets up the cell, and the person in the factory who is responsible for it. They use it again every time the program, the part or the cell changes. The program may only run after it passes, and every result is kept, so anyone can see what was tested, when, and how much room was left. That is the product: a check that runs on every change, and a record that grows with every cell.

Geometry decides, never a language model. AI only puts the result into words. It does not replace the robot's own safety system.

By 17:15 we will run it live on KUKA's own demo program: change the program, watch the check run again, and get a new answer with its record.

## Facts behind the test video (drafts/sim-kit/margin_test.py, results in wiggleroom-test-video/src/results.json)
- Real: the movement. It is KUKA's own program "Main", recorded from iiQWorks.Sim (466 positions, 7.5 s). The sample cell has an iisy 6; our check uses KUKA's open iisy 11 R1300 model (kuka_robot_descriptions, Apache-2.0) in MuJoCo. Joint positions match; the outer shape of the two arms was not compared.
- Invented for the demo: the box (16 x 16 x 30 cm), where it stands, and the size of the mistakes (up to 5 cm, up to 10 degrees). They are not measured in a real factory.
- The arm in the film: KUKA's own 3D model, coloured like the real LBR iisy at the event (from Arif's two clips, 19 Dec). The gripper is a simple shape we drew; its size is estimated from the clips, and it is included in the check. KUKA lettering is shown because the real arm has it; we are not partners.
- Normal check: 2.0 cm free. Box moved 3 cm straight at the arm: crash.
- 300 runs each, box off by up to 1 / 2 / 3 / 5 cm: 0 / 3 / 56 / 87 crashes. The film shows the 5 cm set.
- Wiggle room: 1.8 cm in the worst direction, with any turn up to 10 degrees. We say 1.5 cm (rounded down to half a centimetre).
- Only the box moves in this test. Other mistakes (a person closer, a longer part) and the automatic re-run with a record are not built yet.
- The buyers (integrators, the person responsible for the cells) are our assumption. We have not asked any of them.
- We have not checked whether another tool already does this, beyond a quick search. Don't say "first".
- Don't say KUKA's simulator makes this mistake: the "normal check" in the film is ours, run once.
- AI tools to declare: Claude (code, text), Kokoro (voice). Music and sounds were made by code. Fonts are free Google fonts.

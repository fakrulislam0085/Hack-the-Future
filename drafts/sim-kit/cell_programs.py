import sys, zipfile, pathlib
src, out = sys.argv[1], pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
for n in zipfile.ZipFile(src).namelist():
    m = n.replace("\\", "/").lower()
    if "/krc/r1/program/" in m or m.endswith("_config.dat"): (out / pathlib.PurePosixPath(m).name).write_bytes(zipfile.ZipFile(src).read(n)); print(m.split("/")[-1])

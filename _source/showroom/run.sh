#!/bin/zsh
# ./run.sh <render.py arguments>   env: SPP, EXP
cd "${0:A:h}"; "../../../delby-3d/tools/Blender.app/Contents/MacOS/Blender" -b --python-exit-code 1 --python render.py -- "$@" 2>&1 | grep -E "^(DONE|BUILT|MODEL|INFO2|Traceback|.*Error|  File)"

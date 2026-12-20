#!/bin/zsh
# Final renders. Finished files are skipped, so run it again after an interruption.
cd "${0:A:h}"; R=$PWD/renders; mkdir -p $R/pano $R/seq; export EXP=.5
try() { local n; for n in 1 2 3 4; do ./run.sh "$@" && return 0; echo "retry $*"; done }
DOORS=(double telescopic single swing existing revolving)
[[ -f $R/hero.png ]] || SPP=160 try herostill $R/hero.png 3000
[[ -f $R/hero-m.png ]] || SPP=140 try heromob $R/hero-m.png 1400
for n in $DOORS; do [[ -f $R/seq/$n/29.png ]] || SPP=64 try seq 30 $R/seq 85 $n; done
[[ -f $R/mobseq/35.png ]] || SPP=80 try mobseq 36 $R/mobseq 1200
[[ -f $R/heroseq/35.png ]] || SPP=80 try heroseq 36 $R/heroseq 2880
SPP=90 try plates 3200 $R/plates $DOORS
[[ -f $R/court.png ]] || SPP=140 try court $R/court.png 3200
for n in centre $DOORS; do [[ -f $R/pano/$n.png ]] || SPP=64 try pano 8192 $R/pano $n; done
echo ALLDONE

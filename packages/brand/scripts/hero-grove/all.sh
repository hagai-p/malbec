#!/bin/bash
# all.sh grove.png out.jpg
P=../sr/bin/python
$P final2.py $1 x1.png 2>/dev/null; $P addm.py x1.png x2.png; $P grapes.py x2.png x3.png 2>/dev/null; $P scatter.py x3.png $2
$P -c "
import cv2
a=cv2.imread('$2');cv2.imwrite('v1.png',cv2.resize(a[560:],None,fx=.7,fy=.7,interpolation=cv2.INTER_AREA));cv2.imwrite('v2.png',a[780:1620,1300:2880])"

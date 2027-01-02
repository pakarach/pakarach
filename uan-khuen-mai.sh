#!/bin/sh
# build with the voices that are ready (mai = narrator, mia = wife, phua = husband)
set -e; cd "$(dirname "$0")"
python3 voice/merge.py vo-uan-khuen-mai-all.json "cover=mia:0,h1=mai:0,r1=,m1=mai:1,a1=phua:0,w1=mia:1,d1=,m2=mai:2,l2=,w2=mia:2,d2=,m3=mai:3,a3=phua:1,d3=,m4=mai:4,f4=,w4=mia:3,d4=,m5=mai:5,w5=mia:4,d5=,m6=mai:6,a6=phua:2,w6=mia:5,d6=,s1=mai:7,s2=mai:8" mai=vo-uan-khuen-mai.json mia=vo-uan-khuen-mia.json phua=vo-uan-khuen-phua.json
node build.js uan-khuen-mai.js uan-khuen-mai.html --kit fact,clay,cute,dhamma --data vo=vo-uan-khuen-mai-all.json --data world=world.geo.json

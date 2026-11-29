#!/bin/sh
# Records the film and encodes it. Runs detached on the render box.
FF=/home/node/w/node_modules/ffmpeg-static/ffmpeg
cd /home/node/tx && rm -rf f out && mkdir -p out
node film-rec.mjs "https://captain-transcript.vercel.app/film?rec=1" f 44 30 > film.log 2>&1
$FF -loglevel error -y -framerate 30 -i f/%05d.jpg -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -r 30 -movflags +faststart out/captain-transcript-16x9.mp4
$FF -loglevel error -y -i out/captain-transcript-16x9.mp4 -vf "fps=0.5,scale=640:-1,tile=4x5" -frames:v 1 -q:v 3 out/sheet.jpg
echo TAKE_DONE >> film.log

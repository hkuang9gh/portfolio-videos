#!/bin/bash
set -e
D=/mnt/user-data/uploads/Downloads
build() { # name frames...
  name=$1; shift
  frames=("$@"); n=${#frames[@]}
  rm -rf seg_$name; mkdir seg_$name
  list=seg_$name/list.txt; : > $list
  for i in $(seq 0 $((n-1))); do
    a=${frames[$i]}; b=${frames[$(( (i+1)%n ))]}
    ffmpeg -y -loglevel error -loop 1 -framerate 60 -t 2 -i $a -vf "format=yuv420p" -c:v libx264 -crf 14 -preset medium -r 60 seg_$name/h$i.mp4
    ffmpeg -y -loglevel error -loop 1 -framerate 60 -t 0.3 -i $a -loop 1 -framerate 60 -t 0.3 -i $b \
      -filter_complex "[0:v][1:v]blend=all_expr='A*(1-(pow(min(T/0.3\,1)\,2)*(3-2*min(T/0.3\,1))))+B*(pow(min(T/0.3\,1)\,2)*(3-2*min(T/0.3\,1)))',format=yuv420p" \
      -c:v libx264 -crf 14 -preset medium -r 60 seg_$name/t$i.mp4
    echo "file h$i.mp4" >> $list; echo "file t$i.mp4" >> $list
  done
  ffmpeg -y -loglevel error -f concat -safe 0 -i $list -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -r 60 -movflags +faststart -an ride-$name.mp4
}
build whitelabel $D/ride-whitelabel-1-off-v3.png $D/ride-whitelabel-2-eco-v3.png $D/ride-whitelabel-3-mid-v3.png $D/ride-whitelabel-4-turbo-v3.png

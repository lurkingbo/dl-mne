#!/bin/bash

SEP="-"

shopt -s nullglob
for f in *.jpg *.jpeg; do
  [ -f "$f" ] || continue
  base="${f%.*}"
  ext="${f##*.}"

  if [[ "$base" =~ ^([0-9]+)-([0-9]+)- ]]; then
    a="${BASH_REMATCH[1]}"
    b="${BASH_REMATCH[2]}"
    new="t2q${a}${SEP}t2q${b}.${ext}"
  elif [[ "$base" =~ ^([0-9]+)- ]]; then
    a="${BASH_REMATCH[1]}"
    new="t2q${a}.${ext}"
  else
    echo "Skipping: $f"
    continue
  fi

  if [[ "$f" == "$new" ]]; then
    echo "Ok: $f"
    continue
  fi

  mv -i -- "$f" "$new" && echo "$f  -->  $new"
done
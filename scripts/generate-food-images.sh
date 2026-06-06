#!/bin/bash
# Distinct placeholder images per food — replace with production photography when available.
set -e
DIR="public/images/foods"
mkdir -p "$DIR"

declare -A QUERIES=(
  ["shiro-wot"]="ethiopian+chickpea+stew"
  ["misir-kik"]="red+lentil+stew"
  ["injera-teff"]="injera+bread"
  ["chechebsa-teff"]="ethiopian+breakfast"
  ["doro-wot"]="ethiopian+chicken+stew"
  ["tibs-beef"]="ethiopian+beef"
  ["kitfo"]="kitfo+ethiopian"
  ["gomen"]="ethiopian+collard+greens"
  ["beyaynet"]="ethiopian+platter"
  ["atkilt"]="ethiopian+vegetable+stew"
  ["azifa"]="lentil+salad"
  ["kolo"]="roasted+grains"
  ["buna"]="ethiopian+coffee"
  ["kinche"]="porridge+breakfast"
  ["genfo"]="ethiopian+porridge"
  ["firfir"]="injera+food"
  ["dulet"]="ethiopian+offal"
  ["ayib"]="ethiopian+cheese"
  ["chiko"]="barley+snack"
  ["key-wot"]="lamb+stew"
  ["shai"]="ethiopian+tea"
)

for id in "${!QUERIES[@]}"; do
  curl -sL "https://source.unsplash.com/800x600/?${QUERIES[$id]}" -o "$DIR/${id}.jpg" || true
done

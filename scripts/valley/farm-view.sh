# Satellite close-up of one farm: 7.2 x 4.05 km, with the farm's pin exactly
# 50% across and 33% down (see `farmViews` in src/data/valley.js).
# Usage: farm-view.sh <name> <lat> <lon>
#   kamta 25.074750 83.640167, betari 25.042694 83.551472
# Run in ghcr.io/osgeo/gdal:ubuntu-small-latest with a work folder at /w, then
# save as WebP at 1600 and 800 px in src/assets/valley.
set -e
cd /w
export GDAL_DISABLE_READDIR_ON_OPEN=EMPTY_DIR CPL_VSIL_CURL_ALLOWED_EXTENSIONS=.tif
S=https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/44/R/QN/2026
read X Y < <(echo "$3 $2" | gdaltransform -s_srs EPSG:4326 -t_srs EPSG:32644 -output_xy)
TE=$(python3 -c "print($X-3600,$Y-4050*.67,$X+3600,$Y+4050*.33)")
gdalwarp -q -overwrite -t_srs EPSG:32644 -te $TE -ts 1600 900 -r cubicspline /vsicurl/$S/10/S2B_44RQN_20261026_0_L2A/TCI.tif $1.tif
gdal_translate -q -of PNG $1.tif $1.png

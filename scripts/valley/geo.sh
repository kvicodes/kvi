set -e
cd /w
export GDAL_DISABLE_READDIR_ON_OPEN=EMPTY_DIR CPL_VSIL_CURL_ALLOWED_EXTENSIONS=.tif
B="83.42 24.855 83.78 25.18"
C=https://copernicus-dem-30m.s3.amazonaws.com
gdalwarp -q -overwrite -t_srs EPSG:3857 -te_srs EPSG:4326 -te $B -ts 384 384 -r bilinear -ot Float32 /vsicurl/$C/Copernicus_DSM_COG_10_N24_00_E083_00_DEM/Copernicus_DSM_COG_10_N24_00_E083_00_DEM.tif /vsicurl/$C/Copernicus_DSM_COG_10_N25_00_E083_00_DEM/Copernicus_DSM_COG_10_N25_00_E083_00_DEM.tif dem.tif
S=https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/44/R/QN/2026
for x in "feb 2/S2B_44RQN_20260218_0_L2A" "may 5/S2C_44RQN_20260514_0_L2A" "oct 10/S2B_44RQN_20261026_0_L2A" "dec 12/S2B_44RQN_20261215_0_L2A"; do set -- $x
gdalwarp -q -overwrite -t_srs EPSG:3857 -te_srs EPSG:4326 -te $B -ts 1536 1536 -r average /vsicurl/$S/$2/TCI.tif $1.tif
gdal_translate -q -of PNG $1.tif $1.png
done
python3 - <<'P'
from osgeo import gdal;import numpy as np
a=gdal.Open('/w/dem.tif').ReadAsArray();print(a.shape,a.min(),a.max(),np.percentile(a,[5,25,50,75,95]))
P

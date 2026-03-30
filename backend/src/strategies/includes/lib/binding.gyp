{
  "targets": [{
    "target_name": "ema",
    "sources": [ "ema.c" ],
    "include_dirs": [
      "<!@(node -p \"require('node-addon-api').include\")"
    ],
    "defines": [ "NAPI_VERSION=8" ]
  }]
}

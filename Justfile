# Http server port
http_port := "8100"
scratch_port := "8200"

# List commands
help:
  just -l

# Run local http server 
serve:
  python3 -m http.server {{http_port}}

# Run local http server scratch site
vue:
  cd scratch/vue-pico && python3 -m http.server {{scratch_port}}

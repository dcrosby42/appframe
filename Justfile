# Http server port
http_port := "8100"

# List commands
help:
  just -l

# Run local http server 
serve:
  python3 -m http.server {{http_port}}

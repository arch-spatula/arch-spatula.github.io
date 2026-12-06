set positional-arguments

# Nix 개발 셸에 진입합니다. 예: just shell --command codex --version
shell *args:
    nix develop 'path:.' "$@"

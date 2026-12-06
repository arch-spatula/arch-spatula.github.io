{
  description = "Development environment for arch-spatula.github.io";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }:
    let
      system = "x86_64-linux";
      pkgs = import nixpkgs {
        inherit system;
        config.allowUnfreePredicate = pkg: nixpkgs.lib.getName pkg == "claude-code";
      };
    in
    {
      devShells.${system}.default = pkgs.mkShell {
        npm_config_manage_package_manager_versions = "false";
        PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = "${pkgs.chromium}/bin/chromium";

        packages = with pkgs; [
          codex
          (claude-code.override {
            manifest = {
              version = "2.1.326";
              platforms.linux-x64 = {
                binary = "claude.zst";
                checksum = "8a6e8f4fdc137f93359285d0677640dcd73e67a35ffabeab8c042d433d685abd";
              };
            };
          })
          nodejs_24
          pnpm_10
          just
        ];
      };
    };
}

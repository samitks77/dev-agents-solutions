#!/usr/bin/env bash
set -euo pipefail

install_dir="${HOME}/dsecops-squad"
persona="full-purview"
source_path=""
repository="${DSECOPS_SQUAD_REPOSITORY:-}"
ref="main"
initialize_git=false
while (($#)); do
  case "$1" in
    --dir|--persona|--source|--repository|--ref)
      if (($# < 2)) || [[ -z "$2" ]]; then
        printf 'Missing value for %s\n' "$1" >&2
        exit 1
      fi
      case "$1" in
        --dir) install_dir="$2" ;;
        --persona) persona="$2" ;;
        --source) source_path="$2" ;;
        --repository) repository="$2" ;;
        --ref) ref="$2" ;;
      esac
      shift 2 ;;
    --git) initialize_git=true; shift ;;
    --help)
      printf '%s\n' 'Usage: bash install.sh [--dir <path>] [--persona <id>] [--source <checkout> | --repository <https-git-url>] [--ref <ref>] [--git]'
      exit 0 ;;
    *) printf 'Unknown option: %s\n' "$1" >&2; exit 1 ;;
  esac
done

command -v node >/dev/null || { printf 'Node.js 22+ is required.\n' >&2; exit 1; }
major="$(node -p "process.versions.node.split('.')[0]")"
((major >= 22)) || { printf 'Node.js 22+ is required.\n' >&2; exit 1; }
if [[ -n "$source_path" && -n "$repository" ]]; then
  printf 'Use --source OR --repository, not both.\n' >&2
  exit 1
fi

download_root=""
cleanup() {
  if [[ -n "$download_root" && -d "$download_root" ]]; then
    case "$download_root" in
      "${TMPDIR:-/tmp}"/dsecops-squad.*) rm -r -- "$download_root" ;;
      *) printf 'Refusing cleanup outside the installer-owned download.\n' >&2; return 1 ;;
    esac
  fi
}
trap cleanup EXIT

if [[ -n "$repository" ]]; then
  [[ "$repository" =~ ^https://[^/@]+/[^[:space:]]+$ ]] || { printf 'An HTTPS Git URL without credentials is required.\n' >&2; exit 1; }
  [[ "$ref" =~ ^[A-Za-z0-9][A-Za-z0-9._/-]*$ ]] || { printf 'Invalid Git ref.\n' >&2; exit 1; }
  command -v git >/dev/null || { printf 'Git is required for repository downloads.\n' >&2; exit 1; }
  download_root="$(mktemp -d "${TMPDIR:-/tmp}/dsecops-squad.XXXXXXXX")"
  source_path="$download_root/source"
  git clone --depth 1 --single-branch --branch "$ref" -- "$repository" "$source_path"
  if [[ -f "$source_path/solutions/dsecops-squad/cli/index.js" ]]; then
    source_path="$source_path/solutions/dsecops-squad"
  fi
elif [[ -z "$source_path" ]]; then
  script_path="${BASH_SOURCE[0]:-}"
  if [[ -z "$script_path" || ! -f "$script_path" ]]; then
    printf 'Run from a checkout/release, or provide --source or --repository.\n' >&2
    exit 1
  fi
  source_path="$(cd -- "$(dirname -- "$script_path")" && pwd)"
fi

node "$source_path/cli/index.js" init "$install_dir" --persona "$persona" --no-interactive
if [[ "$initialize_git" == true ]]; then
  git -C "$install_dir" init --quiet
fi
(cd -- "$install_dir" && node cli/index.js doctor)
printf '\nInstalled without global tools, tenant access, or a Git remote.\n'
printf 'cd %q\ncopilot --agent dsecops-squad\n' "$install_dir"

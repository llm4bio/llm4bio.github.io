#!/bin/zsh
# Double-click on macOS to update only the public Skills snapshot on main.
set -eu
set -o pipefail

site='https://github.com/llm4bio/llm4bio.github.io.git'
page='https://llm4bio.github.io/skills/'
checkout=$(mktemp -d "${TMPDIR:-/tmp}/llm4bio-stars.XXXXXXXX")
trap 'rm -rf -- "$checkout"' EXIT
trap 'print -u2 "更新中断，请检查上面的错误信息。"' ZERR

print '正在读取 LLM4Bio 最新目录和原仓库映射…'
git clone --quiet --depth 1 --filter=blob:none --no-checkout --branch main "$site" "$checkout"
cd "$checkout"
git sparse-checkout set --no-cone '/skills/directory.json' '/skills/stars.json' '/scripts/skill_repositories.json' '/scripts/update_skill_stars.py'
git checkout --quiet main
print '正在从 GitHub 核对 Star 数，通常需要几分钟…'
python3 scripts/update_skill_stars.py
git add -- skills/stars.json
git -c user.name=llm4bio -c user.email=19902238+llm4bio@users.noreply.github.com commit --quiet -m 'Refresh upstream repository stars for Skills' -- skills/stars.json
git push origin HEAD:main
print '已推送榜单。正在等待 GitHub Pages 发布…'
revision=$(git rev-parse --short HEAD)
for attempt in {1..40}; do
  if curl -fsSL --max-time 12 -o deployed.json "${page}stars.json?rev=$revision&check=$attempt" &&
      cmp -s skills/stars.json deployed.json; then
    print "已核对线上数据。打开 ${page}?rank=stars 查看。"
    exit 0
  fi
  sleep 6
done
print -u2 "GitHub 已收到更新，Pages 尚未核实。发布状态请见 https://github.com/llm4bio/llm4bio.github.io/actions"
exit 2

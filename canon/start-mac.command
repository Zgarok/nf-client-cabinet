#!/bin/zsh
# Start the companion next to this file. The key stays in the Node process.
cd -- "${0:A:h}" || exit 1
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
if [[ ! -f server.mjs ]]; then
  print 'Распакуйте архив целиком. Файлы start-mac.command и server.mjs должны лежать рядом.'
  exit 1
fi
if ! command -v node >/dev/null || ! node -e 'process.exit(Number(process.versions.node.split(".")[0])>=22 ? 0 : 1)'; then
  print 'Установите Node.js 22 или новее с https://nodejs.org/ и снова откройте этот файл.'
  exit 1
fi
print 'Канон клиента · чат с ИИ'
print 'Ключ можно создать на https://platform.openai.com/api-keys'
print 'Пока работает чат, оставьте это окно открытым.'
exec node ./server.mjs

// 在源码目录运行 node build.cjs 即可打包，不依赖第三方模块。
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname, 'dist')
const read = file => fs.readFileSync(path.join(root, file))
let html = read('index.html').toString('utf8')
const files = fs.readdirSync(root).filter(name => name.endsWith('.webp'))
for (const file of files) {
  const data = 'data:image/webp;base64,' + read(file).toString('base64')
  html = html.replaceAll(JSON.stringify(file), JSON.stringify(data))
}
if (html.includes('.webp"')) throw Error('存在未打包的图片，请检查 assets 清单')
fs.writeFileSync(path.join(__dirname, 'Valentine-Dates.html'), html)
console.log('已生成 Valentine-Dates.html，共 ' + files.length + ' 个图片文件')

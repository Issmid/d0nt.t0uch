const test = require('node:test')
const assert = require('node:assert/strict')
const {mark} = require('./watermark.js')
const fs = require('node:fs')
test('Nama UTF-8 tetap terbaca dan perubahan bit terdeteksi', () => {
  const data = new Uint8Array(576*4).fill(255)
  mark(data,'Dina 🎨')
  assert.equal(mark(data),'Dina 🎨')
  data[302] ^= 1
  assert.equal(mark(data),undefined)
})
test('Tolak kapasitas kurang dan nama terlalu panjang', () => {
  const data = new Uint8Array(576*4).fill(255)
  assert.throws(()=>mark(data,'a'.repeat(65)),/panjang/)
  data[3]=0
  assert.throws(()=>mark(data,'Dina'),/576/)
})
test('Semua sumber rilis unik dan berbentuk pemilik/repo', () => {
  const sources = new Function(fs.readFileSync('sources.js','utf8')+'\nreturn releaseSources')()
  assert.ok(sources.length)
  assert.equal(new Set(sources.map(s=>s.toLowerCase())).size,sources.length)
  for(const s of sources) assert.match(s,/^[a-z0-9-]+\/[a-z0-9_.-]+$/i)
})


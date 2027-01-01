
function checksum(bytes){let h=0x811c9dc5;for(let byte of bytes)h=Math.imul(h^byte,16777619);return h>>>0}
function mark(data,name){
 const bytes=new Uint8Array(72),view=new DataView(bytes.buffer)
 if(name){
 const msg=new TextEncoder().encode(name)
 if(msg.length>64)throw Error('Nama terlalu panjang untuk tanda tersembunyi. Gunakan maksimal 64 byte.')
 bytes.set([74,75,1,msg.length]);bytes.set(msg,4);view.setUint32(68,checksum(bytes.subarray(0,68)))
 }
 let bit=0
 for(let k=2;k<data.length&&bit<576;k+=4){
 if(data[k+1]!==255)continue
 if(name)data[k]=(data[k]&254)|((bytes[bit>>3]>>(bit%8))&1)
 else bytes[bit>>3]|=(data[k]&1)<<(bit%8)
 bit++
 }
 if(name&&bit<576)throw Error('Perlu 576 piksel tanpa transparansi. Matikan tanda tersembunyi.')
 if(bit===576&&bytes[0]===74&&bytes[1]===75&&bytes[2]===1&&bytes[3]<=64&&view.getUint32(68)===checksum(bytes.subarray(0,68)))return new TextDecoder().decode(bytes.slice(4,4+bytes[3]))
}

if(typeof module!=="undefined") module.exports={mark}

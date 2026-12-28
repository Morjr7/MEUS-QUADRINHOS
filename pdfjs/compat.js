// Alguns navegadores ainda não implementam as conversões binárias do Uint8Array.
if(!Uint8Array.prototype.toHex)Object.defineProperty(Uint8Array.prototype,'toHex',{
 configurable:true,writable:true,value:function(){
  let text=''
  for(const byte of this)text+=byte.toString(16).padStart(2,'0')
  return text
 }
})
if(!Uint8Array.fromBase64)Uint8Array.fromBase64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
if(!Uint8Array.prototype.toBase64)Object.defineProperty(Uint8Array.prototype,'toBase64',{
 configurable:true,writable:true,value:function(){
  let raw=''
  for(let i=0;i<this.length;i+=8192)raw+=String.fromCharCode(...this.subarray(i,i+8192))
  return btoa(raw)
 }
})
if(!Promise.withResolvers)Promise.withResolvers=function(){
 let resolve,reject
 const promise=new Promise((yes,no)=>{resolve=yes;reject=no})
 return {promise,resolve,reject}
}

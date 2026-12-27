class Capture extends AudioWorkletProcessor {
 constructor(){super();this.buf=new Float32Array(3200);this.i=0;this.port.onmessage=()=>{this.done=true;if(this.i)this.port.postMessage(this.buf.slice(0,this.i));this.port.postMessage(null)}}
 process([input]){
 if(this.done)return false
 for(const x of input[0]||[]){
 this.buf[this.i++]=x
 if(this.i===3200){this.port.postMessage(this.buf);this.i=0}
 }
 return true
 }
}
registerProcessor('capture',Capture)

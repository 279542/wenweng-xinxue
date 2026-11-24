/* 真实剧情返回：每个可恢复步骤提供自己的重建函数。 */
(()=>{
'use strict';
const stage=document.getElementById('stage');
const stack=[];
let suspended=false, restoring=null;
const button=document.createElement('button');
button.type='button';button.className='dialogue-review-button';button.textContent='‹ 返回';button.setAttribute('aria-label','返回上一画面');button.hidden=true;stage.appendChild(button);
function sync(){button.hidden=suspended||stack.length<2||restoring!==null;button.disabled=restoring!==null}
function visit(key,restore){
 if(typeof key!=='string'||typeof restore!=='function')return;
 if(restoring!==null){if(key!==restoring)return;restoring=null;if(stack.length)stack[stack.length-1]={key,restore};else stack.push({key,restore})}
 else if(stack.length&&stack[stack.length-1].key===key)stack[stack.length-1]={key,restore};
 else stack.push({key,restore});
 suspended=false;sync();
}
function suspend(){suspended=true;sync()}
function reset(){stack.length=0;restoring=null;suspended=false;sync()}
button.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(restoring!==null||stack.length<2)return;stack.pop();const previous=stack[stack.length-1];restoring=previous.key;suspended=false;sync();try{const result=previous.restore();if(result&&typeof result.catch==='function')result.catch(error=>{restoring=null;sync();console.error('返回画面失败',error)})}catch(error){restoring=null;sync();console.error('返回画面失败',error)}});
window.WenwengNav={visit,suspend,reset};
/* 留住旧调用的兼容接口；不再显示文字回看。 */
window.WenwengDialogueReview={begin(){},end(){},interaction(){}};
})();

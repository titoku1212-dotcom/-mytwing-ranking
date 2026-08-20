const AFFILIATE_URL="https://link.affiliate.myfans.jp/r/KYZdtirZ5rmoDMHDSZyjbCcz";

/*
  API接続後は /api/ranking が配列を返すようにしてください。
  想定フィールド:
  rank,name,username,profile_image_url,media_url,text,like_count,retweet_count,time
*/
const demo=[
 {name:"extrastudio",username:"extrastudio1",text:"人気投稿のサンプルです。実データ接続後はX APIの取得結果がここに表示されます。",like_count:11,retweet_count:0},
 {name:"クリエイター 02",username:"creator02",text:"ランキングカードをスマホ向けにコンパクト表示しています。",like_count:7,retweet_count:2},
 {name:"クリエイター 03",username:"creator03",text:"本文は最大2行まで表示し、一覧性を高めています。",like_count:5,retweet_count:0},
 {name:"クリエイター 04",username:"creator04",text:"画像・ボタンをタップするとアフィリエイトリンクへ移動します。",like_count:3,retweet_count:0},
 {name:"クリエイター 05",username:"creator05",text:"24時間ランキングのサンプル表示です。",like_count:1,retweet_count:0}
];

function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(items){
 const el=document.querySelector("#ranking"); document.querySelector("#count").textContent=items.length+"件";
 el.innerHTML=items.map((x,i)=>`
 <article class="card">
  <div class="rank">${x.rank||i+1}位</div>
  ${x.media_url?`<a href="${AFFILIATE_URL}"><img class="thumb" src="${esc(x.media_url)}" alt=""></a>`:`<a class="thumb noimg" href="${AFFILIATE_URL}">画像なし</a>`}
  <div class="info">
   <div class="author">${x.profile_image_url?`<img class="avatar" src="${esc(x.profile_image_url)}">`:""}<div class="names"><div class="name">${esc(x.name)}</div><div class="handle">@${esc(x.username)}</div></div></div>
   <span class="time">${esc(x.time||"")}</span>
   <div class="text">${esc(x.text)}</div>
   <div class="bottom"><span class="stats">♥ <b>${x.like_count||0}</b>　↻ ${x.retweet_count||0}</span><a class="affiliate" href="${AFFILIATE_URL}">MyFANsを見る ↗</a></div>
  </div>
 </article>`).join("");
}
async function load(){
 try{const r=await fetch("/api/ranking"); if(!r.ok)throw 0; render(await r.json())}catch(e){render(demo)}
 document.querySelector("#updated").textContent="最終更新 "+new Date().toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
}
load();
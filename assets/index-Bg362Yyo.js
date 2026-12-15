(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={zh:{title:`籃球<b>戰術板</b>`,move:`移動`,run:`跑位`,drib:`運球`,pass:`傳球`,scr:`掩護`,erase:`擦除`,undo:`復原`,redo:`重做`,clearLines:`清除線條`,reset:`重設位置`,steps:`步驟`,play:`播放`,stop:`停止`,addStep:`下一步`,delStep:`刪除此步`,court:`球場`,half:`半場`,full:`全場`,mini:`小籃球`,fiba:`一般 FIBA`,defense:`顯示防守`,hint:`選工具後在球場上用手指畫線。按「下一步」，球員會走到線的終點、球會傳到傳球線終點。`,note:`小籃球球場依 JBA 2026 ミニバス規則：沒有三分線、罰球線距籃板 4 m、籃框高 2.6 m。規則沒寫籃板離端線多遠，這裡沿用一般球場的 1.2 m。JBA 規定 U12 只能人盯人，不能區域聯防，所以防守範例都是人盯人。`,samples:`戰術範例`,open:`開啟`,del:`刪除`,sure:`確定刪除？`,name:`戰術名稱`,untitled:`未命名戰術`,step:`步驟`,deleted:`已刪除`,blankH:`空白半場`,blankF:`空白全場`,court_aria:`球場`,teamPlays:`球隊戰術`,search:`搜尋戰術名稱`,allCats:`全部`,noCat:`未分類`,noPlays:`球隊還沒有戰術。畫好後按「儲存」就會出現在這裡。`,noMatch:`找不到符合的戰術。`,savePanel:`儲存到球隊`,cat:`分類`,memo:`說明（教練看得到）`,save:`儲存`,saveCopy:`另存一份`,newPlay:`新戰術`,savedOk:`已儲存「%」`,saveFail:`儲存失敗：%`,notYours:`這是「%」的戰術，你只能另存一份。`,by:`作者`,updated:`更新`,mine:`我的`,loading:`讀取中…`,offline:`目前離線，變更會在連線後自動上傳。`,loadFail:`讀取失敗：%`,share:`分享代碼`,shareHint:`複製後貼到 LINE，對方在「匯入代碼」貼上就能開啟這個戰術。`,copy:`複製`,copied:`已複製`,importCode:`匯入代碼`,importHint:`貼上別人分享的戰術代碼。`,doImport:`匯入`,badCode:`代碼無法讀取，請確認有完整複製。`,imported:`已匯入「%」，按「儲存」才會存到球隊。`,close:`關閉`,signIn:`登入`,signOut:`登出`,signInGoogle:`用 Google 帳號登入`,email:`Email`,password:`密碼（6 字以上）`,signInEmail:`用 Email 登入`,signUpEmail:`用 Email 註冊`,forgot:`忘記密碼`,resetSent:`已寄出重設密碼信到 %`,displayName:`你的名字（隊上看得到）`,welcome:`教練專用戰術板`,welcomeSub:`登入後加入球隊，就能和其他教練共用戰術。`,noTeam:`你還沒有加入球隊`,createTeam:`建立新球隊`,teamName:`球隊名稱`,joinTeam:`用邀請碼加入`,inviteCode:`邀請碼`,join:`加入`,joined:`已加入「%」`,badInvite:`邀請碼不對或已失效，請向球隊管理者要新的。`,team:`球隊`,members:`成員`,owner:`管理者`,coach:`教練`,invite:`邀請教練`,inviteHint:`把這個連結傳給教練，對方登入後就會加入球隊。`,newCode:`換一組邀請碼`,newCodeSure:`舊的連結會失效，確定？`,remove:`移出`,removeSure:`確定移出？`,leave:`退出球隊`,leaveSure:`確定退出？`,switchTeam:`切換球隊`,installHint:`在手機上「加到主畫面」，就能像 app 一樣開啟。`,localMode:`本機模式：戰術只存在這台裝置。`},ja:{title:`バスケ<b>作戦ボード</b>`,move:`移動`,run:`走る`,drib:`ドリブル`,pass:`パス`,scr:`スクリーン`,erase:`消す`,undo:`元に戻す`,redo:`やり直す`,clearLines:`線を全部消す`,reset:`配置リセット`,steps:`ステップ`,play:`再生`,stop:`停止`,addStep:`次のステップ`,delStep:`このステップ削除`,court:`コート`,half:`ハーフ`,full:`オール`,mini:`ミニバス`,fiba:`一般 FIBA`,defense:`ディフェンス表示`,hint:`ツールを選んでコート上を指でなぞると線が引けます。「次のステップ」で選手は線の終点へ、ボールはパスの終点へ移動します。`,note:`ミニバスのコートは JBA 2026 ミニバスケットボール競技規則に準拠：3ポイントラインなし、フリースローラインはバックボードから 4 m、リング高 2.6 m。バックボードとエンドラインの距離は規則に記載がないため一般コートと同じ 1.2 m にしています。JBA規定でU12はゾーンディフェンス禁止のため、守備のサンプルはすべてマンツーマンです。`,samples:`サンプル`,open:`開く`,del:`削除`,sure:`本当に削除？`,name:`作戦名`,untitled:`無題の作戦`,step:`ステップ`,deleted:`削除しました`,blankH:`空のハーフコート`,blankF:`空のオールコート`,court_aria:`コート`,teamPlays:`チームの作戦`,search:`作戦名で検索`,allCats:`すべて`,noCat:`未分類`,noPlays:`まだ作戦がありません。描いて「保存」するとここに表示されます。`,noMatch:`該当する作戦がありません。`,savePanel:`チームに保存`,cat:`分類`,memo:`説明（コーチ全員に表示）`,save:`保存`,saveCopy:`コピーを保存`,newPlay:`新規作戦`,savedOk:`「%」を保存しました`,saveFail:`保存できませんでした：%`,notYours:`「%」さんの作戦です。コピーとして保存できます。`,by:`作成`,updated:`更新`,mine:`自分`,loading:`読み込み中…`,offline:`オフラインです。接続が戻ると自動でアップロードします。`,loadFail:`読み込めませんでした：%`,share:`共有コード`,shareHint:`コピーしてLINEに貼ってください。相手が「コードを読み込む」に貼るとこの作戦が開きます。`,copy:`コピー`,copied:`コピーしました`,importCode:`コードを読み込む`,importHint:`共有された作戦コードを貼ってください。`,doImport:`読み込む`,badCode:`コードを読み込めません。全部コピーできているか確認してください。`,imported:`「%」を読み込みました。「保存」でチームに保存されます。`,close:`閉じる`,signIn:`ログイン`,signOut:`ログアウト`,signInGoogle:`Googleでログイン`,email:`メール`,password:`パスワード（6文字以上）`,signInEmail:`メールでログイン`,signUpEmail:`メールで新規登録`,forgot:`パスワードを忘れた`,resetSent:`%にパスワード再設定メールを送りました`,displayName:`名前（チームに表示）`,welcome:`コーチ用作戦ボード`,welcomeSub:`ログインしてチームに参加すると、コーチ同士で作戦を共有できます。`,noTeam:`まだチームに参加していません`,createTeam:`チームを作成`,teamName:`チーム名`,joinTeam:`招待コードで参加`,inviteCode:`招待コード`,join:`参加`,joined:`「%」に参加しました`,badInvite:`招待コードが違うか、無効になっています。管理者に新しいコードをもらってください。`,team:`チーム`,members:`メンバー`,owner:`管理者`,coach:`コーチ`,invite:`コーチを招待`,inviteHint:`このリンクをコーチに送ってください。ログインするとチームに参加できます。`,newCode:`招待コードを変更`,newCodeSure:`古いリンクは使えなくなります。よろしいですか？`,remove:`外す`,removeSure:`本当に外しますか？`,leave:`チームを抜ける`,leaveSure:`本当に抜けますか？`,switchTeam:`チーム切替`,installHint:`スマホで「ホーム画面に追加」すると、アプリのように開けます。`,localMode:`ローカルモード：作戦はこの端末だけに保存されます。`}},t=[[`two`,`二人配合`,`2人の連携`],[`off`,`無球掩護`,`オフボールスクリーン`],[`mo`,`五人外線輪轉`,`5アウト`],[`fb`,`快攻`,`速攻`],[`in`,`發球戰術`,`スローイン`],[`pb`,`破解壓迫防守`,`プレス・ブレイク`],[`def`,`人盯人防守`,`マンツーマンDF`],[`etc`,`其他`,`その他`]];Object.assign(e.zh,{haveLogin:`我已經在別的裝置登入過`,haveLoginHint:`在原本的裝置打開右上角名字 →「在其他裝置登入」，複製登入碼貼在這裡。`,otherDevice:`在其他裝置登入`,otherDeviceHint:`這是你個人的登入碼，貼到新手機或平板就能用同一個身分。不要給別人。`,renamed:`已更新名字`,rotated:`已換新邀請碼，舊連結失效。`,removed:`已移出`,lastSeen:`最近使用`,demo:`試用模式：資料只存在這台裝置。試用邀請碼 %1，管理者代碼 %2。`,networkErr:`連不上伺服器，請稍後再試。`,conflict:`這個戰術剛被別人改過。已幫你另存一份，原本的沒有被覆蓋。`,stale:`顯示的是上次讀到的資料。`,retry:`重新整理`,signOutSure:`確定登出？登出後要用邀請碼或登入碼才能再進來。`,unsaved:`未儲存`,saving:`儲存中…`}),Object.assign(e.ja,{haveLogin:`別の端末でログイン済みの方`,haveLoginHint:`元の端末で右上の名前 →「別の端末でログイン」のログインコードをコピーして貼ってください。`,otherDevice:`別の端末でログイン`,otherDeviceHint:`あなた専用のログインコードです。新しいスマホやタブレットに貼ると同じアカウントで使えます。他の人には渡さないでください。`,renamed:`名前を変更しました`,rotated:`招待コードを変更しました。古いリンクは使えません。`,removed:`外しました`,lastSeen:`最終利用`,demo:`お試しモード：データはこの端末だけに保存されます。お試し招待コード %1、管理者コード %2。`,networkErr:`サーバーにつながりません。しばらくしてからもう一度お試しください。`,conflict:`この作戦は他の人がたった今変更しました。上書きせず、コピーとして保存しました。`,stale:`前回読み込んだデータを表示しています。`,retry:`再読み込み`,signOutSure:`ログアウトしますか？再び入るには招待コードかログインコードが必要です。`,unsaved:`未保存`,saving:`保存中…`}),Object.assign(e.zh,{castH:`球員（1～5 號）`,none:`—`,editRoster:`編輯球員名單`,roster:`球員名單`,rosterHint:`只填名字或暱稱，背號可不填。名單存在球隊的 Google 試算表，隊上教練都看得到，所以不要填生日、學校等其他資料。`,num:`背號`,playerName:`名字或暱稱`,add:`加入`,edit:`修改`,update:`更新`,cancel:`取消`,noPlayers:`還沒有球員，先在下面加入。`,badNum:`背號請填 0～99。`,tooManyPlayers:`名單最多 60 人。`,playerSaved:`已更新名單`,signInFirst:`登入後才能編輯名單。`}),Object.assign(e.ja,{castH:`選手（1〜5番）`,none:`—`,editRoster:`選手名簿を編集`,roster:`選手名簿`,rosterHint:`名前かニックネームだけを入力してください（背番号は任意）。名簿はチームのGoogleスプレッドシートに保存され、チームのコーチ全員が見られます。誕生日や学校などは入れないでください。`,num:`背番号`,playerName:`名前・ニックネーム`,add:`追加`,edit:`編集`,update:`更新`,cancel:`キャンセル`,noPlayers:`まだ選手がいません。下で追加してください。`,badNum:`背番号は0〜99で入力してください。`,tooManyPlayers:`名簿は60人までです。`,playerSaved:`名簿を更新しました`,signInFirst:`ログインすると名簿を編集できます。`}),Object.assign(e.zh,{bulkH:`一次貼上整份名單`,bulkHint:`一行一個人：名字和背號之間用 Tab 或空白隔開（從試算表複製兩欄貼上即可）。名字已經在名單裡的，只會更新背號。`,bulkGo:`全部加入`,bulkBad:`這幾行看不懂，請檢查：%`,bulkDone:`已加入或更新 % 人`}),Object.assign(e.ja,{bulkH:`名簿をまとめて貼り付け`,bulkHint:`1行に1人：名前と背番号をタブかスペースで区切ってください（スプレッドシートの2列をコピーして貼るだけでOK）。名簿にすでにいる名前は背番号だけ更新します。`,bulkGo:`まとめて追加`,bulkBad:`次の行を読み取れません：%`,bulkDone:`%人を追加・更新しました`});var n=28,r=15,i=.55,a=.3,o=[`o1`,`o2`,`o3`,`o4`,`o5`],s=[`x1`,`x2`,`x3`,`x4`,`x5`],c=[...o,...s,`b`],l=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),u=e=>Math.round(e*100)/100;function d(e,t){if(e.length<3)return e;let n=0,r=0,i=e[0],a=e[e.length-1],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s)||1;for(let t=1;t<e.length-1;t++){let l=Math.abs(s*e[t][0]-o*e[t][1]+a[0]*i[1]-a[1]*i[0])/c;l>n&&(n=l,r=t)}if(n>t){let n=d(e.slice(0,r+1),t),i=d(e.slice(r),t);return n.slice(0,-1).concat(i)}return[i,a]}function f(e,t=8){if(e.length<3)return e.slice();let n=[];for(let r=0;r<e.length-1;r++){let i=e[r-1]||e[r],a=e[r],o=e[r+1],s=e[r+2]||o;for(let e=0;e<t;e++){let r=e/t,c=r*r,l=c*r;n.push([0,1].map(e=>.5*(2*a[e]+(-i[e]+o[e])*r+(2*i[e]-5*a[e]+4*o[e]-s[e])*c+(-i[e]+3*a[e]-3*o[e]+s[e])*l)))}}return n.push(e[e.length-1]),n}function p(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+l(e[n],e[n-1]));return t}function m(e,t,n){let r=t[t.length-1]*n,i=1;for(;i<t.length-1&&t[i]<r;)i++;let a=t[i]-t[i-1]||1,o=Math.max(0,Math.min(1,(r-t[i-1])/a));return[e[i-1][0]+(e[i][0]-e[i-1][0])*o,e[i-1][1]+(e[i][1]-e[i-1][1])*o]}function h(e,t){let n=p(e),r=n[n.length-1];if(r<=t+.05)return e;let i=(r-t)/r,a=[];for(let i=0;i<e.length&&n[i]<r-t;i++)a.push(e[i]);return a.push(m(e,n,i)),a}var g=e=>JSON.parse(JSON.stringify(e));function ee(){let e={o1:[8.4,7.5],o2:[5.2,2.3],o3:[5.2,12.7],o4:[1.3,1.4],o5:[2.4,10.2]},t=[1.575,7.5];return o.forEach((n,r)=>{let i=e[n],a=t[0]-i[0],o=t[1]-i[1],c=Math.hypot(a,o);e[s[r]]=[u(i[0]+a/c*1.2),u(i[1]+o/c*1.2)]}),e.b=[u(e.o1[0]-.15),u(e.o1[1]+.62)],e}var _=()=>({id:null,name:``,note:``,cat:``,desc:null,cast:{},size:`half`,rule:`mini`,def:!0,cur:0,frames:[{p:ee(),l:[]}]});function te(e){let t=null,n=1;return o.concat(s).forEach(r=>{let i=l(e[r],e.b);i<n&&(n=i,t=r)}),t}function ne(e){let t={p:g(e.p),l:[]},n=new Set,r={};for(let i of[...o,...s]){let a=null,o=.8;if(e.l.forEach((t,r)=>{if(n.has(r)||t.t===`pass`)return;let s=l(t.pts[0],e.p[i]);s<o&&(o=s,a=r)}),a!=null){n.add(a);let o=e.l[a].pts.at(-1);t.p[i]=[o[0],o[1]],r[i]=1}}let i=null,a=.9;if(e.l.forEach((t,n)=>{if(t.t!==`pass`)return;let r=l(t.pts[0],e.p.b);r<a&&(a=r,i=t)}),i){let e=i.pts.at(-1),n=null,r=1;o.concat(s).forEach(i=>{let a=l(t.p[i],e);a<r&&(r=a,n=i)}),t.p.b=n?[u(t.p[n][0]-.15),u(t.p[n][1]+.62)]:[e[0],e[1]]}else{let n=te(e.p);n&&r[n]&&(t.p.b=[u(e.p.b[0]+t.p[n][0]-e.p[n][0]),u(e.p.b[1]+t.p[n][1]-e.p[n][1])])}return t}var v=e=>typeof e==`number`&&isFinite(e)&&Math.abs(e)<100,y=e=>Array.isArray(e)&&e.length===2&&v(e[0])&&v(e[1]);function b(e){if(!e||typeof e!=`object`||!Array.isArray(e.frames)||!e.frames.length||e.frames.length>60)throw Error(`bad play`);let t=e.frames.map(e=>{if(!e||typeof e!=`object`||!e.p)throw Error(`bad frame`);let t={};for(let n of c){if(!y(e.p[n]))throw Error(`bad pos `+n);t[n]=[u(e.p[n][0]),u(e.p[n][1])]}return{p:t,l:(Array.isArray(e.l)?e.l:[]).slice(0,40).map(e=>{if(![`run`,`drib`,`pass`,`scr`].includes(e.t)||!Array.isArray(e.pts)||e.pts.length<2||e.pts.length>200||!e.pts.every(y))throw Error(`bad line`);return{t:e.t,c:[`o`,`x`,`n`].includes(e.c)?e.c:`n`,pts:e.pts.map(e=>[u(e[0]),u(e[1])])}})}}),n=(e,t)=>typeof e==`string`?e.slice(0,t):``,r=e.desc&&typeof e.desc==`object`?{zh:n(e.desc.zh,600),ja:n(e.desc.ja,600)}:null,i={};if(e.cast&&typeof e.cast==`object`)for(let t of o){let n=e.cast[t];typeof n==`string`&&/^[a-z0-9]{1,24}$/.test(n)&&(i[t]=n)}return{id:typeof e.id==`string`?e.id.slice(0,64):null,name:n(e.name,80),note:n(e.note,1e3),cat:n(e.cat,10),desc:r,cast:i,size:e.size===`full`?`full`:`half`,rule:e.rule===`fiba`?`fiba`:`mini`,def:e.def!==!1,cur:0,frames:t}}var x=(e,t,...n)=>({t:e,c:t,pts:n}),S={o1:[8.4,7.5],o2:[5.2,2.3],o3:[5.2,12.7],o4:[1.3,1.4],o5:[2.4,10.2]},C={o1:[8.2,7.5],o2:[6,2.6],o3:[6,12.4],o4:[1.2,1],o5:[1.2,14]},w=(e,...t)=>x(e,`o`,...t),T=[{id:`gg`,cat:`two`,zh:`傳切（Give & Go）`,ja:`パス&カット`,dzh:`傳球後立刻往籃下切，隊友把球回傳給你上籃。`,dja:`パスしたらすぐゴールへカット。リターンパスを受けてレイアップ。`,start:S,steps:[{l:[w(`pass`,`B`,[5.2,2.3]),w(`run`,[8.4,7.5],[7.6,5.9],[5,6],[2,6.6])],d:{x1:[6.8,6.6]}},{l:[w(`pass`,`B`,[2,6.6])],d:{x1:[3.2,6.9]}}]},{id:`bd`,cat:`two`,zh:`後門切入（Backdoor）`,ja:`バックドアカット`,dzh:`防守者貼身擋住傳球路線時，先往外假裝要球，再從他背後切向籃下。`,dja:`パスコースを塞がれたら、外に出るフリをして背後からゴールへカット。`,start:{...S,x2:[5.9,3.4]},steps:[{l:[w(`run`,[5.2,2.3],[6.4,2])],d:{x2:[6.6,3]}},{l:[w(`run`,[6.4,2],[5.2,2.8],[2,6]),w(`pass`,`B`,[2,6])],d:{x2:[4.6,3.2]}}]},{id:`pr`,cat:`two`,zh:`擋拆（Pick & Roll）`,ja:`ピック&ロール`,dzh:`5 號幫持球的 1 號擋人，1 號運球繞過掩護，5 號轉身切向籃下接球。`,dja:`5番がボールマンの1番にスクリーン。1番はドリブルで抜け、5番はロールしてゴールへ。`,start:S,steps:[{l:[w(`scr`,[2.4,10.2],[4.6,9.8],[7.6,8.7])],d:{x5:[6.5,9.7],x1:[7.3,7.2]}},{l:[w(`drib`,[8.4,7.5],[8.7,9.3],[7.4,10.3],[5.4,9.6]),w(`run`,[7.6,8.7],[5,8.2],[2.4,7])],d:{x1:[6.6,10.2],x5:[4.3,9]}},{l:[w(`pass`,`B`,[2.4,7])],d:{x5:[3.3,7.9],x1:[6.4,10.4]}}]},{id:`ho`,cat:`two`,zh:`手遞手（Hand-off）`,ja:`ハンドオフ`,dzh:`1 號運球靠近 2 號，直接把球交到他手上，2 號接球後順勢切入。`,dja:`1番がドリブルで近づき手渡しでパス。2番は受けた勢いのままドライブ。`,start:S,steps:[{l:[w(`drib`,[8.4,7.5],[7.8,5.4],[6.8,4]),w(`run`,[5.2,2.3],[4,1.8])]},{l:[w(`run`,[4,1.8],[6.2,2.4],[7.6,3.6],[7.6,4.8]),w(`pass`,`B`,[7.6,4.8])]},{l:[w(`drib`,[7.6,4.8],[5.6,5.8],[3,6.8])],d:{x2:[4.2,5.6]}}]},{id:`ds`,cat:`off`,zh:`下掩護（Down Screen）`,ja:`ダウンスクリーン`,dzh:`4 號往下幫籃下的 2 號擋人，2 號繞過掩護跑到側翼接球，4 號再卡位到籃下。`,dja:`4番がゴール下の2番へダウンスクリーン。2番はウイングへ出てパスを受け、4番はゴール下でポジションを取る。`,start:{...S,o2:[1.8,3.2],o4:[6.6,3.8]},steps:[{l:[w(`scr`,[6.6,3.8],[4.6,3.6],[3,3.9])]},{l:[w(`run`,[1.8,3.2],[3.2,2.6],[5.6,2.4]),w(`run`,[3,3.9],[2,5]),w(`pass`,`B`,[5.6,2.4])],d:{x2:[3.6,3.4]}}]},{id:`fl`,cat:`off`,zh:`外拉掩護（Flare Screen）`,ja:`フレアスクリーン`,dzh:`球在另一邊時，4 號幫 1 號擋人，1 號往外拉開到空檔，接越過半場的長傳。`,dja:`ボールの逆サイドで4番が1番にフレアスクリーン。1番は外へ開いてスキップパスを受ける。`,start:{...S,o2:[1.2,1.2],o4:[5,4.6],o5:[2,10.2]},steps:[{l:[w(`pass`,`B`,[5.2,12.7])]},{l:[w(`scr`,[5,4.6],[6.6,5.8],[7.4,6.3])]},{l:[w(`run`,[8.4,7.5],[8.6,5.4],[7.2,3]),w(`pass`,`B`,[7.2,3])],d:{x1:[8.1,7]}}]},{id:`ucla`,cat:`off`,zh:`UCLA 切入`,ja:`UCLAカット`,dzh:`1 號傳給側翼後，5 號在罰球線附近幫他背擋，1 號直切籃下接球，5 號拉回弧頂。`,dja:`1番がウイングへパス後、5番がハイポストからバックスクリーン。1番はゴールへカット、5番はトップへ戻る。`,start:{...S,o4:[1.2,1.2],o5:[5,10]},steps:[{l:[w(`pass`,`B`,[5.2,2.3])]},{l:[w(`scr`,[5,10],[6.2,8.6],[6.5,7.4])]},{l:[w(`run`,[8.4,7.5],[6.6,6],[2.4,6]),w(`run`,[6.5,7.4],[8.4,7.6]),w(`pass`,`B`,[2.4,6])],d:{x1:[6.4,8.7]}}]},{id:`fo`,cat:`mo`,zh:`五人外線傳切輪轉`,ja:`5アウト パス&カット`,dzh:`五人都站外線。傳球後切到籃下再從另一邊出去，其他人依序補位，場上永遠保持空間。`,dja:`5人全員が外に広がる。パスしたらカットして逆サイドへ抜け、他の選手は順に空いた場所を埋める。`,start:C,steps:[{l:[w(`pass`,`B`,[6,2.6]),w(`run`,[8.2,7.5],[5,7.2],[2.2,7.6])]},{l:[w(`run`,[2.2,7.6],[1.6,11],[1.2,14]),w(`run`,[1.2,14],[3.4,13.8],[6,12.4]),w(`run`,[6,12.4],[7.6,10.6],[8.2,7.5])]},{l:[w(`pass`,`B`,[8.2,7.5])]}]},{id:`dk`,cat:`mo`,zh:`突破分球（Drive & Kick）`,ja:`ドライブ&キック`,dzh:`1 號運球切入，對方有人來補防時，把球傳給沒人防守的底角隊友投籃。`,dja:`1番がドライブ。ヘルプが来たら、空いたコーナーへパスしてシュート。`,start:C,steps:[{l:[w(`drib`,[8.2,7.5],[6,6.6],[3.6,6.2])],d:{x4:[2.6,5],x1:[4.4,6.8]}},{l:[w(`pass`,`B`,[1.2,1])],d:{x4:[2,2.6]}}]},{id:`f21`,cat:`fb`,zh:`2 打 1 快攻`,ja:`2対1の速攻`,size:`full`,auto:!1,dzh:`兩人拉開距離往前推進，逼防守者選一個人；他來防持球者，就傳給往籃下跑的隊友。`,dja:`2人で幅を取って攻める。ディフェンスがボールマンに来たら、ゴールへ走った味方へパス。`,start:{o1:[18,5.5],o2:[18,10.5],x1:[5,7.5]},park:[`o3`,`o4`,`o5`,`x2`,`x3`,`x4`,`x5`],steps:[{l:[w(`drib`,[18,5.5],[13,5.8],[8.4,6.2]),w(`run`,[18,10.5],[12,11.2],[7.6,11.6])],d:{x1:[4.4,7.3]}},{l:[w(`run`,[7.6,11.6],[4.6,10.6],[2.4,8.8]),w(`pass`,`B`,[2.4,8.8])],d:{x1:[6.4,6.6]}}]},{id:`f32`,cat:`fb`,zh:`3 打 2 快攻`,ja:`3対2の速攻`,size:`full`,auto:!1,dzh:`三線快攻：中路運球、兩邊拉開。兩名防守者一前一後時，先傳側翼，再回傳給跟上來的中路。`,dja:`3レーンの速攻。真ん中がボールを運び、両サイドは広がる。ウイングへパスし、空いた真ん中へ戻す。`,start:{o1:[19,7.5],o2:[19,2],o3:[19,13],x1:[7.2,7.5],x2:[3,7.5]},park:[`o4`,`o5`,`x3`,`x4`,`x5`],steps:[{l:[w(`drib`,[19,7.5],[14,7.5],[8.8,7.5]),w(`run`,[19,2],[13,1.8],[7,2.2]),w(`run`,[19,13],[13,13.2],[7,12.8])],d:{x1:[7.6,7.4]}},{l:[w(`pass`,`B`,[7,12.8]),w(`run`,[8.8,7.5],[5.6,7.6])],d:{x2:[6.2,12],x1:[2.6,7.3]}},{l:[w(`pass`,`B`,[5.6,7.6])]}]},{id:`blob`,cat:`in`,zh:`底線發球：方塊站位`,ja:`エンドラインからのスローイン（ボックス）`,dzh:`3 號橫向幫 2 號擋人，2 號切到發球這一側的籃下接球；4 號拉到底角、5 號退到弧頂當安全出口。`,dja:`3番が2番へクロススクリーン、2番はボール側のゴール下へ。4番はコーナー、5番はトップで安全なパスコースを作る。`,start:{...S,o1:[-.6,10.8],o2:[1.8,5],o3:[1.8,10],o4:[5.2,5],o5:[5.2,10]},steps:[{l:[w(`scr`,[1.8,10],[2.4,8.2],[2.2,6.6]),w(`run`,[5.2,5],[5.6,3],[4.6,1.4])]},{l:[w(`run`,[1.8,5],[3.2,5.6],[2.6,7.8],[1.4,9]),w(`run`,[5.2,10],[7.6,8.4]),w(`pass`,`B`,[1.4,9])],d:{x2:[2.8,5.4]}}]},{id:`slob`,cat:`in`,zh:`邊線發球：掩護出來接球`,ja:`サイドラインからのスローイン`,dzh:`5 號幫 2 號擋人，2 號往發球者方向跑出來接球；3 號退到後面當安全出口。`,dja:`5番が2番へスクリーン、2番はボールの方へ出てきてパスを受ける。3番は後ろへ下がって安全なパスコースに。`,start:{o1:[11,-.6],o2:[2.6,3],o3:[9,9],o4:[2.6,11.5],o5:[4.6,6]},steps:[{l:[w(`scr`,[4.6,6],[3.8,4.6],[3.3,3.8])]},{l:[w(`run`,[2.6,3],[4.6,2.6],[8.4,1.8]),w(`pass`,`B`,[8.4,1.8]),w(`run`,[9,9],[11.6,7.5]),w(`run`,[3.3,3.8],[2,5.6])],d:{x2:[5,3.2]}}]},{id:`pb`,cat:`pb`,zh:`破解全場緊迫盯人`,ja:`オールコートプレスの突破`,size:`full`,auto:!1,dzh:`對方全場緊迫盯人時：2 號幫 1 號擋人讓他接發球，再傳中路的 5 號，往前場的 3 號快傳推進。`,dja:`オールコートのプレスに対して：2番のスクリーンで1番がスローインを受け、真ん中の5番、前の3番へとパスでつなぐ。`,start:{o4:[28.6,9],o1:[24.6,7.5],o2:[22.4,3],o3:[21,12.6],o5:[16,7.5],x4:[27.6,9],x1:[25.5,7.8],x2:[23.2,3.6],x3:[21.8,12],x5:[17,7.6]},bh:`o4`,steps:[{l:[w(`scr`,[22.4,3],[24.2,6],[25.4,6.8])],d:{x2:[24.4,5.8]}},{l:[w(`run`,[24.6,7.5],[25.6,5.2],[23.8,2.6]),w(`pass`,`B`,[23.8,2.6]),w(`run`,[16,7.5],[19.4,7.2])],d:{x1:[24,4],x5:[18.4,7.6]}},{l:[w(`run`,[28.6,9],[26.6,9.6]),w(`pass`,`B`,[19.4,7.2]),w(`run`,[21,12.6],[15,12.8])],d:{x5:[18.4,7],x3:[16,12],x4:[25.8,9.4],x1:[22.6,4.2]}},{l:[w(`run`,[15,12.8],[11.2,12.6]),w(`pass`,`B`,[11.2,12.6])],d:{x3:[12.2,11.8],x5:[18,7.6]}}]},{id:`hd`,cat:`def`,zh:`人盯人：協防站位`,ja:`マンツーマン：ヘルプの位置`,auto:!1,dzh:`防持球者要貼身；離球一傳的人擋住傳球路線；離球較遠的人退到禁區準備協防。球一動，五人一起移動。JBA 規定 U12 不能用區域聯防。`,dja:`ボールマンにはしっかりつき、ワンパスの相手はパスコースを塞ぎ、遠い相手はペイントでヘルプに備える。ボールが動けば5人全員で動く。JBA規定でU12はゾーン禁止。`,start:{...C,x1:[7.2,7.4],x2:[6,3.7],x3:[6,11.3],x4:[2.2,5],x5:[2.2,10]},steps:[{l:[w(`pass`,`B`,[6,2.6])],d:{x2:[5,3],x1:[6.6,5.6],x4:[1.8,2],x3:[3.6,8.6],x5:[2.2,7.8]}},{l:[w(`pass`,`B`,[1.2,1])],d:{x4:[1.9,1.8],x2:[5.2,3.6],x1:[5,6.4],x5:[2.4,6.2],x3:[4.2,9]}}]},{id:`sw`,cat:`def`,zh:`擋拆時換防`,ja:`スクリーンへのスイッチ`,dzh:`被擋住時，兩名防守者喊「換！」互換防守對象：X5 改防 1 號，X1 改防 5 號，不讓任何人空著。JBA 規定掩護後換防是允許的。`,dja:`スクリーンをかけられたら「スイッチ！」と声を出し、X5が1番、X1が5番につく。誰もフリーにしない。スクリーン後のスイッチはJBA規定でも認められている。`,start:S,steps:[{l:[w(`scr`,[2.4,10.2],[4.6,9.8],[7.6,8.7])],d:{x5:[6.5,9.7],x1:[7.3,7.2]}},{l:[w(`drib`,[8.4,7.5],[8.7,9.3],[7.4,10.3],[5.4,9.6]),w(`run`,[7.6,8.7],[5,8.2],[2.4,7])],d:{x5:[4.5,9.2],x1:[3,7.6]}}]},{id:`jb`,cat:`etc`,zh:`開場跳球站位`,ja:`ジャンプボールの配置`,size:`full`,auto:!1,dzh:`跳球的人站在靠自己防守籃框的那半圈。把球撥給前場的隊友，馬上往前推進。`,dja:`ジャンパーは自分が守るゴール側の半円に立つ。前にいる味方へタップして、すぐに攻める。`,start:{o5:[14.6,7.5],x5:[13.4,7.5],o1:[12.4,10.4],o2:[12.2,4.6],o3:[16.6,10.4],o4:[16.6,4.6],x1:[11.4,9.6],x2:[11.2,5.4],x3:[15.8,11.4],x4:[15.8,3.6]},ball:[14,7.5],steps:[{l:[w(`pass`,`B`,[12.2,4.6])]},{l:[w(`drib`,[12.2,4.6],[8,4],[4,5]),w(`run`,[12.4,10.4],[8,10.8],[3.2,9.6])],d:{x2:[8.8,5.4],x1:[7.6,9.8]}}]}],E=[1.575,7.5],D=e=>{let t=E[0]-e[0],n=E[1]-e[1],r=Math.hypot(t,n)||1;return[u(e[0]+t/r),u(e[1]+n/r)]},O=e=>[u(e[0]-.15),u(e[1]+.62)];function re(e,t){let n=T.find(t=>t.id===e)||T[2],r=_(),i=n.auto!==!1,a=n.park||[];r.name=n[t],r.desc={zh:n.dzh,ja:n.dja},r.size=n.size||`half`,r.cat=n.cat;let c=Object.assign(ee(),g(n.start));a.forEach((e,t)=>c[e]=[9.2+t*1.15,15.45]);let l=new Set([...a,...Object.keys(n.start)]);i&&s.forEach((e,t)=>{l.has(e)||(c[e]=D(c[o[t]]))}),c.b=n.ball?n.ball.slice():O(c[n.bh||`o1`]);let u={p:c,l:[]};return r.frames=[u],n.steps.forEach(e=>{u.l=e.l.map(e=>({t:e.t,c:e.c,pts:e.pts.map(e=>e===`B`?u.p.b.slice():e.slice())}));let t=ne(u),n=e.d||{};i&&s.forEach((e,r)=>{!a.includes(e)&&!n[e]&&(t.p[e]=D(t.p[o[r]]))}),Object.assign(t.p,g(n)),r.frames.push(t),u=t}),r.cur=0,r}function ie(e,t={}){let g=e.svg,v=_(),y=`move`,b=[],x=[],S=!1,C=null,w=!0,T=[0,0,0,0],E=null,D=()=>v.frames[v.cur],O=()=>{b.push(JSON.stringify(v)),b.length>80&&b.shift(),x=[]},re=()=>t.onChange?.(v),ie=e=>v.def||e[0]!==`x`,ae=e=>w?[e[1],e[0]]:[e[0],e[1]];function oe(){let e=v.rule===`mini`?5.2:5.8,t=`<rect x="0" y="5.05" width="${e}" height="4.9" fill="var(--paint)" stroke="#fff"/><path d="M${e} 5.7A1.8 1.8 0 0 1 ${e} 9.3"/><path d="M${e} 5.7A1.8 1.8 0 0 0 ${e} 9.3" stroke-dasharray=".35 .3"/>`;return v.rule===`fiba`&&(t+=`<path d="M0 .9H2.99A6.75 6.75 0 0 1 2.99 14.1H0"/><path d="M1.2 6.25H1.575A1.25 1.25 0 0 1 1.575 8.75H1.2"/>`),t+=`<path d="M1.2 6.6V8.4" stroke-width=".1"/><path d="M1.2 7.5H1.35" stroke-width=".07"/><circle cx="1.575" cy="7.5" r=".225" stroke="#f26a1b" stroke-width=".07"/>`}function k(){let e=v.size===`full`;w=!e||!(innerWidth>innerHeight&&innerWidth>700);let t=e?30:16.2;T=w?[-1,-1,17,t]:[-1,-1,t,17],g.setAttribute(`viewBox`,T.join(` `)),g.style.aspectRatio=T[2]+` / `+T[3];let i=w?`matrix(0,1,1,0,0,0)`:`matrix(1,0,0,1,0,0)`;g.innerHTML=`<rect x="${T[0]}" y="${T[1]}" width="${T[2]}" height="${T[3]}" fill="var(--apron)"/><g transform="${i}" fill="none" stroke="#fff" stroke-width=".05"><rect x="0" y="0" width="${n}" height="${r}" fill="var(--wood)"/><circle cx="14" cy="7.5" r="1.8" fill="var(--paint)"/><path d="M14 0V15"/><g>${oe()}</g><g transform="matrix(-1,0,0,1,28,0)">${oe()}</g><rect x="0" y="0" width="${n}" height="${r}"/></g><defs><clipPath id="clipc"><rect x="${T[0]}" y="${T[1]}" width="${T[2]}" height="${T[3]}"/></clipPath></defs><g data-g="lines" clip-path="url(#clipc)"></g><g data-g="toks"></g><g data-g="live"></g>`,j()}let A=e=>g.querySelector(`[data-g="${e}"]`),se={o:`#13161c`,x:`#7a1d12`,n:`#13161c`};function ce(e,t){let n=e[e.length-2]||e[0],r=e[e.length-1],i=Math.atan2(r[1]-n[1],r[0]-n[0]),a=.5,o=.26,s=e=>[r[0]-a*Math.cos(i)+e*o*Math.sin(i),r[1]-a*Math.sin(i)-e*o*Math.cos(i)],c=s(1),l=s(-1);return`<path d="M${r[0]} ${r[1]}L${c[0]} ${c[1]}L${l[0]} ${l[1]}Z" fill="${t}" stroke="none"/>`}let le=e=>`M`+e.map(e=>e[0].toFixed(2)+` `+e[1].toFixed(2)).join(`L`);function ue(e,t=1){let n=se[e.c]||se.n,r=f(e.pts.map(ae)),i=``,a=.09;if(e.t===`drib`){let e=p(r),t=e[e.length-1],o=[],s=Math.max(0,t-.6);for(let n=0,i=0;n<=s;n+=.16,i++){let a=m(r,e,n/t),s=m(r,e,Math.min(1,(n+.01)/t)),c=Math.atan2(s[1]-a[1],s[0]-a[0]),l=(i%2?1:-1)*.17*(n<.2?0:1);o.push([a[0]-l*Math.sin(c),a[1]+l*Math.cos(c)])}let c=r.filter((t,n)=>e[n]>s);o.push(m(r,e,s/t),...c),r=o;let l=h(r,.35);i=`<path d="${le(l)}" stroke="${n}" stroke-width="${a}" fill="none" stroke-linejoin="round"/>`+ce(r,n)}else if(e.t===`scr`){let e=p(r),t=e[e.length-1],o=r[r.length-1],s=m(r,e,Math.max(0,(t-.2)/t)),c=Math.atan2(o[1]-s[1],o[0]-s[0]),l=.45;i=`<path d="${le(r)}" stroke="${n}" stroke-width="${a}" fill="none" stroke-linecap="round"/><path d="M${o[0]+l*Math.sin(c)} ${o[1]-l*Math.cos(c)}L${o[0]-l*Math.sin(c)} ${o[1]+l*Math.cos(c)}" stroke="${n}" stroke-width=".14" stroke-linecap="round"/>`}else{let t=h(r,.35),o=e.t===`pass`?` stroke-dasharray=".3 .22"`:``;i=`<path d="${le(t)}" stroke="${n}" stroke-width="${a}" fill="none" stroke-linecap="round"${o}/>`+ce(r,n)}return`<g opacity="${t}">${i}</g>`}function de(e,t){let[n,r]=ae(t);if(e===`b`)return`<g transform="translate(${n.toFixed(2)} ${r.toFixed(2)})"><circle r="${a}" fill="#f26a1b" stroke="#4a1f06" stroke-width=".045"/><path d="M-.3 0H.3M0 -.3V.3M-.2 -.22Q0 0 -.2 .22M.2 -.22Q0 0 .2 .22" stroke="#4a1f06" stroke-width=".035" fill="none"/></g>`;let o=e[0]===`o`,s=e.slice(1);return`<g transform="translate(${n.toFixed(2)} ${r.toFixed(2)})"><circle r="${i}" fill="${o?`var(--off)`:`#fff`}" stroke="${o?`#fff`:`#7a1d12`}" stroke-width="${o?.07:.1}"/><text text-anchor="middle" dy=".2" font-size="${o?.66:.5}" fill="${o?`#fff`:`#7a1d12`}">${o?s:`X`+s}</text></g>`}let fe=e=>String(e).replace(/[&<>"']/g,e=>`&#`+e.charCodeAt(0)+`;`);function pe(e,n){let r=t.label?.(e,v);if(!r||!n)return``;let[i,a]=ae(n),o=[...String(r)].slice(0,7),s=.52,c=o.reduce((e,t)=>e+(t.charCodeAt(0)<11904?s*.58:s),0)+.32;return`<g transform="translate(${i.toFixed(2)} ${a.toFixed(2)})"><rect class="pname" x="${(-c/2).toFixed(2)}" y="${.67.toFixed(2)}" width="${c.toFixed(2)}" height=".7" rx=".18" fill="#fff" fill-opacity=".92" stroke="#13161c" stroke-width=".03"/><text class="pname" text-anchor="middle" y="${1.2000000000000002.toFixed(2)}" font-size="${s}" fill="#13161c">${fe(o.join(``))}</text></g>`}function me(e){A(`toks`).innerHTML=[...o,...s].filter(ie).map(t=>de(t,e[t])).join(``)+o.map(t=>pe(t,e[t])).join(``)+de(`b`,e.b)}function j(){if(!A(`lines`))return;let e=D();A(`lines`).innerHTML=e.l.filter(e=>ie(e.c===`x`?`x`:`o`)).map(e=>ue(e)).join(``),me(e.p),t.onUi?.(),re()}function M(e){let t=g.createSVGPoint();t.x=e.clientX,t.y=e.clientY;let n=t.matrixTransform(g.getScreenCTM().inverse());return w?[n.y,n.x]:[n.x,n.y]}let N=e=>[u(Math.max(-.8,Math.min(28.8,e[0]))),u(Math.max(-.8,Math.min(15.8,e[1])))];function P(e){let t=D();if(l(e,t.p.b)<.5)return`b`;let n=null,r=i*1.35;return[...o,...s].filter(ie).forEach(i=>{let a=l(e,t.p[i]);a<r&&(r=a,n=i)}),n}function F(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=r*r+i*i||1,o=((e[0]-t[0])*r+(e[1]-t[1])*i)/a;return o=Math.max(0,Math.min(1,o)),Math.hypot(e[0]-t[0]-o*r,e[1]-t[1]-o*i)}function I(e){let t=D(),n=-1,r=.45;return t.l.forEach((t,i)=>{let a=f(t.pts);for(let t=1;t<a.length;t++){let o=F(e,a[t-1],a[t]);o<r&&(r=o,n=i)}}),n}g.addEventListener(`pointerdown`,e=>{if(S||e.button>0)return;let t=M(e);if(y===`move`){let e=P(t);if(!e)return;let n=D(),r=e!==`b`&&te(n.p)===e&&l(n.p.b,n.p[e])<.9;E={k:`move`,id:e,off:[n.p[e][0]-t[0],n.p[e][1]-t[1]],carry:r,bo:r?[n.p.b[0]-n.p[e][0],n.p.b[1]-n.p[e][1]]:null,snapped:!1}}else if(y===`erase`){let e=I(t);E={k:`erase`},e>=0&&(O(),D().l.splice(e,1),j())}else{let e=P(t),n=D(),r=t,i=`n`;e&&(r=n.p[e].slice(),i=e===`b`?(e=>e&&e[0]===`x`?`x`:`o`)(te(n.p)):e[0]),E={k:`draw`,pts:[r],c:i,t:y}}g.setPointerCapture?.(e.pointerId),e.preventDefault()}),g.addEventListener(`pointermove`,e=>{if(!E)return;let t=M(e),n=D();if(E.k===`move`){E.snapped||(O(),E.snapped=!0);let e=N([t[0]+E.off[0],t[1]+E.off[1]]);n.p[E.id]=e,E.carry&&(n.p.b=[u(e[0]+E.bo[0]),u(e[1]+E.bo[1])]),me(n.p)}else if(E.k===`erase`){let e=I(t);e>=0&&(O(),n.l.splice(e,1),j())}else if(l(E.pts[E.pts.length-1],t)>.12){E.pts.push(N(t));let e={t:E.t,c:E.c,pts:E.pts.length>2?d(E.pts,.1):E.pts};A(`live`).innerHTML=ue(e,.8)}});function L(){if(!E)return;let e=E;if(E=null,A(`live`).innerHTML=``,e.k===`move`&&e.snapped&&j(),e.k===`draw`){let t=d(e.pts,.1).map(e=>[u(e[0]),u(e[1])]),n=p(t);n[n.length-1]>.6&&(O(),D().l.push({t:e.t,c:e.c,pts:t}),j())}t.onUi?.()}g.addEventListener(`pointerup`,L),g.addEventListener(`pointercancel`,L);let R=matchMedia(`(prefers-reduced-motion: reduce)`);function z(e,t,n){let r=e.p[n],i=t.p[n];if(l(r,i)<.02)return null;let a=n===`b`?[`pass`]:[`run`,`drib`,`scr`],o=null;for(let t of e.l)if(a.includes(t.t)&&l(t.pts[0],r)<.9&&l(t.pts.at(-1),i)<1){o=f([r,...t.pts.slice(1,-1),i]);break}return o||[r,i]}function B(e){return new Promise(t=>{let n=v.frames[e],r=v.frames[e+1],i={};[...o,...s].forEach(e=>{let t=z(n,r,e);t&&(i[e]={p:t,c:p(t)})});let a=te(n.p),u=n.l.some(e=>e.t===`pass`&&l(e.pts[0],n.p.b)<.9),d=u?z(n,r,`b`):null,f=d?p(d):null,h=!u&&a&&i[a]?{oa:[n.p.b[0]-n.p[a][0],n.p.b[1]-n.p[a][1]],ob:[r.p.b[0]-r.p[a][0],r.p.b[1]-r.p[a][1]]}:null;A(`lines`).innerHTML=n.l.filter(e=>ie(e.c===`x`?`x`:`o`)).map(e=>ue(e,.35)).join(``);let g=R.matches?0:1500,ee=performance.now(),_=e=>{if(!S){t(!1);return}let o=g?Math.min(1,(e-ee)/g):1,s=o<.5?2*o*o:1-(-2*o+2)**2/2,l={};c.forEach(e=>{l[e]=i[e]?m(i[e].p,i[e].c,s):[n.p[e][0]+(r.p[e][0]-n.p[e][0])*s,n.p[e][1]+(r.p[e][1]-n.p[e][1])*s]}),d?l.b=m(d,f,Math.max(0,Math.min(1,(s-.3)/.7))):h&&(l.b=[l[a][0]+h.oa[0]+(h.ob[0]-h.oa[0])*s,l[a][1]+h.oa[1]+(h.ob[1]-h.oa[1])*s]),me(l),o<1?C=requestAnimationFrame(_):t(!0)};C=requestAnimationFrame(_)})}async function V(){if(S)S=!1,cancelAnimationFrame(C),j();else if(!(v.frames.length<2)){for(v.cur>=v.frames.length-1&&(v.cur=0),S=!0,j();S&&v.cur<v.frames.length-1&&await B(v.cur);)v.cur++,j(),S&&await new Promise(e=>setTimeout(e,R.matches?400:250));S=!1,j()}}let H;return addEventListener(`resize`,()=>{clearTimeout(H),H=setTimeout(()=>{v.size===`full`&&!S&&k()},150)}),{get play(){return v},get tool(){return y},get playing(){return S},canUndo:()=>b.length>0,canRedo:()=>x.length>0,setTool(e){y=e,t.onUi?.()},load(e,{keepHistory:t=!0}={}){S||(t?O():(b=[],x=[]),v=e,v.cur=Math.min(v.cur||0,v.frames.length-1),y=`move`,k())},undo(){b.length&&(x.push(JSON.stringify(v)),v=JSON.parse(b.pop()),k())},redo(){x.length&&(b.push(JSON.stringify(v)),v=JSON.parse(x.pop()),k())},clearLines(){D().l.length&&(O(),D().l=[],j())},resetPos(){O(),D().p=ee(),j()},addStep(){S||(O(),v.frames.splice(v.cur+1,0,ne(D())),v.cur++,j())},delStep(){v.frames.length<2||(O(),v.frames.splice(v.cur,1),v.cur=Math.max(0,v.cur-1),j())},goStep(e){S||(v.cur=Math.max(0,Math.min(v.frames.length-1,e)),j())},setCast(e){O(),v.cast=e,j()},setSize(e){v.size=e,k()},setRule(e){v.rule=e,k()},setDef(e){v.def=e,j()},toggle:V,redraw:k}}var ae=(typeof window<`u`&&window.BBT_CONFIG&&window.BBT_CONFIG.apiUrl||``).trim();function oe(e){let t=`bbtactics.token`,n=``;try{n=localStorage.getItem(t)||``}catch{}async function r(t,r={}){let a={action:t,token:n,...r},o;if(e)o=await e.call(a);else{let e=new AbortController,t=setTimeout(()=>e.abort(),2e4);try{let t=await fetch(ae,{method:`POST`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(a),redirect:`follow`,signal:e.signal});if(!t.ok)throw Error(`HTTP `+t.status);o=await t.json()}catch(e){let t=Error(e.name===`AbortError`?`timeout`:navigator.onLine===!1?`offline`:`network`);throw t.network=!0,t}finally{clearTimeout(t)}}if(!o.ok){let e=Error(o.error||`error`);throw e.data=o,o.error===`not signed in`&&t!==`join`&&i(``),e}return o}function i(e){n=e||``;try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}}return{call:r,setToken:i,get token(){return n},get signedIn(){return!!n}}}var k=e=>{let t=``;return e.forEach(e=>t+=String.fromCharCode(e)),btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)},A=e=>{for(e=e.replace(/-/g,`+`).replace(/_/g,`/`);e.length%4;)e+=`=`;let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n};async function se(e,t){let n=new Response(new Blob([e]).stream().pipeThrough(t));return new Uint8Array(await n.arrayBuffer())}async function ce(e){let t=new TextEncoder().encode(JSON.stringify(e));if(typeof CompressionStream<`u`)try{return`BBT1.`+k(await se(t,new CompressionStream(`deflate-raw`)))}catch{}return`BBT0.`+k(t)}async function le(e){let t=String(e||``).match(/BBT([01])\.([A-Za-z0-9_-]+)/);if(!t)throw Error(`bad code`);let n=A(t[2]);if(t[1]===`1`){if(typeof DecompressionStream>`u`)throw Error(`unsupported`);n=await se(n,new DecompressionStream(`deflate-raw`))}return JSON.parse(new TextDecoder().decode(n))}var ue=`/**
 * 籃球戰術板 / バスケ作戦ボード — Apps Script 後台
 * 資料存在這個試算表：「plays」（戰術）、「members」（教練）、「players」（球員名單）、「設定」（代碼）。
 * 球員名單只放名字或暱稱（和可有可無的背號），不要放生日、學校等其他個資。
 * 第一次請在編輯器選 setup 執行一次，然後「部署 > 新增部署作業 > 網頁應用程式」，
 * 執行身分：我；誰可以存取：所有人。
 */
var PLAY_COLS = ['id','name','cat','note','size','rule','authorId','authorName','createdAt','updatedAt','data','deleted'];
var MEMBER_COLS = ['id','name','tokenHash','role','joinedAt','lastSeen','active','lang'];
var PLAYER_COLS = ['id','name','num','active','updatedAt'];
var MAX_PLAYERS = 60;
var MAX_DATA = 45000;            // 試算表一格最多 50,000 字
var MAX_PLAYS = 2000;

/* ---------- 一次性設定 ---------- */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureSheet_(ss, 'plays', PLAY_COLS);
  ensureSheet_(ss, 'members', MEMBER_COLS);
  ensureSheet_(ss, 'players', PLAYER_COLS);
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('TEAM_CODE')) p.setProperty('TEAM_CODE', randCode_(8));
  if (!p.getProperty('OWNER_CODE')) p.setProperty('OWNER_CODE', randCode_(12));
  if (!p.getProperty('TEAM_NAME')) p.setProperty('TEAM_NAME', ss.getName());
  writeSettingsSheet_();
  Logger.log('球隊邀請碼 TEAM_CODE: ' + p.getProperty('TEAM_CODE'));
  Logger.log('管理者代碼 OWNER_CODE（只給自己）: ' + p.getProperty('OWNER_CODE'));
}
function writeSettingsSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), p = PropertiesService.getScriptProperties();
  var sh = ss.getSheetByName('設定') || ss.insertSheet('設定');
  sh.clear();
  sh.getRange(1, 1, 4, 2).setValues([
    ['球隊名稱 / チーム名', p.getProperty('TEAM_NAME')],
    ['邀請碼（給教練）/ 招待コード', p.getProperty('TEAM_CODE')],
    ['管理者代碼（只給自己）/ 管理者コード', p.getProperty('OWNER_CODE')],
    ['說明', '改球隊名稱：直接改 B1 後執行 syncSettings。換邀請碼：在 app 的球隊設定按「換一組邀請碼」。']
  ]);
}
/** 手動改了「設定」的球隊名稱後執行 */
function syncSettings() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('設定');
  var name = String(sh.getRange(1, 2).getValue() || '').trim();
  if (name) PropertiesService.getScriptProperties().setProperty('TEAM_NAME', name.slice(0, 40));
  writeSettingsSheet_();
}

/* ---------- 入口 ---------- */
function doGet(e) {
  return json_({ ok: true, app: 'bbtactics', version: 1 });
}
function doPost(e) {
  var res;
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    res = handle_(req);
  } catch (err) {
    res = { ok: false, error: String(err && err.message || err) };
  }
  return json_(res);
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function handle_(req) {
  var a = String(req.action || '');
  if (a === 'join') return join_(req);
  var me = auth_(req.token);
  switch (a) {
    case 'me': return { ok: true, member: pub_(me), team: teamInfo_(me) };
    case 'list': return list_(me);
    case 'get': return get_(me, req.id);
    case 'save': return withLock_(function () { return save_(me, req.play, req.baseUpdatedAt); });
    case 'delete': return withLock_(function () { return del_(me, req.id); });
    case 'rename': return withLock_(function () { return rename_(me, req.name); });
    case 'members': return members_(me);
    case 'rotateCode': return withLock_(function () { return rotate_(me); });
    case 'removeMember': return withLock_(function () { return removeMember_(me, req.id); });
    case 'setTeamName': return withLock_(function () { return setTeamName_(me, req.name); });
    case 'setLang': return withLock_(function () { return setLang_(me, req.lang); });
    case 'players': return { ok: true, players: players_() };
    case 'savePlayer': return withLock_(function () { return savePlayer_(me, req.player); });
    case 'savePlayers': return withLock_(function () { return savePlayers_(me, req.players); });
    case 'removePlayer': return withLock_(function () { return removePlayer_(me, req.id); });
  }
  throw new Error('unknown action');
}

/* ---------- 加入 / 登入 ---------- */
function join_(req) {
  var code = String(req.code || '').trim().toUpperCase();
  var name = cleanName_(req.name);
  if (!name) throw new Error('name required');
  var cache = CacheService.getScriptCache(), k = 'fail';
  var fails = Number(cache.get(k) || 0);
  if (fails > 30) throw new Error('too many attempts');
  var p = PropertiesService.getScriptProperties();
  var role = null;
  if (code && code === String(p.getProperty('OWNER_CODE'))) role = 'owner';
  else if (code && code === String(p.getProperty('TEAM_CODE'))) role = 'coach';
  if (!role) { cache.put(k, String(fails + 1), 600); throw new Error('bad code'); }
  return withLock_(function () {
    var token = randCode_(32), now = Date.now();
    var m = { id: 'm' + randCode_(10).toLowerCase(), name: name, tokenHash: hash_(token), role: role, joinedAt: now, lastSeen: now, active: true };
    appendRow_('members', MEMBER_COLS, m);
    return { ok: true, token: token, member: pub_(m), team: teamInfo_(m) };
  });
}
function auth_(token) {
  if (!token || typeof token !== 'string' || token.length < 20) throw new Error('not signed in');
  var h = hash_(token);
  var rows = readAll_('members', MEMBER_COLS);
  for (var i = 0; i < rows.length; i++) {
    var m = rows[i];
    if (m.tokenHash === h && truthy_(m.active)) {
      if (Date.now() - Number(m.lastSeen || 0) > 3600000) {
        updateRow_('members', MEMBER_COLS, m._row, { lastSeen: Date.now() });
      }
      return m;
    }
  }
  throw new Error('not signed in');
}
// 介面語言跟著每個人的設定；沒設定時管理者是中文、教練是日文
function langOf_(m) { return m.lang === 'zh' || m.lang === 'ja' ? m.lang : (m.role === 'owner' ? 'zh' : 'ja'); }
function pub_(m) { return { id: m.id, name: m.name, role: m.role, lang: langOf_(m) }; }
function teamInfo_(me) {
  var p = PropertiesService.getScriptProperties();
  var t = { name: p.getProperty('TEAM_NAME') || '' };
  if (me.role === 'owner') t.code = p.getProperty('TEAM_CODE');
  return t;
}

/* ---------- 戰術 ---------- */
function meta_(r) {
  return { id: r.id, name: r.name, cat: r.cat, note: r.note, size: r.size, rule: r.rule,
           authorId: r.authorId, authorName: r.authorName, createdAt: Number(r.createdAt), updatedAt: Number(r.updatedAt) };
}
function list_(me) {
  var rows = readAll_('plays', PLAY_COLS).filter(function (r) { return !truthy_(r.deleted); });
  rows.sort(function (a, b) { return Number(b.updatedAt) - Number(a.updatedAt); });
  return { ok: true, plays: rows.map(meta_), players: players_(), me: pub_(me), team: teamInfo_(me) };
}
function get_(me, id) {
  var r = findRow_('plays', PLAY_COLS, id);
  if (!r || truthy_(r.deleted)) throw new Error('not found');
  var m = meta_(r); m.data = r.data;
  return { ok: true, play: m };
}
function canEdit_(me, r) { return me.role === 'owner' || r.authorId === me.id; }
function save_(me, play, baseUpdatedAt) {
  if (!play || typeof play !== 'object') throw new Error('bad play');
  var data = typeof play.data === 'string' ? play.data : JSON.stringify(play.data);
  if (!data || data.length > MAX_DATA) throw new Error('play too large');
  var parsed = JSON.parse(data);
  if (!parsed || !Array.isArray(parsed.frames) || !parsed.frames.length) throw new Error('bad play');
  var now = Date.now();
  var fields = {
    name: String(play.name || '').slice(0, 80), cat: String(play.cat || '').slice(0, 10),
    note: String(play.note || '').slice(0, 1000), size: play.size === 'full' ? 'full' : 'half',
    rule: play.rule === 'fiba' ? 'fiba' : 'mini', data: data, updatedAt: now
  };
  var r = play.id ? findRow_('plays', PLAY_COLS, play.id) : null;
  if (r && !truthy_(r.deleted)) {
    if (!canEdit_(me, r)) throw new Error('not yours');
    if (baseUpdatedAt && Number(baseUpdatedAt) !== Number(r.updatedAt)) {
      return { ok: false, error: 'conflict', current: meta_(r) };
    }
    updateRow_('plays', PLAY_COLS, r._row, fields);
    for (var k in fields) r[k] = fields[k];
    return { ok: true, play: meta_(r) };
  }
  if (countRows_('plays') >= MAX_PLAYS) throw new Error('too many plays');
  var n = { id: 'p' + randCode_(12).toLowerCase(), authorId: me.id, authorName: me.name, createdAt: now, deleted: '' };
  for (var k2 in fields) n[k2] = fields[k2];
  appendRow_('plays', PLAY_COLS, n);
  return { ok: true, play: meta_(n) };
}
function del_(me, id) {
  var r = findRow_('plays', PLAY_COLS, id);
  if (!r || truthy_(r.deleted)) return { ok: true };
  if (!canEdit_(me, r)) throw new Error('not yours');
  updateRow_('plays', PLAY_COLS, r._row, { deleted: true, updatedAt: Date.now() });
  return { ok: true };
}

/* ---------- 成員 ---------- */
function rename_(me, name) {
  name = cleanName_(name); if (!name) throw new Error('name required');
  updateRow_('members', MEMBER_COLS, me._row, { name: name });
  var rows = readAll_('plays', PLAY_COLS);
  rows.forEach(function (r) { if (r.authorId === me.id) updateRow_('plays', PLAY_COLS, r._row, { authorName: name }); });
  me.name = name;
  return { ok: true, member: pub_(me) };
}
function members_(me) {
  var rows = readAll_('members', MEMBER_COLS).filter(function (m) { return truthy_(m.active); });
  return { ok: true, members: rows.map(function (m) {
    var o = pub_(m); if (me.role === 'owner') o.lastSeen = Number(m.lastSeen); return o; }) };
}
function requireOwner_(me) { if (me.role !== 'owner') throw new Error('owner only'); }
function rotate_(me) {
  requireOwner_(me);
  var c = randCode_(8);
  PropertiesService.getScriptProperties().setProperty('TEAM_CODE', c);
  writeSettingsSheet_();
  return { ok: true, team: teamInfo_(me) };
}
function removeMember_(me, id) {
  requireOwner_(me);
  if (id === me.id) throw new Error('cannot remove yourself');
  var m = findRow_('members', MEMBER_COLS, id);
  if (m) updateRow_('members', MEMBER_COLS, m._row, { active: false });
  return { ok: true };
}
function setTeamName_(me, name) {
  requireOwner_(me);
  name = String(name || '').trim().slice(0, 40); if (!name) throw new Error('name required');
  PropertiesService.getScriptProperties().setProperty('TEAM_NAME', name);
  writeSettingsSheet_();
  return { ok: true, team: teamInfo_(me) };
}

function setLang_(me, lang) {
  if (lang !== 'zh' && lang !== 'ja') throw new Error('bad lang');
  updateRow_('members', MEMBER_COLS, me._row, { lang: lang });
  me.lang = lang;
  return { ok: true, member: pub_(me) };
}

/* ---------- 球員名單（只放名字或暱稱） ---------- */
function players_() {
  return readAll_('players', PLAYER_COLS).filter(function (r) { return truthy_(r.active); })
    .map(function (r) { return { id: r.id, name: r.name, num: r.num }; })
    .sort(function (a, b) {
      var x = a.num === '' ? 999 : Number(a.num), y = b.num === '' ? 999 : Number(b.num);
      return x - y || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    });
}
function cleanNum_(v) {
  var s = String(v === undefined || v === null ? '' : v).trim();
  if (s === '') return '';
  if (!/^\\d{1,2}$/.test(s)) throw new Error('bad number');
  return String(Number(s));
}
function playerFields_(pl) {
  if (!pl || typeof pl !== 'object') throw new Error('bad player');
  var name = String(pl.name || '').replace(/[\\u0000-\\u001f]/g, '').trim().slice(0, 12);
  if (!name) throw new Error('name required');
  return { name: name, num: cleanNum_(pl.num), updatedAt: Date.now() };
}
// 一次貼上整份名單：同名的人更新背號，沒有的就新增
function savePlayers_(me, list) {
  if (!Array.isArray(list) || !list.length || list.length > MAX_PLAYERS) throw new Error('bad player');
  var items = list.map(playerFields_);
  var rows = readAll_('players', PLAYER_COLS).filter(function (r) { return truthy_(r.active); });
  var byName = {}; rows.forEach(function (r) { byName[r.name] = r; });
  var adds = items.filter(function (f) { return !byName[f.name]; });
  if (rows.length + adds.length > MAX_PLAYERS) throw new Error('too many players');
  items.forEach(function (f) {
    var r = byName[f.name];
    if (r) { if (String(r.num) !== f.num) updateRow_('players', PLAYER_COLS, r._row, { num: f.num, updatedAt: f.updatedAt }); return; }
    var n = { id: 'k' + randCode_(10).toLowerCase(), active: true, name: f.name, num: f.num, updatedAt: f.updatedAt };
    appendRow_('players', PLAYER_COLS, n); byName[f.name] = n;
  });
  return { ok: true, players: players_() };
}
function savePlayer_(me, pl) {
  var fields = playerFields_(pl);
  var r = pl.id ? findRow_('players', PLAYER_COLS, pl.id) : null;
  if (r && truthy_(r.active)) {
    updateRow_('players', PLAYER_COLS, r._row, fields);
    return { ok: true, players: players_() };
  }
  if (players_().length >= MAX_PLAYERS) throw new Error('too many players');
  var n = { id: 'k' + randCode_(10).toLowerCase(), active: true };
  for (var k in fields) n[k] = fields[k];
  appendRow_('players', PLAYER_COLS, n);
  return { ok: true, players: players_() };
}
function removePlayer_(me, id) {
  var r = findRow_('players', PLAYER_COLS, id);
  if (r && truthy_(r.active)) updateRow_('players', PLAYER_COLS, r._row, { active: false, updatedAt: Date.now() });
  return { ok: true, players: players_() };
}

/* ---------- 工具 ---------- */
function cleanName_(s) { return String(s || '').replace(/[\\u0000-\\u001f]/g, '').trim().slice(0, 30); }
function truthy_(v) { return v === true || v === 'TRUE' || v === 'true' || v === 1; }
function randCode_(n) {
  var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
  var b1 = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Math.random() + Date.now());
  var b2 = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Math.random());
  var bytes = Array.prototype.slice.call(b1).concat(Array.prototype.slice.call(b2));
  for (var i = 0; i < n; i++) s += abc[(bytes[i] + 256) % 32];
  return s;
}
function hash_(s) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8);
  return Array.prototype.slice.call(b).map(function (x) { return ('0' + ((x + 256) % 256).toString(16)).slice(-2); }).join('');
}
function withLock_(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) throw new Error('busy, try again');
  try { return fn(); } finally { lock.releaseLock(); }
}
function ensureSheet_(ss, name, cols) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.getRange(1, 1, 1, cols.length).setValues([cols]);
  else if (!HDR_OK_[name]) {
    // 新版本加了欄位時，補上標題列（舊資料不動）
    var h = sh.getRange(1, 1, 1, cols.length).getValues()[0];
    if (cols.some(function (c, j) { return String(h[j]) !== c; })) sh.getRange(1, 1, 1, cols.length).setValues([cols]);
  }
  HDR_OK_[name] = true;
  return sh;
}
var HDR_OK_ = {};
function sheet_(name, cols) { return ensureSheet_(SpreadsheetApp.getActiveSpreadsheet(), name, cols); }
function readAll_(name, cols) {
  var sh = sheet_(name, cols), n = sh.getLastRow() - 1;
  if (n <= 0) return [];
  var vals = sh.getRange(2, 1, n, cols.length).getValues();
  return vals.map(function (row, i) {
    var o = { _row: i + 2 };
    cols.forEach(function (c, j) { o[c] = row[j]; });
    o.id = String(o.id);
    ['name', 'note', 'authorName', 'cat', 'num', 'lang'].forEach(function (c) { if (c in o) o[c] = String(o[c]); });
    return o;
  }).filter(function (o) { return o.id; });
}
function findRow_(name, cols, id) {
  if (!id) return null; id = String(id);
  var rows = readAll_(name, cols);
  for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return rows[i];
  return null;
}
function countRows_(name) { return Math.max(0, SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name).getLastRow() - 1); }
// 防止名字被試算表當成公式（=、+、-、@ 開頭），也避免被轉成數字或日期
function cell_(v) {
  if (typeof v !== 'string') return v;
  return /^[=+\\-@'0-9]/.test(v) || /^(true|false)$/i.test(v) ? "'" + v : v;
}
function appendRow_(name, cols, o) {
  sheet_(name, cols).appendRow(cols.map(function (c) { return o[c] === undefined ? '' : cell_(o[c]); }));
}
function updateRow_(name, cols, row, patch) {
  var sh = sheet_(name, cols);
  Object.keys(patch).forEach(function (k) {
    var j = cols.indexOf(k);
    if (j >= 0) sh.getRange(row, j + 1).setValue(cell_(patch[k]));
  });
}
`,de=`bbtactics.demo`;function fe(){try{return JSON.parse(localStorage.getItem(de))||null}catch{return null}}var pe=e=>[...new Uint8Array(e)].map(e=>e>127?e-256:e);function me(e){let t=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2],n=new TextEncoder().encode(e),r=n.length,i=r+9+63>>6<<6,a=new Uint8Array(i);a.set(n),a[r]=128;let o=new DataView(a.buffer);o.setUint32(i-4,r*8),o.setUint32(i-8,Math.floor(r/2**29));let s=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],c=new Uint32Array(64),l=(e,t)=>e>>>t|e<<32-t;for(let e=0;e<i;e+=64){for(let t=0;t<16;t++)c[t]=o.getUint32(e+t*4);for(let e=16;e<64;e++){let t=l(c[e-15],7)^l(c[e-15],18)^c[e-15]>>>3,n=l(c[e-2],17)^l(c[e-2],19)^c[e-2]>>>10;c[e]=c[e-16]+t+c[e-7]+n|0}let[n,r,i,a,u,d,f,p]=s;for(let e=0;e<64;e++){let o=p+(l(u,6)^l(u,11)^l(u,25))+(u&d^~u&f)+t[e]+c[e]|0,s=(l(n,2)^l(n,13)^l(n,22))+(n&r^n&i^r&i)|0;p=f,f=d,d=u,u=a+o|0,a=i,i=r,r=n,n=o+s|0}s=s.map((e,t)=>e+[n,r,i,a,u,d,f,p][t]|0)}let u=new Uint8Array(32),d=new DataView(u.buffer);return s.forEach((e,t)=>d.setUint32(t*4,e)),u}function j(){let e=fe()||{sheets:{},props:{},cache:{}},t=()=>{try{localStorage.setItem(de,JSON.stringify(e))}catch{}},n=e=>typeof e==`string`&&e.startsWith(`'`)?e.slice(1):e,r=t=>{let r=e.sheets[t]||(e.sheets[t]=[]);return{getLastRow:()=>r.length,clear(){r.length=0},appendRow(e){r.push(e.map(n))},getRange(e,t,i=1,a=1){return{setValues(i){i.forEach((i,a)=>{for(;r.length<e+a;)r.push([]);i.forEach((i,o)=>r[e-1+a][t-1+o]=n(i))})},getValues(){let n=[];for(let o=0;o<i;o++){let i=[];for(let n=0;n<a;n++)i.push(r[e-1+o]?.[t-1+n]??``);n.push(i)}return n},setValue(i){for(;r.length<e;)r.push([]);r[e-1][t-1]=n(i)},getValue(){return r[e-1]?.[t-1]??``}}}}},i={getName:()=>`試用球隊`,getSheetByName:t=>e.sheets[t]?r(t):null,insertSheet:t=>(e.sheets[t]=[],r(t))},a={SpreadsheetApp:{getActiveSpreadsheet:()=>i},PropertiesService:{getScriptProperties:()=>({getProperty:t=>e.props[t]??null,setProperty:(t,n)=>{e.props[t]=String(n)}})},CacheService:{getScriptCache:()=>({get:t=>e.cache[t]??null,put:(t,n)=>{e.cache[t]=n}})},LockService:{getScriptLock:()=>({tryLock:()=>!0,releaseLock(){}})},Utilities:{DigestAlgorithm:{SHA_256:1},Charset:{UTF_8:1},getUuid:()=>crypto.randomUUID(),computeDigest:(e,t)=>pe(me(String(t)))},ContentService:{MimeType:{JSON:1},createTextOutput:e=>({setMimeType(){return this},s:e})},Logger:{log(){}}},o=Object.keys(a),s=Function(...o,ue+`;return{setup,doPost}`)(...o.map(e=>a[e]));return e.props.TEAM_CODE||(s.setup(),t()),{demo:!0,codes:()=>({team:e.props.TEAM_CODE,owner:e.props.OWNER_CODE}),async call(e){await new Promise(e=>setTimeout(e,120));let n=s.doPost({postData:{contents:JSON.stringify(e)}});return t(),JSON.parse(n.s)},reset(){try{localStorage.removeItem(de)}catch{}}}}var M=e=>document.getElementById(e),N=e=>String(e??``).replace(/[&<>"']/g,e=>`&#`+e.charCodeAt(0)+`;`),P={get(e){try{return JSON.parse(localStorage.getItem(e))}catch{return null}},set(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}},del(e){try{localStorage.removeItem(e)}catch{}}},F=P.get(`bbtactics.me`)?.me?.lang===`zh`?`zh`:`ja`,I=(t,...n)=>{let r=e[F][t]??t;return n.forEach((e,t)=>{r=r.replace(n.length>1?`%`+(t+1):`%`,e)}),r},L=ae?null:j(),R=oe(L),z=null,B=null,V=P.get(`bbtactics.list`)||[],H=P.get(`bbtactics.players`)||[],U=null,he=`all`,ge=``,_e=null,ve=!1,ye=!1,be=e=>!!z&&(z.role===`owner`||e.authorId===z.id),xe=e=>{let t=e&&H.find(t=>t.id===e);return t?t.name:``},W=ie({svg:M(`court`)},{onUi:Y,onChange:e=>P.set(`bbtactics.cur`,{play:e,base:U}),label:(e,t)=>xe(t.cast&&t.cast[e])}),G=()=>W.play;function K(e,t=`msg`){M(t).textContent=e,clearTimeout(K[t]),K[t]=setTimeout(()=>M(t).textContent=``,4500)}function q(e){return e.network?I(`networkErr`):{"bad code":I(`badInvite`),"too many attempts":I(`badInvite`),"bad number":I(`badNum`),"too many players":I(`tooManyPlayers`)}[e.message]||e.message}function J(e){z=e,e&&(e.lang===`zh`||e.lang===`ja`)?F=e.lang:e||(F=`ja`)}function Se(){let e=M(`banner`),t=[];if(L){let e=L.codes();t.push(N(I(`demo`,e.team,e.owner)))}ve&&t.push(N(I(`stale`))+` <button type="button" id="retry">${N(I(`retry`))}</button>`),e.hidden=!t.length,e.innerHTML=t.join(` `);let n=M(`retry`);n&&(n.onclick=Z)}function Y(){document.querySelectorAll(`[data-t]`).forEach(e=>{let t=e.dataset.t;t===`title`?e.innerHTML=I(t):e.textContent=I(t)});let e=G();M(`play`).textContent=W.playing?I(`stop`):I(`play`),[`move`,`run`,`drib`,`pass`,`scr`,`erase`].forEach(e=>M(`t-`+e).classList.toggle(`on`,W.tool===e)),M(`s-half`).classList.toggle(`on`,e.size===`half`),M(`s-full`).classList.toggle(`on`,e.size===`full`),M(`r-mini`).classList.toggle(`on`,e.rule===`mini`),M(`r-fiba`).classList.toggle(`on`,e.rule===`fiba`),document.querySelectorAll(`#lzh,.lzh`).forEach(e=>e.classList.toggle(`on`,F===`zh`)),document.querySelectorAll(`#lja,.lja`).forEach(e=>e.classList.toggle(`on`,F===`ja`)),M(`defOn`).checked=e.def,M(`undo`).disabled=!W.canUndo()||W.playing,M(`redo`).disabled=!W.canRedo()||W.playing,M(`delStep`).disabled=e.frames.length<2||W.playing,M(`play`).disabled=e.frames.length<2,M(`steps`).innerHTML=e.frames.map((t,n)=>`<button type="button" data-i="${n}" class="${n===e.cur?`on`:``}" aria-label="${N(I(`step`))} ${n+1}">${n+1}</button>`).join(``),M(`stepTag`).textContent=`${I(`step`)} ${e.cur+1} / ${e.frames.length}`;let n=e.desc&&e.desc[F];M(`pdesc`).textContent=n||``,M(`pdesc`).hidden=!n;let r=M(`pname`);r.placeholder=I(`name`),document.activeElement!==r&&(r.value=e.name||``);let i=M(`pnote`);i.placeholder=I(`memo`),document.activeElement!==i&&(i.value=e.note||``);let a=M(`pcat`);a.innerHTML=`<option value="">${N(I(`noCat`))}</option>`+t.map(e=>`<option value="${e[0]}">${N(e[F===`ja`?2:1])}</option>`).join(``),a.value=e.cat||``,M(`q`).placeholder=I(`search`);let o=!U||be(U);M(`save`).disabled=!z||ye,M(`saveCopy`).disabled=!z||ye||!U,M(`save`).title=o?``:I(`notYours`,U?.authorName||``),M(`court`).setAttribute(`aria-label`,I(`court_aria`)),document.documentElement.lang=F===`ja`?`ja`:`zh-Hant`,document.title=F===`ja`?`バスケ作戦ボード`:`籃球戰術板`,Ce(),M(`rosterBtn`).disabled=!z,M(`langSeg`).hidden=!(z&&z.role===`owner`),M(`acct`).hidden=!z,z&&(M(`teamName`).textContent=B?.name||``,M(`meName`).textContent=z.name+(z.role===`owner`?` · `+I(`owner`):``)),Ee(),Se()}function Ce(){let e=G().cast||{},t=e=>`<option value="">${N(I(`none`))}</option>`+H.map(t=>`<option value="${N(t.id)}"${t.id===e?` selected`:``}>${N((t.num===``?``:t.num+` `)+t.name)}</option>`).join(``);document.activeElement&&document.activeElement.closest&&document.activeElement.closest(`#cast`)||(M(`cast`).innerHTML=[`o1`,`o2`,`o3`,`o4`,`o5`].map((n,r)=>`<label><span class="dot" aria-hidden="true">${r+1}</span><select data-o="${n}" aria-label="${N(I(`castH`))} ${r+1}">${t(e[n])}</select></label>`).join(``))}function X(e){H=Array.isArray(e)?e:[],P.set(`bbtactics.players`,H)}function we(e){return e?new Date(e).toLocaleDateString(F===`ja`?`ja-JP`:`zh-TW`,{month:`numeric`,day:`numeric`}):``}function Te(e){let n=t.find(t=>t[0]===e);return n?n[F===`ja`?2:1]:I(`noCat`)}function Ee(){let e={};V.forEach(t=>{let n=t.cat||``;e[n]=(e[n]||0)+1});let n=[[`all`,I(`allCats`),V.length],...t.filter(t=>e[t[0]]).map(t=>[t[0],t[F===`ja`?2:1],e[t[0]]]),...e[``]?[[``,I(`noCat`),e[``]]]:[]];M(`cats`).innerHTML=n.map(e=>`<button type="button" data-cat="${e[0]}" class="${he===e[0]?`on`:``}">${N(e[1])} ${e[2]}</button>`).join(``);let r=ge.trim().toLowerCase(),i=V.filter(e=>(he===`all`||(e.cat||``)===he)&&(!r||String(e.name).toLowerCase().includes(r)||String(e.authorName).toLowerCase().includes(r)));M(`list`).innerHTML=V.length?i.length?i.map(e=>`<li class="${U&&U.id===e.id?`cur`:``}"><div class="sx"><b>${N(e.name||I(`untitled`))}</b><span>${N(Te(e.cat))} · ${N(e.authorId===z?.id?I(`mine`):e.authorName)} · ${N(we(e.updatedAt))}</span>${e.note?`<span>${N(e.note)}</span>`:``}</div><button type="button" data-open="${N(e.id)}">${N(I(`open`))}</button>`+(be(e)?`<button type="button" data-del="${N(e.id)}">${N(_e===e.id?I(`sure`):I(`del`))}</button>`:``)+`</li>`).join(``):`<li><span class="small" style="margin:0">${N(I(`noMatch`))}</span></li>`:`<li><span class="small" style="margin:0">${N(I(z?`noPlays`:`loading`))}</span></li>`;let a=F===`ja`?2:1;M(`samples`).innerHTML=`<li><span class="sx">${N(I(`blankH`))}</span><button type="button" data-sample="bh">${N(I(`open`))}</button></li><li><span class="sx">${N(I(`blankF`))}</span><button type="button" data-sample="bf">${N(I(`open`))}</button></li>`+t.map(e=>{let t=T.filter(t=>t.cat===e[0]);return`<li class="cat"><details data-cat="${e[0]}"${De.has(e[0])?` open`:``}><summary>${N(e[a])}<small> ${t.length}</small></summary><ul>`+t.map(e=>`<li><div class="sx"><b>${N(e[F])}</b><span>${N(F===`ja`?e.dja:e.dzh)}</span></div><button type="button" data-sample="${e.id}">${N(I(`open`))}</button></li>`).join(``)+`</ul></details></li>`}).join(``)}var De=new Set([`two`]);function Oe(e){V=e,P.set(`bbtactics.list`,e);let t=new Set(e.map(e=>e.id));(()=>{try{return Object.keys(localStorage)}catch{return[]}})().filter(e=>e.startsWith(`bbtactics.play.`)&&!t.has(e.slice(15))).forEach(e=>P.del(e))}async function Z(){try{let e=await R.call(`list`);J(e.me),B=e.team,Oe(e.plays),e.players&&X(e.players),W.playing||W.redraw(),ve=!1,P.set(`bbtactics.me`,{me:z,team:B})}catch(e){if(e.network){ve=!0;let e=P.get(`bbtactics.me`);e&&!z&&(J(e.me),B=e.team)}else e.message===`not signed in`?(J(null),B=null,Oe([]),Ne()):K(I(`loadFail`,q(e)))}Y()}async function ke(e){let t=V.find(t=>t.id===e);if(!t)return;let n=null,r=P.get(`bbtactics.play.`+e);if(r&&r.updatedAt===t.updatedAt)n=r.data;else try{let t=await R.call(`get`,{id:e});n=t.play.data,P.set(`bbtactics.play.`+e,{updatedAt:t.play.updatedAt,data:n})}catch(e){if(r)n=r.data;else{K(I(`loadFail`,q(e)));return}}try{let e=b({...JSON.parse(n),id:t.id,name:t.name,note:t.note,cat:t.cat,size:t.size,rule:t.rule});U={id:t.id,authorId:t.authorId,authorName:t.authorName,updatedAt:t.updatedAt},W.load(e),Me()}catch(e){K(I(`loadFail`,e.message))}}async function Ae(e){if(!z||ye)return;let t=G();if(t.name.trim()||(t.name=I(`untitled`)),!e&&U&&!be(U)){K(I(`notYours`,U.authorName));return}let n={play:{id:e||!U?null:U.id,name:t.name.trim(),cat:t.cat||``,note:t.note||``,size:t.size,rule:t.rule,data:JSON.stringify({frames:t.frames,def:t.def,desc:t.desc,cast:t.cast||{}})}};n.play.id&&(n.baseUpdatedAt=U.updatedAt),ye=!0,K(I(`saving`)),Y();let r=!1;try{let e;try{e=await R.call(`save`,n)}catch(t){if(t.message===`conflict`)n.play.id=null,delete n.baseUpdatedAt,e=await R.call(`save`,n),r=!0;else throw t}U={id:e.play.id,authorId:e.play.authorId,authorName:e.play.authorName,updatedAt:e.play.updatedAt},t.id=e.play.id,P.set(`bbtactics.play.`+e.play.id,{updatedAt:e.play.updatedAt,data:n.play.data}),K(r?I(`conflict`):I(`savedOk`,t.name)),await Z()}catch(e){K(I(`saveFail`,e.message===`not yours`?I(`notYours`,U?.authorName||``):q(e)))}finally{ye=!1,Y()}}async function je(e){try{await R.call(`delete`,{id:e}),P.del(`bbtactics.play.`+e),U?.id===e&&(U=null),K(I(`deleted`)),await Z()}catch(e){K(I(`saveFail`,q(e)))}}function Me(){let e=matchMedia(`(prefers-reduced-motion: reduce)`).matches;innerWidth<900&&M(`stage`).scrollIntoView?.({block:`start`,behavior:e?`auto`:`smooth`})}function Ne(){let e=M(`welcome`);if(e.open)return;let t=new URLSearchParams(location.search).get(`code`);if(t&&(M(`jCode`).value=t),M(`demoInfo`).hidden=!L,L){let e=L.codes();M(`demoInfo`).textContent=I(`demo`,e.team,e.owner)}e.showModal()}M(`welcome`).addEventListener(`cancel`,e=>e.preventDefault()),M(`joinForm`).onsubmit=async e=>{e.preventDefault(),M(`jErr`).textContent=``,M(`jGo`).disabled=!0;try{let e=await R.call(`join`,{code:M(`jCode`).value,name:M(`jName`).value});R.setToken(e.token),J(e.member),B=e.team,M(`welcome`).close(),history.replaceState(null,``,location.pathname),K(I(`joined`,B.name)),await Z()}catch(e){M(`jErr`).textContent=q(e)}finally{M(`jGo`).disabled=!1}},M(`jTokGo`).onclick=async()=>{let e=M(`jTok`).value.trim();if(M(`jErr`).textContent=``,e){R.setToken(e);try{let e=await R.call(`me`);J(e.member),B=e.team,M(`welcome`).close(),await Z()}catch(e){R.setToken(``),M(`jErr`).textContent=q(e)}}};async function Pe(){if(z){M(`aTeam`).textContent=B?.name||``,M(`aName`).value=z.name,M(`aTok`).value=R.token,M(`ownerBox`).hidden=z.role!==`owner`,z.role===`owner`&&(M(`aInvite`).value=Fe(),M(`aTeamName`).value=B?.name||``),M(`aMembers`).innerHTML=`<li><span class="small">${N(I(`loading`))}</span></li>`,M(`acctDlg`).showModal();try{let e=await R.call(`members`);M(`aMembers`).innerHTML=e.members.map(e=>`<li><div class="sx"><b>${N(e.name)}</b><span>${N(e.role===`owner`?I(`owner`):I(`coach`))}${e.lastSeen?` · `+N(I(`lastSeen`))+` `+N(we(e.lastSeen)):``}</span></div>`+(z.role===`owner`&&e.id!==z.id?`<button type="button" data-rm="${N(e.id)}">${N(I(`remove`))}</button>`:``)+`</li>`).join(``)}catch(e){M(`aMembers`).innerHTML=`<li><span class="err">${N(q(e))}</span></li>`}}}var Fe=()=>B?.code?location.origin+location.pathname+`?code=`+encodeURIComponent(B.code):``;M(`acct`).onclick=Pe,M(`aRename`).onclick=async()=>{try{J((await R.call(`rename`,{name:M(`aName`).value})).member),K(I(`renamed`),`aMsg`),await Z()}catch(e){K(q(e),`aMsg`)}},M(`aTokCopy`).onclick=()=>He(M(`aTok`).value,`aMsg`),M(`aInvCopy`).onclick=()=>He(M(`aInvite`).value,`aMsg`);var Ie=!1;M(`aRotate`).onclick=async()=>{if(!Ie)Ie=!0,M(`aRotate`).textContent=I(`newCodeSure`),setTimeout(()=>{Ie=!1,M(`aRotate`).textContent=I(`newCode`)},5e3);else{Ie=!1;try{B=(await R.call(`rotateCode`)).team,M(`aInvite`).value=Fe(),K(I(`rotated`),`aMsg`)}catch(e){K(q(e),`aMsg`)}M(`aRotate`).textContent=I(`newCode`)}},M(`aTeamSave`).onclick=async()=>{try{B=(await R.call(`setTeamName`,{name:M(`aTeamName`).value})).team,M(`aTeam`).textContent=B.name,K(I(`renamed`),`aMsg`),Y()}catch(e){K(q(e),`aMsg`)}};var Le=null;M(`aMembers`).onclick=async e=>{let t=e.target.closest(`[data-rm]`);if(!t)return;let n=t.dataset.rm;if(Le!==n)Le=n,t.textContent=I(`removeSure`);else{Le=null;try{await R.call(`removeMember`,{id:n}),K(I(`removed`),`aMsg`),Pe()}catch(e){K(q(e),`aMsg`)}}};var Re=!1;M(`aOut`).onclick=()=>{Re?(R.setToken(``),J(null),B=null,Oe([]),X([]),P.del(`bbtactics.me`),U=null,M(`acctDlg`).close(),Y(),Ne()):(Re=!0,M(`aOut`).textContent=I(`signOutSure`),setTimeout(()=>{Re=!1,M(`aOut`).textContent=I(`signOut`)},6e3))},document.querySelectorAll(`[data-close]`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close());var ze=null,Q=null;function $(){M(`rNum`).placeholder=I(`num`),M(`rName`).placeholder=I(`playerName`),M(`rGo`).textContent=I(ze?`update`:`add`),M(`rCancel`).hidden=!ze,M(`rList`).innerHTML=H.length?H.map(e=>`<li><span class="n">${N(e.num)}</span><div class="sx"><b>${N(e.name)}</b></div><button type="button" data-ed="${N(e.id)}">${N(I(`edit`))}</button><button type="button" data-rp="${N(e.id)}">${N(Q===e.id?I(`removeSure`):I(`remove`))}</button></li>`).join(``):`<li><span class="small" style="margin:0">${N(I(`noPlayers`))}</span></li>`}function Be(){ze=null,M(`rNum`).value=``,M(`rName`).value=``,$()}M(`rosterBtn`).onclick=async()=>{if(!z)K(I(`signInFirst`));else{Q=null,Be(),M(`rosterDlg`).showModal();try{X((await R.call(`players`)).players),$(),Y()}catch(e){e.network||K(q(e),`rMsg`)}}},M(`rForm`).onsubmit=async e=>{e.preventDefault();let t=M(`rName`).value.trim(),n=M(`rNum`).value.trim();if(t){if(n&&!/^\d{1,2}$/.test(n))K(I(`badNum`),`rMsg`);else{M(`rGo`).disabled=!0;try{X((await R.call(`savePlayer`,{player:{id:ze,name:t,num:n}})).players),Be(),K(I(`playerSaved`),`rMsg`),W.redraw()}catch(e){K(q(e),`rMsg`)}finally{M(`rGo`).disabled=!1}}}},M(`rCancel`).onclick=Be;function Ve(e){let t=[],n=[];return e.split(/\r?\n/).forEach((e,r)=>{let i=e.replace(/[\u3000]/g,` `).replace(/[０-９]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248)).trim();if(!i)return;let a=i.split(/[\t,，、]+|\s+/).filter(Boolean),o=``,s;/^\d{1,2}$/.test(a[a.length-1])&&a.length>1?(o=String(+a.pop()),s=a.join(` `)):(/^\d{1,2}$/.test(a[0])&&a.length>1&&(o=String(+a.shift())),s=a.join(` `)),!s||/^\d+$/.test(s)||[...s].length>12?n.push(r+1):t.push({name:s,num:o})}),{ok:t,bad:n}}M(`rBulkGo`).onclick=async()=>{M(`rBulkErr`).textContent=``;let{ok:e,bad:t}=Ve(M(`rPaste`).value);if(t.length)M(`rBulkErr`).textContent=I(`bulkBad`,t.join(`, `));else if(e.length){M(`rBulkGo`).disabled=!0;try{X((await R.call(`savePlayers`,{players:e})).players),M(`rPaste`).value=``,M(`rBulk`).open=!1,$(),K(I(`bulkDone`,e.length),`rMsg`),W.redraw()}catch(e){M(`rBulkErr`).textContent=q(e)}finally{M(`rBulkGo`).disabled=!1}}},M(`rList`).onclick=async e=>{let t=e.target.closest(`button`);if(!t)return;if(t.dataset.ed){let e=H.find(e=>e.id===t.dataset.ed);if(!e)return;ze=e.id,M(`rNum`).value=e.num,M(`rName`).value=e.name,$(),M(`rName`).focus();return}let n=t.dataset.rp;if(n){if(Q!==n)Q=n,$(),setTimeout(()=>{Q===n&&(Q=null,$())},5e3);else{Q=null;try{X((await R.call(`removePlayer`,{id:n})).players),ze===n?Be():$(),K(I(`playerSaved`),`rMsg`),W.redraw()}catch(e){K(q(e),`rMsg`)}}}},M(`cast`).onchange=e=>{let t=e.target.closest(`select[data-o]`);if(!t)return;let n={...G().cast||{}};t.value?n[t.dataset.o]=t.value:delete n[t.dataset.o],t.blur(),W.setCast(n)};async function He(e,t=`msg`){try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,document.body.append(t),t.select(),document.execCommand(`copy`),t.remove()}K(I(`copied`),t)}M(`shareBtn`).onclick=async()=>{let e=G(),t=await ce({name:e.name,note:e.note,cat:e.cat,size:e.size,rule:e.rule,def:e.def,desc:e.desc,cast:e.cast||{},frames:e.frames});M(`shTitle`).textContent=I(`share`),M(`shHint`).textContent=I(`shareHint`),M(`shText`).value=t,M(`shText`).readOnly=!0,M(`shCopy`).hidden=!1,M(`shImport`).hidden=!0,M(`shErr`).textContent=``,M(`shareDlg`).showModal()},M(`importBtn`).onclick=()=>{M(`shTitle`).textContent=I(`importCode`),M(`shHint`).textContent=I(`importHint`),M(`shText`).value=``,M(`shText`).readOnly=!1,M(`shCopy`).hidden=!0,M(`shImport`).hidden=!1,M(`shErr`).textContent=``,M(`shareDlg`).showModal(),M(`shText`).focus()},M(`shCopy`).onclick=()=>He(M(`shText`).value),M(`shImport`).onclick=async()=>{try{let e=b(await le(M(`shText`).value));e.id=null,U=null,W.load(e),M(`shareDlg`).close(),K(I(`imported`,e.name||I(`untitled`))),Me()}catch{M(`shErr`).textContent=I(`badCode`)}},[`move`,`run`,`drib`,`pass`,`scr`,`erase`].forEach(e=>M(`t-`+e).onclick=()=>W.setTool(e)),M(`undo`).onclick=()=>W.undo(),M(`redo`).onclick=()=>W.redo(),M(`clr`).onclick=()=>W.clearLines(),M(`rst`).onclick=()=>W.resetPos(),M(`add`).onclick=()=>W.addStep(),M(`delStep`).onclick=()=>W.delStep(),M(`play`).onclick=()=>W.toggle(),M(`steps`).onclick=e=>{let t=e.target.closest(`button`);t&&W.goStep(+t.dataset.i)},M(`s-half`).onclick=()=>W.setSize(`half`),M(`s-full`).onclick=()=>W.setSize(`full`),M(`r-mini`).onclick=()=>W.setRule(`mini`),M(`r-fiba`).onclick=()=>W.setRule(`fiba`),M(`defOn`).onchange=e=>W.setDef(e.target.checked);var Ue=e=>{z&&z.role===`owner`&&(F=e,z.lang=e,P.set(`bbtactics.me`,{me:z,team:B}),Y(),R.call(`setLang`,{lang:e}).catch(()=>{}))};document.querySelectorAll(`#lzh,.lzh`).forEach(e=>e.onclick=()=>Ue(`zh`)),document.querySelectorAll(`#lja,.lja`).forEach(e=>e.onclick=()=>Ue(`ja`)),M(`pname`).oninput=e=>{G().name=e.target.value,P.set(`bbtactics.cur`,{play:G(),base:U})},M(`pnote`).oninput=e=>{G().note=e.target.value,P.set(`bbtactics.cur`,{play:G(),base:U})},M(`pcat`).onchange=e=>{G().cat=e.target.value,P.set(`bbtactics.cur`,{play:G(),base:U})},M(`save`).onclick=()=>Ae(!1),M(`saveCopy`).onclick=()=>Ae(!0),M(`newp`).onclick=()=>{U=null,W.load(_())},M(`q`).oninput=e=>{ge=e.target.value,Ee()},M(`cats`).onclick=e=>{let t=e.target.closest(`[data-cat]`);t&&(he=t.dataset.cat,Ee())},M(`list`).onclick=e=>{let t=e.target.closest(`button`);t&&(t.dataset.open&&ke(t.dataset.open),t.dataset.del&&(_e===t.dataset.del?(_e=null,je(t.dataset.del)):(_e=t.dataset.del,Ee(),setTimeout(()=>{_e=null,Ee()},5e3))))},M(`samples`).onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset.sample;U=null,W.load(n===`bh`?_():n===`bf`?Object.assign(_(),{size:`full`}):re(n,F)),Me()},M(`samples`).addEventListener(`toggle`,e=>{let t=e.target;t.dataset&&t.dataset.cat&&(t.open?De.add(t.dataset.cat):De.delete(t.dataset.cat))},!0),addEventListener(`keydown`,e=>{/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`&&(e.preventDefault(),e.shiftKey?W.redo():W.undo())}),addEventListener(`online`,()=>{ve&&Z()});{let e=P.get(`bbtactics.cur`),t=null;try{t=e&&e.play?b(e.play):null,t&&(t.id=e.play.id||null,t.cur=Math.min(e.play.cur||0,t.frames.length-1))}catch{t=null}U=t&&e.base||null,W.load(t||re(`pr`,F),{keepHistory:!1})}R.signedIn?Z():(Y(),Ne()),`serviceWorker`in navigator&&!L&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{}),window.__app={board:W,api:R,state:()=>({me:z,team:B,plays:V,base:U})};
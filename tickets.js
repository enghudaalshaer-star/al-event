/* بطاقات الدخول (QR) — مواكب النجاح
   مشترك بين: صفحة التسجيل، صفحة البطاقات ticket.html، لوحة التحكم، الماسح gate.html
   مولّد QR: qrcode-generator 2.0.4 — Copyright (c) 2009 Kazuhiko Arase — MIT License */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,(function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1}))},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(o*r,n*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(t,r){var e=n("友");if(2!=e.length||38726!=(e[0]<<8|e[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)};
(function () {
  'use strict';
  const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // ٣٢ حرفاً: بدون O/0 و I/1 حتى لا تختلط
  const PFX = 'MW-';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
  // للبحث: توحيد الهمزات والتاء المربوطة والألف المقصورة وحذف التشكيل والتطويل
  const norm = s => clean(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').toLowerCase();

  // رمز عشوائي من ١٠ أحرف (٥٠ بت): لا يُخمَّن، وقصير جداً حتى يكون الـ QR بأصغر حجم (الإصدار ١) فيُقرأ بسرعة
  function newTid() { const r = crypto.getRandomValues(new Uint8Array(10)); let s = ''; for (let i = 0; i < 10; i++) s += ALPH[r[i] & 31]; return s; }
  const qrText = tid => PFX + tid;
  function parseQR(text) {
    const t = String(text || '').trim().toUpperCase();
    let m = t.match(/MW-([A-Z0-9]{10})(?![A-Z0-9])/); if (m) return m[1];
    m = t.match(/[?&]P=([A-Z0-9]{10})(?![A-Z0-9])/); if (m) return m[1];
    if (/^[A-Z0-9]{10}$/.test(t)) return t;
    return null;
  }

  // ───── إعدادات البطاقة (من لوحة التحكم: sev_settings/app.tk) ─────
  const DEF_WA = 'السلام عليكم ورحمة الله،\n{الاسم}، هذه بطاقة الدخول إلى {الحفل}.\nاحتفظي بها واعرضيها على الباب:\n{الرابط}';
  const DEF = {
    on: false,
    fTitle: true, fParty: true, fPlace: true, fSchool: false, fRole: true, fSeat: false, fCode: true,
    note: 'اعرضي هذا الرمز على الباب. ارفعي سطوع الشاشة لتسريع المسح.',
    gSeat: false, gSchool: true, gPay: true,
    waTpl: DEF_WA
  };
  const cfg = S => Object.assign({}, DEF, (S && S.tk) || {});

  // ───── الرسوم ─────
  // الإعدادات S.price = {stu, mom, ex, exFree, sub}: مبلغ الطالبة، الأم، كل مرافق (٠ = مجاني)،
  // عدد المرافقين المجانيين، و sub = أول مرافق مجاني بدل الأم إذا لم تحضر
  // كل تسجيل يحفظ أسعاره لحظة التسجيل pr = {s, m, x:[سعر كل مرافق]} (و z = معفى من اللوحة)،
  // فتغيير الأسعار لاحقاً يسري على التسجيلات الجديدة فقط. التسجيل القديم بدون pr = القاعدة القديمة
  const num = (v, d) => { v = Number(v); return isFinite(v) && v >= 0 ? Math.round(v) : d; };
  // الأسعار لكل نوع رابط: price = {school: {...}, gen: {...}, staff: {each}}؛ القديم (بدون أنواع) = نفس الأسعار للمدارس والعام
  function priceOf(S, kind) { const P = (S && S.price) || {}; return (P.school || P.gen || P.staff) ? (P[kind] || {}) : (kind === 'staff' ? {} : P); }
  // sch (اختياري): وثيقة الرابط؛ إن كان له أسعار خاصة price تُستعمل بدل أسعار الإعدادات
  const ownPrice = sch => !!(sch && sch.price && typeof sch.price === 'object');
  function priceCfg(S, kind, sch) { S = S || {}; const p = ownPrice(sch) ? sch.price : priceOf(S, kind || 'school'); return { stu: num(p.stu, 0), mom: num(p.mom, 0), ex: num(p.ex, num(S.fee, 500)), exFree: num(p.exFree, 0), sub: p.sub !== false }; }
  const staffEach = S => num(priceOf(S, 'staff').each, 0);
  // حد المرافقين الإضافيين للرابط: حده الخاص maxExtras إن وُجد، وإلا الإعدادات
  const maxExOf = (S, sch) => (sch && sch.maxExtras != null && sch.maxExtras !== '') ? num(sch.maxExtras, 0) : num(S && S.maxExtras != null ? S.maxExtras : 2, 2);
  const kindOf = r => r && r.schoolId === 'GENERAL' ? 'gen' : 'school';
  const freeN = (c, mother) => c.exFree + (!mother && c.sub ? 1 : 0);
  const exPrice = (c, mother, i) => i < freeN(c, mother) ? 0 : c.ex;
  function makePr(S, mother, n, kind, sch) { const c = priceCfg(S, kind, sch); return { s: c.stu, m: mother ? c.mom : 0, x: Array.from({ length: n }, (_, i) => exPrice(c, mother, i)) }; }
  // S: الإعدادات، أو رقم (رسم المرافق للتسجيلات القديمة)
  function prOf(r, S) {
    const n = (r.extras || []).length, p = r.pr;
    if (p && Array.isArray(p.x)) return { s: num(p.s, 0), m: r.mother ? num(p.m, 0) : 0, x: Array.from({ length: n }, (_, i) => num(p.x[i], 0)), z: !!p.z };
    const f = typeof S === 'number' ? S : num(S && S.fee, 500);
    return { s: 0, m: 0, x: Array.from({ length: n }, (_, i) => (!r.mother && i === 0) ? 0 : f), legacy: true };
  }
  const sumPr = p => p.s + p.m + p.x.reduce((a, b) => a + b, 0);
  const dueOf = (r, S) => sumPr(prOf(r, S));
  // عدد الأشخاص الذين عليهم رسم في التسجيل
  const paidN = (r, S) => { const p = prOf(r, S); return (p.s > 0 ? 1 : 0) + (p.m > 0 ? 1 : 0) + p.x.filter(v => v > 0).length; };

  // ───── الأشخاص الذين لهم بطاقات ─────
  // التسجيل: tk = {s: الطالبة, m: الأم, e: [المرافقون بنفس ترتيب extras]}، و tks = كل الرموز (للبحث بالرمز)
  // S: الإعدادات (للرسوم) أو رقم رسم المرافق (قديم)
  function persons(r, S) {
    const tk = r.tk || {}, out = [], em = r.extraMobiles || [], pr = prOf(r, S == null ? 1 : S);
    out.push({ tid: tk.s || '', kind: 's', name: clean(r.studentName), role: 'الطالبة', paid: pr.s > 0, price: pr.s, mobile: r.mobile || '', regId: r.id, schoolId: r.schoolId, partyId: r.partyId || '' });
    if (r.mother) out.push({ tid: tk.m || '', kind: 'm', name: clean(r.motherName) || ('والدة ' + clean(r.studentName)), role: 'والدة الطالبة', paid: pr.m > 0, price: pr.m, mobile: r.motherMobile || '', regId: r.id, schoolId: r.schoolId, partyId: r.partyId || '', of: clean(r.studentName) });
    (r.extras || []).forEach((x, i) => {
      if (!clean(x)) return;
      const v = pr.x[i] || 0, sub = !r.mother && i === 0 && !v;
      out.push({ tid: (tk.e || [])[i] || '', kind: 'e', idx: i, name: clean(x), role: sub ? 'مرافق (بدل الوالدة)' : 'مرافق', paid: v > 0, price: v, mobile: em[i] || '', regId: r.id, schoolId: r.schoolId, partyId: r.partyId || '', of: clean(r.studentName) });
    });
    return out;
  }
  function staffPersons(st) {
    return (st.people || []).map((x, i) => ({ tid: x.t || '', kind: 'k', idx: i, name: clean(x.name), role: clean(x.role) || 'الكادر', staff: true, price: num(x.p, 0), paid: num(x.p, 0) > 0, mobile: x.mobile || '', staffKey: st.key, schoolId: st.schoolId, partyId: st.partyId || '' }));
  }
  // يكمل الرموز الناقصة لتسجيل، ويحافظ على الموجودة (رمز كل مرافق يبقى معه)
  function ensureTk(r) {
    const o = r.tk || {}, e0 = Array.isArray(o.e) ? o.e : [];
    const tk = { s: o.s || newTid(), m: r.mother ? (o.m || newTid()) : '', e: (r.extras || []).map((x, i) => e0[i] || newTid()) };
    const tks = [tk.s, tk.m].concat(tk.e).filter(Boolean);
    const changed = JSON.stringify(tk) !== JSON.stringify({ s: o.s, m: r.mother ? o.m : '', e: e0.slice(0, (r.extras || []).length) }) || JSON.stringify(tks) !== JSON.stringify(r.tks || []);
    return { tk, tks, changed };
  }
  function ensureStaffT(people) {
    let changed = false;
    const out = (people || []).map(x => { if (x.t) return x; changed = true; return Object.assign({}, x, { t: newTid() }); });
    return { people: out, tks: out.map(x => x.t), changed };
  }

  // ───── البحث بالاسم والكنية، أو بالكنية فقط ─────
  // كل كلمة مكتوبة يجب أن تطابق بداية كلمة من الاسم (بأي ترتيب)، و«خطيب» تطابق «الخطيب»
  function nameMatch(q, name) {
    const qw = norm(q).split(' ').filter(Boolean); if (!qw.length) return false;
    const nw = norm(name).split(' ').filter(Boolean);
    const strip = w => w.indexOf('ال') === 0 && w.length > 3 ? w.slice(2) : w;
    return qw.every(a => nw.some(w => w.indexOf(a) === 0 || strip(w).indexOf(strip(a)) === 0));
  }

  // ───── أرقام الكراسي: نفس ترتيب ملف الحفلة (الكادر أولاً، ثم العائلات متجاورة) ─────
  function chairMap(partyId, o) {
    const map = {}, byName = (a, b) => String(a).localeCompare(String(b), 'ar');
    let c = Math.max(1, parseInt(o.start, 10) || 1);
    (o.staff || []).filter(st => st.partyId === partyId).slice().sort((a, b) => byName(o.schoolName(a.schoolId), o.schoolName(b.schoolId)))
      .forEach(st => (st.people || []).forEach(x => { const n = c++; if (x.t) map[x.t] = n; }));
    (o.regs || []).filter(r => r.partyId === partyId).slice()
      .sort((a, b) => byName(o.schoolName(a.schoolId), o.schoolName(b.schoolId)) || String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
      .forEach(r => {
        const tk = r.tk || {};
        const n = c++; if (tk.s) map[tk.s] = n;
        if (r.mother && r.motherName) { const m = c++; if (tk.m) map[tk.m] = m; }
        (r.extras || []).forEach((x, i) => { if (!x) return; const e = c++; const t = (tk.e || [])[i]; if (t) map[t] = e; });
      });
    return map;
  }

  // ───── رسم الـ QR ─────
  function qrMatrix(text) {
    const q = qrcode(0, 'Q'); // تصحيح أخطاء Q: يتحمّل شاشة مخدوشة أو انعكاس ضوء
    q.addData(text, /^[0-9A-Z $%*+\-./:]*$/.test(text) ? 'Alphanumeric' : 'Byte'); q.make();
    const n = q.getModuleCount(), m = [];
    for (let y = 0; y < n; y++) { const row = []; for (let x = 0; x < n; x++) row.push(q.isDark(y, x)); m.push(row); }
    return m;
  }
  function qrSVG(text, label) {
    const m = qrMatrix(text), n = m.length, Z = 4, W = n + Z * 2; let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) d += `M${x + Z} ${y + Z}h1v1h-1z`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" shape-rendering="crispEdges" role="img" aria-label="${esc(label || 'رمز الدخول')}"><rect width="${W}" height="${W}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  }

  // ───── البطاقة على الشاشة ─────
  const CSS = `
.mwt-card{--rose:#E8A5A5;--rose-dk:#A8545A;--ink:#3A2326;--muted:#7A6264;position:relative;background:#fff;color:var(--ink);border-radius:20px;box-shadow:0 1px 0 #eedcdb,0 10px 28px -16px rgba(58,35,38,.35);overflow:hidden;margin:14px auto 0;max-width:400px;text-align:center}
.mwt-top{background:var(--rose);padding:14px 18px 12px;display:flex;align-items:center;gap:12px;text-align:right}
.mwt-top img{width:46px;height:auto;flex:none}
.mwt-top b{display:block;font-size:16px;line-height:1.35}
.mwt-top small{display:block;font-size:12.5px;opacity:.85}
.mwt-qr{padding:18px 18px 8px}
.mwt-qr svg{display:block;width:min(100%,290px);height:auto;margin:0 auto;image-rendering:pixelated}
.mwt-code{direction:ltr;font-size:12px;letter-spacing:.12em;color:var(--muted);margin-top:4px}
.mwt-cut{position:relative;height:22px;margin:6px 0}
.mwt-cut::before{content:"";position:absolute;inset:10px 22px auto;border-top:2px dashed #eedcdb}
.mwt-cut::after{content:"";position:absolute;top:0;right:-11px;left:-11px;height:22px;background:radial-gradient(circle at 0 50%,var(--bgc,#FBF4F3) 10px,transparent 11px) left/11px 22px no-repeat,radial-gradient(circle at 100% 50%,var(--bgc,#FBF4F3) 10px,transparent 11px) right/11px 22px no-repeat}
.mwt-name{font-size:22px;font-weight:700;line-height:1.35;padding:0 16px}
.mwt-role{display:inline-block;margin-top:6px;background:#FBE9E9;color:var(--rose-dk);border-radius:999px;padding:2px 12px;font-size:13px;font-weight:600}
.mwt-of{font-size:13px;color:var(--muted);margin-top:4px}
.mwt-info{margin:12px 16px 0;padding:0;text-align:right;font-size:14px}
.mwt-info div{display:flex;justify-content:space-between;gap:12px;padding:7px 2px;border-top:1px solid #f3e6e5}
.mwt-info dt{color:var(--muted)}
.mwt-info dd{margin:0;font-weight:600;text-align:left}
.mwt-seat dd{font-size:18px}
.mwt-note{margin:12px 16px 0;font-size:12.5px;color:var(--muted);white-space:pre-line}
.mwt-act{display:flex;gap:8px;padding:14px 16px 16px;flex-wrap:wrap}
.mwt-act button,.mwt-act a{flex:1 1 140px;font:inherit;font-weight:600;font-size:14px;border-radius:12px;padding:11px 10px;border:1.5px solid #eedcdb;background:#fff;color:var(--ink);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.mwt-act .pri{background:var(--rose-dk);border-color:var(--rose-dk);color:#fff}
.mwt-act .wa{background:#25D366;border-color:#25D366;color:#fff}
.mwt-act button:focus-visible,.mwt-act a:focus-visible{outline:3px solid var(--rose);outline-offset:2px}
.mwt-none{padding:28px 18px;color:var(--muted)}
@media (prefers-reduced-motion:no-preference){.mwt-card.mwt-new{animation:mwtIn .45s ease-out both}}
@keyframes mwtIn{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}`;
  function injectCSS() { if (document.getElementById('mwt-css')) return; const s = document.createElement('style'); s.id = 'mwt-css'; s.textContent = CSS; document.head.appendChild(s); }

  const fmtDay = d => { try { return new Date(d + 'T12:00:00').toLocaleDateString('ar-SY', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { return d || ''; } };
  function fmtTime(t) { if (!t) return ''; const [h, m] = t.split(':').map(Number); return AR(((h + 11) % 12) + 1 + ':' + String(m).padStart(2, '0')) + (h >= 12 ? ' مساءً' : ' صباحاً'); }
  const when = p => !p ? '' : [p.date ? fmtDay(p.date) : '', p.time ? (p.timeEnd ? fmtTime(p.time) + ' – ' + fmtTime(p.timeEnd) : fmtTime(p.time)) : ''].filter(Boolean).join('، ');

  // ما يظهر على البطاقة حسب إعدادات اللوحة
  function rows(p, ctx) {
    const c = cfg(ctx.S), out = [];
    if (c.fParty && ctx.party) { out.push(['الحفلة', ctx.party.name || 'الحفلة']); const w = when(ctx.party); if (w) out.push(['الموعد', w]); }
    if (c.fPlace && ctx.S && ctx.S.place) out.push(['المكان', ctx.S.place]);
    if (c.fSchool && ctx.schoolName) out.push(['المدرسة', ctx.schoolName]);
    if (c.fSeat && ctx.chairs && ctx.chairs[p.tid]) out.push(['رقم الكرسي', AR(ctx.chairs[p.tid]), 'mwt-seat']);
    return out;
  }
  function cardHTML(p, ctx, actions) {
    injectCSS();
    const c = cfg(ctx.S), title = (ctx.S && ctx.S.title) || 'مواكب النجاح لعام 2026';
    if (!p.tid) return `<article class="mwt-card"><div class="mwt-name" style="padding-top:18px">${esc(p.name)}</div><div class="mwt-none">البطاقة غير جاهزة بعد. تواصلي مع الجهة المنظّمة.</div></article>`;
    return `<article class="mwt-card" data-tid="${p.tid}">
      <header class="mwt-top"><img src="${esc(ctx.logo || 'logo.webp')}" alt="" width="46" height="43"><div>${c.fTitle ? `<b>${esc(title)}</b>` : '<b>بطاقة الدخول</b>'}<small>بطاقة دخول شخصية</small></div></header>
      <div class="mwt-qr">${qrSVG(qrText(p.tid), 'رمز دخول ' + p.name)}${c.fCode ? `<div class="mwt-code">${PFX + p.tid}</div>` : ''}</div>
      <div class="mwt-cut" aria-hidden="true"></div>
      <div class="mwt-name">${esc(p.name)}</div>
      ${c.fRole ? `<div class="mwt-role">${esc(p.role)}</div>${p.of ? `<div class="mwt-of">مع الطالبة ${esc(p.of)}</div>` : ''}` : ''}
      ${(() => { const r = rows(p, ctx); return r.length ? `<dl class="mwt-info">${r.map(([k, v, cl]) => `<div class="${cl || ''}"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''; })()}
      ${c.note ? `<div class="mwt-note">${esc(c.note)}</div>` : ''}
      ${actions || '<div style="height:16px"></div>'}
    </article>`;
  }

  // ───── صورة البطاقة PNG (للحفظ أو المشاركة على واتساب) ─────
  let LOGO_IMG = null;
  function loadLogo(src) {
    if (LOGO_IMG) return LOGO_IMG;
    LOGO_IMG = new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src || 'logo.webp'; });
    return LOGO_IMG;
  }
  function wrap(ctx2, text, maxW) {
    const words = String(text).split(' '), lines = []; let cur = '';
    words.forEach(w => { const t = cur ? cur + ' ' + w : w; if (ctx2.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur); return lines;
  }
  async function cardPNG(p, ctx) {
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
    const c = cfg(ctx.S), FONT = '"Readex Pro","Segoe UI",Tahoma,sans-serif', W = 1080, PAD = 70;
    const cv = document.createElement('canvas'), g = cv.getContext('2d');
    const info = rows(p, ctx), title = c.fTitle ? ((ctx.S && ctx.S.title) || 'مواكب النجاح لعام 2026') : 'بطاقة الدخول';
    g.font = `700 64px ${FONT}`; const nameLines = wrap(g, p.name, W - PAD * 2 - 40);
    g.font = `400 34px ${FONT}`; const noteLines = c.note ? wrap(g, c.note.replace(/\n/g, ' '), W - PAD * 2 - 40) : [];
    const H = 200 + 40 + 760 + (c.fCode ? 50 : 0) + 60 + nameLines.length * 84 + (c.fRole ? 70 + (p.of ? 50 : 0) : 0) + info.length * 74 + noteLines.length * 50 + 120;
    cv.width = W; cv.height = H;
    g.fillStyle = '#FBF4F3'; g.fillRect(0, 0, W, H);
    const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    rr(30, 30, W - 60, H - 60, 44); g.fillStyle = '#fff'; g.fill();
    g.save(); rr(30, 30, W - 60, H - 60, 44); g.clip(); g.fillStyle = '#E8A5A5'; g.fillRect(30, 30, W - 60, 170); g.restore();
    const logo = await loadLogo(ctx.logo);
    g.direction = 'rtl'; g.fillStyle = '#3A2326'; g.textAlign = 'right';
    if (logo) g.drawImage(logo, W - PAD - 110, 55, 110, 110 * logo.height / logo.width);
    g.font = `700 44px ${FONT}`; g.fillText(title, W - PAD - 140, 112, W - PAD * 2 - 160);
    g.font = `400 30px ${FONT}`; g.globalAlpha = .8; g.fillText('بطاقة دخول شخصية', W - PAD - 140, 158); g.globalAlpha = 1;
    // الرمز
    const m = qrMatrix(qrText(p.tid)), n = m.length, QS = 720, ms = Math.floor(QS / (n + 4)), qs = ms * (n + 4), qx = (W - qs) / 2, qy = 240;
    g.fillStyle = '#fff'; g.fillRect(qx, qy, qs, qs); g.fillStyle = '#000';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) g.fillRect(qx + (x + 2) * ms, qy + (y + 2) * ms, ms, ms);
    let y = qy + qs + 20; g.textAlign = 'center';
    if (c.fCode) { g.direction = 'ltr'; g.font = `400 30px ${FONT}`; g.fillStyle = '#7A6264'; g.fillText(PFX + p.tid, W / 2, y + 26); g.direction = 'rtl'; y += 50; }
    g.strokeStyle = '#EEDCDB'; g.lineWidth = 4; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(PAD + 10, y + 20); g.lineTo(W - PAD - 10, y + 20); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#FBF4F3'; g.beginPath(); g.arc(30, y + 20, 26, 0, Math.PI * 2); g.arc(W - 30, y + 20, 26, 0, Math.PI * 2); g.fill();
    y += 60; g.fillStyle = '#3A2326'; g.font = `700 64px ${FONT}`;
    nameLines.forEach(l => { y += 76; g.fillText(l, W / 2, y); }); y += 8;
    if (c.fRole) {
      g.font = `600 36px ${FONT}`; const rw = g.measureText(p.role).width + 60;
      g.fillStyle = '#FBE9E9'; rr((W - rw) / 2, y + 14, rw, 56, 28); g.fill(); g.fillStyle = '#A8545A'; g.fillText(p.role, W / 2, y + 54); y += 70;
      if (p.of) { g.font = `400 32px ${FONT}`; g.fillStyle = '#7A6264'; g.fillText('مع الطالبة ' + p.of, W / 2, y + 40); y += 50; }
    }
    y += 10;
    info.forEach(([k, v]) => {
      g.strokeStyle = '#F3E6E5'; g.lineWidth = 2; g.beginPath(); g.moveTo(PAD + 20, y + 10); g.lineTo(W - PAD - 20, y + 10); g.stroke();
      g.textAlign = 'right'; g.font = `400 34px ${FONT}`; g.fillStyle = '#7A6264'; g.fillText(k, W - PAD - 20, y + 56);
      g.textAlign = 'left'; g.font = `600 36px ${FONT}`; g.fillStyle = '#3A2326'; g.fillText(v, PAD + 20, y + 56, W - PAD * 2 - 260);
      y += 74;
    });
    g.textAlign = 'center'; g.font = `400 34px ${FONT}`; g.fillStyle = '#7A6264';
    if (noteLines.length) { y += 16; noteLines.forEach(l => { y += 50; g.fillText(l, W / 2, y); }); }
    return new Promise(res => cv.toBlob(b => res(b), 'image/png'));
  }
  async function saveImage(p, ctx) {
    const blob = await cardPNG(p, ctx); if (!blob) throw new Error('png');
    const name = 'بطاقة-' + p.name.replace(/\s+/g, '-') + '.png';
    try {
      const file = new File([blob], name, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return 'shared'; }
    } catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000); return 'saved';
  }
  // رابط بطاقة شخص واحد، ورسالة واتساب له (إن كان له رقم)
  const waLink = (mobile, text) => 'https://wa.me/' + (mobile ? '963' + mobile : '') + '?text=' + encodeURIComponent(text);
  function waText(p, link, S) {
    const c = cfg(S);
    return String(c.waTpl || DEF_WA).split('{الاسم}').join(p.name).split('{الحفل}').join((S && S.title) || 'الحفل').split('{الرابط}').join(link).split('{المكان}').join((S && S.place) || '');
  }

  // ───── عرض مجموعة بطاقات مع أزرارها (صفحة البطاقات + شاشة «تم تسجيلك») ─────
  // o: {persons, ctx, linkOf(p) → رابط بطاقة الشخص أو '', toast(text)}
  function mount(el, o) {
    injectCSS();
    const list = o.persons;
    el.innerHTML = list.map((p, i) => cardHTML(p, o.ctx, p.tid ? `<div class="mwt-act">
        <button type="button" class="pri" data-mwt-save="${i}">حفظ صورة البطاقة</button>
        ${o.linkOf && o.linkOf(p) && list.length > 1 ? (p.mobile ? `<a class="wa" href="${esc(waLink(p.mobile, waText(p, o.linkOf(p), o.ctx.S)))}" target="_blank" rel="noopener">إرسال لصاحبها على واتساب</a>` : `<button type="button" data-mwt-share="${i}">إرسال الرابط</button>`) : ''}
      </div>` : '')).join('');
    el.querySelectorAll('[data-mwt-save]').forEach(b => b.onclick = async () => {
      const p = list[+b.dataset.mwtSave], t = b.textContent; b.disabled = true; b.textContent = 'جارٍ التجهيز...';
      try { const r = await saveImage(p, o.ctx); if (r === 'saved' && o.toast) o.toast('تم حفظ صورة البطاقة'); }
      catch (e) { console.error(e); if (o.toast) o.toast('تعذّر حفظ الصورة. خذي لقطة شاشة للبطاقة.'); }
      b.disabled = false; b.textContent = t;
    });
    el.querySelectorAll('[data-mwt-share]').forEach(b => b.onclick = async () => {
      const p = list[+b.dataset.mwtShare], link = o.linkOf(p), text = waText(p, link, o.ctx.S);
      try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      window.open(waLink('', text), '_blank');
    });
  }

  window.MWT = { priceOf, ownPrice, maxExOf, staffEach, kindOf, priceCfg, makePr, prOf, dueOf, paidN, exPrice, freeN, ALPH, PFX, newTid, qrText, parseQR, cfg, DEF, persons, staffPersons, ensureTk, ensureStaffT, nameMatch, norm, chairMap, qrSVG, qrMatrix, cardHTML, cardPNG, saveImage, mount, waLink, waText, injectCSS, when };
})();

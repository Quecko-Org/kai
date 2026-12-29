/* Desktop, short screens: the "Humans retain control" text column always fits the screen (team feedback doc, task 2).
   The column hangs at 22% of the screen height. With the text at its full size on laptop screens (it used to shrink
   with the window) the column is too tall for a short screen from there, e.g. 1280x720 or the browser window of a
   13-inch MacBook, and its last step ran off the bottom. When it does not fit, the column moves up, at most to the top
   of the picture beside it, and if that is still not enough its rows are set closer together (.is-tight, see
   home-overrides.css). Where the column fits at 22%, nothing changes. Phones and tablets have their own layout. */
(function(){
  var col=document.getElementById("aiL"),pic=document.getElementById("aiPanel");
  if(!col)return;
  function fit(){
    col.classList.remove("is-tight");col.style.top="";
    if(document.documentElement.clientWidth<1101||!col.offsetParent)return;
    var H=col.offsetParent.clientHeight,room=24,ceil=pic?pic.offsetTop:0,own=col.offsetTop;/* own: where the stylesheet puts it */
    if(own+col.offsetHeight<=H-room)return;
    if(ceil+col.offsetHeight>H-room)col.classList.add("is-tight");
    col.style.top=Math.max(ceil,Math.min(own,H-room-col.offsetHeight))+"px";
  }
  fit();addEventListener("resize",fit);addEventListener("load",fit);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();

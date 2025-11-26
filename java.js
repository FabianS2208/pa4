
$(document).ready(function(){
  const $imgs = $('#banner .banner-img');
  let idx = 0;
  $imgs.hide().eq(0).show();
  setInterval(function(){
    $imgs.eq(idx).fadeOut(600);
    idx = (idx+1)%$imgs.length;
    $imgs.eq(idx).fadeIn(600);
  },3000);
});

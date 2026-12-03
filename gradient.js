"use strict"





  for(var i=1;i<=36;i++){
  var rgb ="linear-gradient("+ random_degree()+"," + random_rgb() +"," + random_rgb() +"," + random_rgb() +"," + random_rgb() +"," + random_rgb() +") ";
    document.getElementById('G'+i).style.background = rgb;
 }







 function random_degree(){
var o = Math.round, r = Math.random, s = 360;
return o(r()*s) +"deg";
}

function random_rgb() {
    var o = Math.round, r = Math.random, s = 255;
    return 'rgb(' + o(r()*s) + ',' + o(r()*s) + ',' + o(r()*s) + ')';
}



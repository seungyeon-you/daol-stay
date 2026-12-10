/* 서울 기준 낮/밤 판별: <html data-time="day|night"> 와 window.DAOL_NIGHT 를 설정한다.
   게스트가 해외에 있어도 도착했을 때 보게 될 모습을 보여 주려고 한국 시간(UTC+9, 서머타임 없음)으로 계산한다.
   확인용: 주소 뒤에 ?time=night 또는 ?time=day 를 붙이면 강제로 바꿀 수 있다. */
(function(){
  // 월별 서울의 대략적인 일출/일몰 시각(분 단위, 1월~12월)
  var SUNRISE = [465,440,405,360,325,310,325,350,375,400,430,455];
  var SUNSET  = [1060,1090,1120,1145,1175,1195,1190,1160,1120,1075,1045,1035];
  var night;
  var m = /[?&]time=(day|night)\b/.exec(location.search);
  if(m){
    night = m[1]==="night";
  }else{
    var k = new Date(Date.now() + 9*3600*1000);
    var mins = k.getUTCHours()*60 + k.getUTCMinutes(), mo = k.getUTCMonth();
    night = mins < SUNRISE[mo] || mins >= SUNSET[mo];
  }
  window.DAOL_NIGHT = night;
  document.documentElement.setAttribute("data-time", night ? "night" : "day");
})();

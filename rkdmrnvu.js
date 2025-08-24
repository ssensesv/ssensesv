// rkdmrnvu.js (커스텀)
document.addEventListener("DOMContentLoaded", function () {
  // 배경 영상 컨테이너 찾기
  let bgContainer = document.querySelector(".bg1");
  if (!bgContainer) return;

  // 기존에 같은 배너가 있으면 중복 방지
  if (document.querySelector(".custom-center-banner")) return;

  // 중앙 배너 추가
  let banner = document.createElement("div");
  banner.className = "custom-center-banner";
  banner.innerHTML = `
    <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi1h31Ts_y_i1C0ZU7E6aE4mQawxJSS2VIpPbr86fLWVmTqKSxYDpx3y5CN3tPMJmepUmaNEzHanlTxT5yVCpqEIoznd8gdL_R55c9v94VjsQ9kr2dJnw26AiKMzoYL7KeB16o6xPFyyYkHRBpcVMY1-h8SyY7EvqpGnR4YsLvjrLH3VDr6mq542Xb1p8R7/s16000/maxresdefault%20%281%29.png" 
         alt="리니지 1.63 센스서버" />
  `;
  bgContainer.appendChild(banner);

  // 스타일 추가
  let style = document.createElement("style");
  style.innerHTML = `
    .custom-center-banner {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 9999;
      text-align: center;
      pointer-events: none;
    }
    .custom-center-banner img {
      max-width: 80%;
      height: auto;
      display: block;
      margin: 0 auto;
    }
  `;
  document.head.appendChild(style);
});

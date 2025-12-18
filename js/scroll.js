// JavaScript Document

gsap.registerPlugin(ScrollTrigger); //註冊插件



//設定滑入 start

gsap.set(".OneRow", { opacity: 1 }) //觸發的物件,如class.id

//設定from是從修改過>原本 ; 設定to是從原本>修改過
gsap.from(".OneRow", { //觸發的物件,如class.id
  scrollTrigger: {
    trigger: ".OneRow", //觸發的物件如class.id
    start: "top 95%", //觸發的開始位置
    end: "bottom 85%", //觸發的結束位置
    scrub: true, //啟用滾動動畫,設定為true,滾動時，動畫會跟著滾動;設定為false,滾動到end時，才會觸發
    once: true , //效果只觸發一次
  },
  
// x:水平方向(數值同px) ; y:垂直方向(數值同px) ; xPercent:水平方向(數值同％) ; yPercent:垂直方向(數值同％) ; rotation:旋轉(0~360) ; scale:1(數值比1大或小) ; 
	
  x: -80, //x軸移動
  y: 80,  //y軸移動
  opacity: 0,  //透明度
	
});

//設定滑入 end




//設定來回移動 start

gsap.to(".drift", {
  duration: 1.5, //動作時間
  y: 36, //往下
  repeat: -1, //播放次數 0為一次,1為0+1共兩次,-1為無限重複
  yoyo: true, //配合repeat做來回動作
  delay: 0.2, //播放延遲時間
  ease: "sine.inOut", //速度曲線,參考https://gsap.com/docs/v3/Eases/
  
  scrollTrigger: { 
      trigger: ".drift", //觸發的物件如class.id
      start: "top bottom", //觸發的開始位置
  }
});

//設定來回移動 end

//設定來回移動 start

gsap.to(".trift", {
  duration: 1.5, //動作時間
  y: 20, //往下
  repeat: -1, //播放次數 0為一次,1為0+1共兩次,-1為無限重複
  yoyo: true, //配合repeat做來回動作
  delay: 0.2, //播放延遲時間
  ease: "sine.inOut", //速度曲線,參考https://gsap.com/docs/v3/Eases/
  
  scrollTrigger: { 
      trigger: ".drift", //觸發的物件如class.id
      start: "top bottom", //觸發的開始位置
  }
});

//設定來回移動 end




//設定移動 start

gsap.from(".bannerrow", {
  duration: 1.5, //動作時間
  opacity: 0,
  y: -80,
  repeat: 0, //播放次數 0為一次,1為0+1共兩次,-1為無限重複
  delay: 0.2, //播放延遲時間
  ease: "sine.inOut", //速度曲線,參考https://gsap.com/docs/v3/Eases/
  
  scrollTrigger: { 
      trigger: ".bannerrow", //觸發的物件如class.id
      start: "top bottom", //觸發的開始位置
  }
});

//設定移動 end




//設定移入(可套用多個) start

gsap.utils.toArray(".faprRow").forEach((target) => {
  
  gsap.timeline({
      scrollTrigger: {
      trigger: target,
      start: "top 95%", //觸發的開始位置
      end: "bottom 85%", //觸發的結束位置
      scrub: true, //啟用滾動動畫,設定為true,滾動時，動畫會跟著滾動;設定為false,滾動到end時，才會觸發
      once: true , //效果只觸發一次
    }
  })
  .from(target,{
    opacity: 0,
    x: -80, 
    y: 80,
  })
  
});

//設定移入(可套用多個) end



gsap.set( ".threePow", { }) //觸發的物件,如class.id

const tl = gsap.timeline({  // 建立時間軸
      scrollTrigger: {
        trigger: ".threePow", //觸發的物件如class.id
        start: 'top center', //觸發的開始位置
        toggleActions: "play none none reverse", //可以做更細緻的播放操作
        // markers: true, 可顯示觸發位置標示
      }
    });

    tl.to(".threePow", {
        scale: 1.5,
        transformOrigin: "left", //設定中心點 left, center, right, 長度或百分比
		ease: "none" //設定速率 可參考 https://greensock.com/ease-visualizer
    });
    tl.to(".threePow", {
        scale: 0.5,
        transformOrigin: "left" //設定中心點 left, center, right, 長度或百分比
    });









gsap.set(".TwoRow", { opacity: 1 }) //觸發的物件,如class.id

//設定from是從修改過>原本 ; 設定to是從原本>修改過
gsap.from(".TwoRow", { //觸發的物件,如class.id
  scrollTrigger: {
	once: true , //效果只觸發一次
    trigger: ".TwoRow", //觸發的物件如class.id
    start: "top 80%", //觸發的開始位置
    end: "bottom 75%", //觸發的結束位置
    scrub: true, //啟用滾動動畫,設定為true,滾動時，動畫會跟著滾動;設定為false,滾動到end時，才會觸發
	delay: 0.2,  //延遲播放
  },
  
// x:水平方向(數值同px) ; y:垂直方向(數值同px) ; xPercent:水平方向(數值同％) ; yPercent:垂直方向(數值同％) ; rotation:旋轉(0~360) ; scale:1(數值比1大或小) ; 
	
  opacity: 0,
  scale: 0.5,
	
});




//toggleActions: "play pause play pause" //第一個“到達觸發點” , 第二個"離開觸發區域 , 第三個"回捲到觸發區域“ , 第四個“回捲到觸發點” ,“play”, “pause”, “resume”, “reset”, “restart”, “complete”, “reverse”, and “none”.

/*ScrollTrigger.matchMedia({
  // 跟設定css 一樣  如果畫面不小於 992px 執行
  "(min-width: 992px)": () => { 執行內容 },
  // 畫面不小於 768px 執行
  "(min-width: 768px)": () => { 執行內容 },
  // 不管畫面大小，我都執行
  "all": () => { 執行內容 },
});*/

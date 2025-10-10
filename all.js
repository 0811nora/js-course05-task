
let ticketData = [
    {
        region: '高雄',
        rank: 10,
        ticketImg: 'https://github.com/hexschool/2022-web-layout-training/blob/main/js_week5/travel_1.png?raw=true',
        content:{
            name: '綠島自由行套裝行程',
            description: '嚴選超高CP值綠島自由行套裝行程，多種綠島套裝組合。',
        },
        num: 87,
        price: 1400,
    },{
        region: '台北',
        rank: 2,
        ticketImg: 'https://github.com/hexschool/2022-web-layout-training/blob/main/js_week5/travel_4.png?raw=true',
        content:{
            name: '清境高空觀景步道',
            description: '清境農場青青草原數十公頃碧草，這些景觀豐沛了清境觀景步道的風格，也涵養它無可取代的特色。',
        },
        num: 99,
        price: 240,
    },{
        region: '台中',
        rank: 7,
        ticketImg: 'https://github.com/hexschool/2022-web-layout-training/blob/main/js_week5/travel_3.png?raw=true',
        content:{
            name: '山林悠遊套票',
            description: '山林悠遊套票，結合南投清境高空步道、雙龍瀑布七彩吊橋、瑞龍瀑布園區之熱門景點。',
        },
        num: 20,
        price: 1765,
    },
    
]

console.log(ticketData);



const ticketCardArea = document.querySelector(".ticketCard-area");
const regionSearch = document.querySelector(".regionSearch");
const searchResultText = document.querySelector("#searchResult-text");

const addTicketBtn = document.querySelector(".addTicket-btn");

const ticketName = document.querySelector("#ticketName");
const ticketImgUrl = document.querySelector("#ticketImgUrl");
const ticketRegion = document.querySelector("#ticketRegion");
const ticketPrice = document.querySelector("#ticketPrice");
const ticketNum = document.querySelector("#ticketNum");
const ticketRate = document.querySelector("#ticketRate");
const ticketDescription = document.querySelector("#ticketDescription");



addTicketBtn.addEventListener("click",()=>{
    addticketInfor();
    init();
    clearTicketInfor();
})

function  addticketInfor(){
    ticketData.push({
        region: ticketRegion.value,
        rank: Number(ticketRate.value),
        ticketImg: ticketImgUrl.value,
        content:{
            name: ticketName.value,
            description: ticketDescription.value,
        },
        num: Number(ticketNum.value),
        price: Number(ticketPrice.value),
    })

    console.log(ticketData);

}

function  clearTicketInfor(){
    ticketRegion.value = "";
    ticketRate.value = "";
    ticketImgUrl.value = "";
    ticketName.value = "";
    ticketDescription.value = "";
    ticketNum.value = "";
    ticketPrice.value = "";
}




function init(){
    let ticketCardContent = '';
    ticketData.forEach((item)=>{
        ticketCardContent += `<li class="ticketCard">
                <div class="ticketCard-img">
                <a href="#">
                    <img src="${item.ticketImg}" alt="">
                </a>
                <div class="ticketCard-region">${item.region}</div>
                <div class="ticketCard-rank">${item.rank}</div>
                </div>
                <div class="ticketCard-content">
                <div>
                    <h3>
                    <a href="#" class="ticketCard-name">${item.content.name}</a>
                    </h3>
                    <p class="ticketCard-description">
                    ${item.content.description}
                    </p>
                </div>
                <div class="ticketCard-info">
                    <p class="ticketCard-num">
                    <span><i class="fas fa-exclamation-circle"></i></span>
                    剩下最後 <span id="ticketCard-num"> ${item.num} </span> 組
                    </p>
                    <p class="ticketCard-price">
                    TWD <span id="ticketCard-price">$${item.price}</span>
                    </p>
                </div>
                </div>
            </li>`
    })

    ticketCardArea.innerHTML = ticketCardContent;
    searchResultText.textContent = `本次搜尋共 ${ticketData.length} 筆資料`
    regionSearch.value = "全部地區";
    
}

init();




regionSearch.addEventListener('change',(e)=>{
    let content = ``;
    let arr = [];
    
    ticketData.forEach((item)=>{
        if(e.target.value == "全部地區"){
            arr.push(item);
            content += `<li class="ticketCard">
                <div class="ticketCard-img">
                <a href="#">
                    <img src="${item.ticketImg}" alt="">
                </a>
                <div class="ticketCard-region">${item.region}</div>
                <div class="ticketCard-rank">${item.rank}</div>
                </div>
                <div class="ticketCard-content">
                <div>
                    <h3>
                    <a href="#" class="ticketCard-name">${item.content.name}</a>
                    </h3>
                    <p class="ticketCard-description">
                    ${item.content.description}
                    </p>
                </div>
                <div class="ticketCard-info">
                    <p class="ticketCard-num">
                    <span><i class="fas fa-exclamation-circle"></i></span>
                    剩下最後 <span id="ticketCard-num"> ${item.num} </span> 組
                    </p>
                    <p class="ticketCard-price">
                    TWD <span id="ticketCard-price">$${item.price}</span>
                    </p>
                </div>
                </div>
            </li>`
            
        }else if(e.target.value == item.region){
            arr.push(item);
            content += `<li class="ticketCard">
                <div class="ticketCard-img">
                <a href="#">
                    <img src="${item.ticketImg}" alt="">
                </a>
                <div class="ticketCard-region">${item.region}</div>
                <div class="ticketCard-rank">${item.rank}</div>
                </div>
                <div class="ticketCard-content">
                <div>
                    <h3>
                    <a href="#" class="ticketCard-name">${item.content.name}</a>
                    </h3>
                    <p class="ticketCard-description">
                    ${item.content.description}
                    </p>
                </div>
                <div class="ticketCard-info">
                    <p class="ticketCard-num">
                    <span><i class="fas fa-exclamation-circle"></i></span>
                    剩下最後 <span id="ticketCard-num"> ${item.num} </span> 組
                    </p>
                    <p class="ticketCard-price">
                    TWD <span id="ticketCard-price">$${item.price}</span>
                    </p>
                </div>
                </div>
            </li>`
        }

        
    })
    searchResultText.textContent = `本次搜尋共 ${arr.length} 筆資料`;
    ticketCardArea.innerHTML = content;

})







/*
助教您好，我想詢問下，

1. 在content裡面的li結構基本上都是一樣的，我有嘗試宣告變數來保存這一段，讓他可以不要一直重複，但無法這樣使用，助教是否可以告訴我，正常來說會怎麼樣去優化這一段~~ 


2. 我發現當我把資料 push 進去物件中(ticketNum.value)，看到的資料都是字串型別，我有詢問GPT，說可以在前面加上Number(ticketNum.value)，讓它推進去的時候轉型為數字，請問助教這樣的做法是正確的嗎~? 還是有其他業界更常使用的方式呢~

3.在點選[新增套票]按鈕以後要清空填選的資料，我是一個一個用 = ""來清除，事實上是不是也有更好的方式可以讓他們一次清除~

謝謝助教
*/


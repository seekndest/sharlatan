const overlay = document.getElementById("overlay");
const moneyMore = document.getElementById("moneyMore");
const balanceDisplay = document.getElementById("fact-balance");

const getBalance = () => Number(localStorage.getItem("userBalance")) || 0;
const setBalance = (val) => {
    localStorage.setItem("userBalance", val);
    if (balanceDisplay) balanceDisplay.textContent = val + "$";
};

if (balanceDisplay) balanceDisplay.textContent = getBalance() + "$";

moneyMore.addEventListener("click", () => {
    document.body.style.overflow = 'hidden';
    overlay.style.display = "block";
    
    const dropMoneyDiv = document.createElement("div");
    dropMoneyDiv.id = "zaebalo";
    dropMoneyDiv.className = "money-divchik-main";
    dropMoneyDiv.innerHTML = `<p class="square-score" id="squareScoreMore">0</p>`;
    document.body.appendChild(dropMoneyDiv);

    const closeGame = () => {
        overlay.style.display = "none";
        dropMoneyDiv.remove();
        document.body.style.overflow = "auto";
        overlay.removeEventListener("click", closeGame);
    };
    overlay.onclick = closeGame;
});

function squareRandomSquares() {
    const container = document.getElementById("zaebalo");
    if (!container) return;

    const square = document.createElement("article");
    square.className = "squarePon";
    const size = Math.floor(Math.random() * 20) + 15;
    
    square.style.cssText = `
        position: absolute;
        background-color: rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255});
        top: ${Math.random()*85}%;
        right: ${Math.random()*85}%;
        width: ${size}px;
        height: ${size}px;
        cursor: pointer;
        z-index: 1000;
    `;

    container.appendChild(square);
    if (container.children.length > 21) container.removeChild(container.children[1]);

    square.addEventListener("click", (e) => { 
        e.stopPropagation();
        square.remove();
        const scoreElement = document.getElementById("squareScoreMore");
        let score = parseInt(scoreElement.innerText) + 1;
        scoreElement.innerText = score;
        setBalance(getBalance() + 1);
    });
}
setInterval(squareRandomSquares, 1000);

setTimeout(() => {
    const pivo = document.createElement("div");
    pivo.className = "elena";
    pivo.innerHTML = `
        <img src="images/elena.jpg" width="96" height="96" style="border-radius: 50%;">
        <div class="elena-info"><h3>Елена</h3><p>500м от вас</p></div>
        <div class="elena-bar"><p>Кому: <b>Вам</b><br>Куплю пива, напишу код!</p>
        <a href="https://max.ru"><button id="feedback">Ответить</button></a></div>
        <p id="cancelled-elena" style="cursor: pointer;">x</p>`;
    document.body.appendChild(pivo);
    document.getElementById("cancelled-elena").onclick = () => pivo.remove();
}, 5000);

document.addEventListener("DOMContentLoaded", () => {
    const isPending = localStorage.getItem('pendingCase');
    const caseDiv = document.getElementById("cases");
    const allSkins = JSON.parse(localStorage.getItem('itemsFromCase'));
    
    if (window.location.href.includes("case-menu.html")) {
        document.title = localStorage.getItem('caseName');
    }

    if (isPending === 'true' && allSkins && caseDiv) {
        caseDiv.innerHTML = `
        <div class="case-info">
            <div class="case"><img src="images/case.png"></div>
            <button id="mainOpenBtn" style="background-color: #eba311; padding: 8px; font-weight: bold; width: 100px;">Открыть</button>
            <div class="itemsFromCas">
                ${allSkins.slice(0,4).map(s => `<article style="border: 2px solid ${s.color}"><img src="images/${s.ski}"><p>${s.skin}</p></article>`).join('')}
            </div>
            <div id="drop-display" style="display:none;"></div>
        </div>`;

        document.getElementById("mainOpenBtn").onclick = () => {
            const price = Number(localStorage.getItem('priceCase'));
            if (getBalance() >= price) {
                setBalance(getBalance() - price);
                const drop = allSkins[Math.floor(Math.random() * allSkins.length)];
                localStorage.setItem("dropPrice", JSON.stringify(drop));
                
                const display = document.getElementById("drop-display");
                overlay.style.display = "block";
                const imgLineDiv = document.getElementById("imgsa");
                const imgLine = document.getElementById("imgass");
                const scrollStick = document.getElementById("scrollStick");
                
                for (let i = 0; i < 50; i++) {
                    const anySkins = allSkins[Math.floor(Math.random() * allSkins.length)];
                    const img = document.createElement("img");
                    img.src = `images/${anySkins.ski}`;
                    imgLine.appendChild(img);
                }
                const stopIndex = 44;
                imgLine.children[stopIndex].src = `images/${drop.ski}`;
                imgLineDiv.style.display = "block";
                imgLine.style.transform = "translateX(0px)";
                scrollStick.style.display = "block";

                setTimeout(() => {
                    display.style.display = "block";
                    display.innerHTML = `
                        <article class="drop-item">
                            <img src="images/${drop.ski}" width="150">
                            <p style="color:${drop.color}">${drop.skin}</p>
                            <p id="dropPriceFromInvent">${drop.price}$</p>
                        </article>
                        <button id="selledBtn">Продать</button>
                        <button id="toStoreBtn">В инвентарь</button>`;

                    document.getElementById("selledBtn").onclick = () => {
                        setBalance(getBalance() + drop.price);
                        location.reload();
                    };

                    document.getElementById("toStoreBtn").addEventListener("click", () => {
                        const item = `
                            <article class="invent-item">
                                <img src="images/${drop.ski}">
                                <p><span style="color: ${drop.color}">${drop.skin}</span></p>
                                <p>${drop.price}$</p>
                            </article>`;
                        let oldItems = localStorage.getItem("itemFromCaseInv") || "";
                        localStorage.setItem("itemFromCaseInv", oldItems + item);
                        location.reload();
                    });
                }, 7000);
            } else {
                alert("Недостаточно средств");
            }
        };
    }
});


        






const playerDrops = [
  { id: 1, nickname: "SkY_WaLkEr", skin: "AWP | Dragon Lore", wear: "Factory New", price: "$12,450", color: "red", ski: "awp.png" },
  { id: 2, nickname: "M1shka_CS", skin: "AK-47 | Slate", wear: "Field-Tested", price: "$2.50", color: "blue", ski: "AK.png" },
  { id: 3, nickname: "zLOy_Geniy", skin: "Karambit | Doppler", wear: "Minimal Wear", price: "$1,800", color: "gold", ski: "knife.png" },
  { id: 4, nickname: "Dark_Knight_88", skin: "M4A4 | Temukau", wear: "Factory New", price: "$160", color: "purple", ski: "m4.png" },
  { id: 5, nickname: "Panda_Gamer", skin: "Glock-18 | Gamma Doppler", wear: "Factory New", price: "$65", color: "purple", ski: "glock.png" },
  { id: 6, nickname: "S1mple_Junior", skin: "M4A1-S | Printstream", wear: "Field-Tested", price: "$240", color: "red", ski: "m4.png" },
  { id: 7, nickname: "Vanya_Global", skin: "USP-S | Kill Confirmed", wear: "Well-Worn", price: "$45", color: "purple", ski: "usp.png" },
  { id: 8, nickname: "NoMercy", skin: "Desert Eagle | Printstream", wear: "Minimal Wear", price: "$90", color: "purple", ski: "deagle.png" },
  { id: 9, nickname: "Cyber_Kotlet", skin: "Butterfly Knife | Tiger Tooth", wear: "Factory New", price: "$2,100", color: "gold", ski: "knife.png" },
  { id: 10, nickname: "Toxic_Player", skin: "AK-47 | Redline", wear: "Battle-Scarred", price: "$18", color: "blue", ski: "AK.png" },
  { id: 11, nickname: "Limon_TV", skin: "AWP | Asiimov", wear: "Field-Tested", price: "$130", color: "red", ski: "awp.png" },
  { id: 12, nickname: "Tvoi_Gospodin", skin: "Bayonet | Marble Fade", wear: "Factory New", price: "$950", color: "gold", ski: "knife.png" },
  { id: 13, nickname: "King_Of_Dust2", skin: "M4A4 | Howl", wear: "Minimal Wear", price: "$5,200", color: "red", ski: "m4.png" },
  { id: 14, nickname: "Zhora_Rofl", skin: "SSG 08 | Dragonfire", wear: "Factory New", price: "$25", color: "blue", ski: "awp.png" },
  { id: 15, nickname: "FlashBang_Fan", skin: "P90 | Shallow Grave", wear: "Field-Tested", price: "$3", color: "gray", ski: "p.png" },
  { id: 16, nickname: "Eagle_Eye", skin: "AWP | Graphite", wear: "Factory New", price: "$180", color: "purple", ski: "awp.png" },
  { id: 17, nickname: "Smoker_PRO", skin: "Glock-18 | Fade", wear: "Factory New", price: "$1,300", color: "red", ski: "glock.png" },
  { id: 18, nickname: "Hacker_V_Zakone", skin: "AK-47 | Vulcan", wear: "Minimal Wear", price: "$650", color: "red", ski: "AK.png" },
  { id: 19, nickname: "Borya_Britva", skin: "Navaja Knife | Case Hardened", wear: "Well-Worn", price: "$110", color: "gold", ski: "knife.png" },
  { id: 20, nickname: "Legendary_Eagle", skin: "USP-S | Orion", wear: "Factory New", price: "$50", color: "blue", ski: "usp.png" },
  { id: 21, nickname: "Rage_Quit_Now", skin: "M4A1-S | Blue Phosphor", wear: "Factory New", price: "$600", color: "red", ski: "m4.png" },
  { id: 22, nickname: "Shrek_2", skin: "Galil AR | Eco", wear: "Field-Tested", price: "$4", color: "gray", ski: "AK.png" },
  { id: 23, nickname: "Furious_Zeus", skin: "AWP | Medusa", wear: "Well-Worn", price: "$3,800", color: "red", ski: "awp.png" },
  { id: 24, nickname: "Turbo_Vitya", skin: "Talon Knife | Fade", wear: "Factory New", price: "$1,600", color: "gold", ski: "knife.png" },
  { id: 25, nickname: "Sniper_Elite", skin: "Desert Eagle | Blaze", wear: "Factory New", price: "$620", color: "red", ski: "deagle.png" },
  { id: 26, nickname: "Keksik_CS", skin: "AK-47 | Frontside Misty", wear: "Minimal Wear", price: "$35", color: "purple", ski: "AK.png" },
  { id: 27, nickname: "Vovka_Adidas", skin: "M4A4 | Neo-Noir", wear: "Field-Tested", price: "$22", color: "red", ski: "m4.png" },
  { id: 28, nickname: "Mad_Max_99", skin: "Butterfly Knife | Lore", wear: "Factory New", price: "$8,500", color: "gold", ski: "knife.png" },
  { id: 29, nickname: "Ice_Baby", skin: "AWP | Sun in Leo", wear: "Minimal Wear", price: "$15", color: "blue", ski: "awp.png" },
  { id: 30, nickname: "Last_Hero", skin: "M9 Bayonet | Doppler", wear: "Factory New", price: "$1,100", color: "gold", ski: "knife.png" }
];

if (window.location.href.includes("index.html")) {
    document.title = "SHARLATAN";
}
const container = document.getElementById("random-loot");
const containerBar = document.querySelectorAll(".random-loot-bar");

function sharlatanDrop() {
    if (!container) return;
    let randomPlayerDrops = playerDrops[Math.floor(Math.random() * playerDrops.length)];
    const element = document.createElement("div");
    element.className = "random-loot-bar";
    element.style.backgroundColor = `${randomPlayerDrops.color}`
    element.innerHTML = `
    <div class="random-item-bar">
    <img src="images/${randomPlayerDrops.ski}"><p>${randomPlayerDrops.skin}</p>
    </div>`
    container.prepend(element);
    if (container.children.length > 14) {
        container.lastElementChild.remove(); 
    }
}

setInterval(sharlatanDrop, 3000);

const onlineStatus = document.getElementById("online-status");


function onlineStatusRndm() {
    const onlineStatusRandom = Math.floor(Math.random() * (50) + 4000);
    onlineStatus.innerHTML = `ТЕКУЩИЙ ОНЛАЙН: <span style="color: green;">${onlineStatusRandom}</span>`
}

setInterval(onlineStatusRndm, 600);

const bigJohnCase = document.getElementById("big-john");
const bigJohnCaseTwo = document.getElementById("big-johnTWO");
const touse = document.getElementById("Touse");
const touseTwo = document.getElementById("TouseTWO")
const bubna = document.getElementById("Bubna");
const bubnaTwo = document.getElementById("BubnaTWO")
const gaben = document.getElementById("Gaben")
const gabenTwo = document.getElementById("GabenTWO")
const bigJohnItems = [ { id: 4, skin: "M4A4 | Temukau", color: "red", price: 160, ski: "m4.png" },
        {id: 6, skin: "M4A1-S | Printstream", color: "red", price: 240, ski: "m4.png" },
        { id: 26, skin: "AK-47 | Frontside Misty", color: "purple", price: 35, ski: "AK.png" },
        { id: 2, skin: "AK-47 | Slate", color: "blue", price: 2.50, ski: "AK.png" }
    ];
const touseItems = [
        { id: 1, skin: "AWP | Dragon Lore", color: "gold", price: 12450, ski: "awp.png" },
        { id: 13, skin: "M4A4 | Howl", color: "gold", price: 5200, ski: "m4.png" },
        { id: 23, skin: "AWP | Medusa", color: "red", price: 3800, ski: "awp.png" },
        { id: 18, skin: "AK-47 | Vulcan", color: "red", price: 650, ski: "AK.png" }
    ];
const bubnaItems = [
        { id: 11, skin: "AWP | Asiimov", color: "red", price: 130, ski: "awp.png" },
        { id: 7, skin: "USP-S | Kill Confirmed", color: "red", price: 45, ski: "usp.png" },
        { id: 5, skin: "Glock-18 | Gamma Doppler", color: "purple", price: 65, ski: "glock.png" },
        { id: 14, skin: "SSG 08 | Dragonfire", color: "purple", price: 25, ski: "awp.png" }
    ];
const gabenItems = [
        { id: 3, skin: "Karambit | Doppler", color: "gold", price: 1800, ski: "knife.png" },
        { id: 9, skin: "Butterfly Knife | Tiger Tooth", color: "gold", price: 2100, ski: "knife.png" },
        { id: 28, skin: "Butterfly Knife | Lore", color: "gold", price: 8500, ski: "knife.png" },
        { id: 30, skin: "M9 Bayonet | Doppler", color: "gold", price: 1100, ski: "knife.png" }
    ];
const bonus = document.getElementById("bonus");
const factBalance = document.getElementById("fact-balance");

console.log(factBalance)

const inventDivak = document.getElementById("inventik");

inventDivak.addEventListener("click", () => {
    window.location.href = "inventory.html";
    if (window.location.href.includes("inventory.html")) {
        document.title = "Byd"
    }
    const existing = document.querySelector(".invent-div-body");
    if (existing) existing.remove();
});
const invent = document.getElementById("invent");
const itemFromCase = localStorage.getItem("itemFromCaseInv");


if (window.location.href.includes("inventory.html")) {
    invent.innerHTML = localStorage.getItem("itemFromCaseInv")
};

const inventItem = document.querySelectorAll(".invent-item");
const getBalances = () => Number(localStorage.getItem("userBalance")) || 0;
const setBalances = (val) => {
    localStorage.setItem("userBalance", val);
    if (factBalance) factBalance.textContent = val + "$";
};

inventItem.forEach(item => {
    item.addEventListener("contextmenu", (e) => {
    e.preventDefault();

    const oldWindow = document.querySelector(".fallWindow");
    if (oldWindow) oldWindow.remove();

    const fallWindow = document.createElement("div");
    fallWindow.className = "fallWindow";
    
    fallWindow.style.position = "absolute";
    fallWindow.style.left = e.pageX + "px";
    fallWindow.style.top = e.pageY + "px";

    fallWindow.innerHTML = `
        <p id="sellBtnForFall">Продать</p>
        <p id="outBtnForFall">Вывести</p>
    `;
    document.body.append(fallWindow);
            const sellBtnForFall = document.getElementById("sellBtnForFall");
            const outBtnForFall = document.getElementById("outBtnForFall");
            sellBtnForFall.addEventListener("click", () => {
                let currentBalance = parseFloat(factBalance.textContent) || 0;
                const drop = JSON.parse(localStorage.getItem("dropPrice"));
                 const newBalance = Number(currentBalance) + Number(drop.price);
                 factBalance.textContent = newBalance + "$";
                 let oldItems = localStorage.getItem("itemFromCaseInv") || "";
                 localStorage.setItem("itemFromCaseInv", oldItems - item);
        localStorage.setItem("userBalance", newBalance);
                item.remove();
            })
            document.body.addEventListener("click", () => {
                    fallWindow.remove();
                })
            outBtnForFall.addEventListener("click", () => {
                const overlay = document.getElementById("overlay")
                document.body.style.overflow = 'hidden';
                overlay.style.display = "block";
                const tradeLink = document.createElement("div");
                tradeLink.className = "money-divchik-main";
                tradeLink.innerHTML = `<form id="formForTrade" style="display: flex; flex-direction: column;"><label for="trade-link" style="font-size: 40px; margin: 60px auto;">Ссылка на трейд</label>
                <input type="text" id="trade-link" style="width: 400px; height: 20px;">
                <button style="margin: 20px auto; width: 150px; height: 30px;" type="submit" id="subBtn">Отправить</button>
                </form>`
                document.body.append(tradeLink);
                const formForTrade = document.getElementById("formForTrade");
                const formInput = document.getElementById("trade-link")
                let isValue = true;
                formForTrade.addEventListener("submit", (e) => {
                    e.preventDefault();
                    if (formInput.value.trim() == "") {
                        isValue = false;
                        document.getElementById("trade-link").style.border = "2px solid red";
                }
                if (isValue) {
                    overlay.style.display = "none";
                    let oldItems = localStorage.getItem("itemFromCaseInv") || "";
                    localStorage.setItem("itemFromCaseInv", oldItems - item);
                    tradeLink.remove();
                    item.remove();
                }
                })
                const close = () => {
                    overlay.style.display = "none";
                    tradeLink.remove();
                    document.body.style.overflow = "auto";
                    overlay.removeEventListener("click", close);
    };
    overlay.onclick = close;
            })
})});

function casesForm(e, element, price) {
    if (!e) {return;}
    e.addEventListener("click", () => {
        let currentBalance = parseFloat(factBalance.textContent) || 0;
        localStorage.setItem('userBalance', currentBalance);
        localStorage.setItem('caseName', e.innerText);
        localStorage.setItem('pendingCase', 'true');
        localStorage.setItem('itemsFromCase', JSON.stringify(element));
        localStorage.setItem('priceCase', JSON.stringify(price));
        window.location.href = "case-menu.html";
    });
}






casesForm(bigJohnCase, bigJohnItems, 1);
casesForm(bigJohnCaseTwo, bigJohnItems, 1);

casesForm(bubna, bubnaItems, 3);
casesForm(bubnaTwo, bubnaItems, 3);

casesForm(touse, touseItems, 5);
casesForm(touseTwo, touseItems, 5);

casesForm(gaben, gabenItems, 10);
casesForm(gabenTwo, gabenItems, 10);

const inventButton = document.getElementById("invent");

const formDiv = document.getElementById("formDiv");


if (formDiv) {
formDiv.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;
    const image = document.getElementById("profileimg")
    const nameEl = document.getElementById("name");
    const passEl = document.getElementById("password");
    const authEl = document.getElementById("passwordAuth");
    const emailEl = document.getElementById("eMail");
    const ageEl = document.getElementById("ageVerification");
    const politicalEl = document.getElementById("politicalAgree");
    const name = document.getElementById("name").value;
    const password = document.getElementById("password").value;
    const passwordAuth = document.getElementById("passwordAuth").value;
    const email = document.getElementById("eMail");
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    const emailValue = email.value.trim();
    const remember = document.getElementById("remember");
    const age = document.getElementById("ageVerification").checked;
    const political = document.getElementById("politicalAgree").checked;

    if (password.length < 10) {
        isValid = false;
        passEl.style.border = "2px solid red";
    }

    if (password !== passwordAuth) {
        isValid = false;
        authEl.style.border = "2px solid red";
    }
    if (name.trim() == "") {
        isValid = false;
        nameEl.style.border = "2px solid red";
    }
    if (!emailPattern.test(emailValue)) {
        isValid = false;
        emailEl.style.border = "2px solid red";
    }
    if (!age) {
        isValid = false;
        ageEl.style.border = "2px solid red";
    }
    if (!political) {
        isValid = false;
        politicalEl.style.border = "2px solid red";
    }

    if (!isValid) {
        e.preventDefault();
    }
    if (isValid) {
        const userId = crypto.randomUUID(); 
        localStorage.setItem("userId", userId);
        const image = document.getElementById("profileimg");
        localStorage.setItem("nameProfile", name);
        localStorage.setItem("isValid", isValid);
        if (image.files[0]) {
            const reader = new FileReader();
            reader.onloadend = function() {
                localStorage.setItem("imageProfile", reader.result);
                location.reload();
            };
            reader.readAsDataURL(image.files[0]);
        }
    }
    }
)
};

const imageProfile = localStorage.getItem("imageProfile");
const nameProfile = localStorage.getItem("nameProfile");



if (imageProfile) {
    document.querySelector("#avatarDisplay").src = imageProfile;
    document.querySelector("#avatarDisplay").style.borderRadius = "50%";
}
if (nameProfile) {
    document.querySelector(".nameProfileInFuture").innerHTML = `<p class="nameProfile">${nameProfile}</p>`;
}





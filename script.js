const services = [
  {
    name:"জাতীয় জরুরি সেবা",
    english:"National Emergency",
    number:"999",
    category:"সার্বজনীন",
    image:"assets/emergency.png"
  },

  {
    name:"পুলিশ",
    english:"Police",
    number:"999",
    category:"পুলিশ",
    image:"assets/police.png"
  },

  {
    name:"ফায়ার সার্ভিস",
    english:"Fire Service",
    number:"999",
    category:"ফায়ার",
    image:"assets/fire-service.png"
  },

  {
    name:"অ্যাম্বুলেন্স",
    english:"Ambulance",
    number:"1994-999999",
    category:"স্বাস্থ্য",
    image:"assets/ambulance.png"
  },

  {
    name:"নারী ও শিশু সহায়তা",
    english:"Women & Child Helpline",
    number:"109",
    category:"সহায়তা",
    image:"assets/emergency.png"
  },

  {
    name:"দুদক",
    english:"Anti-Corruption",
    number:"106",
    category:"সরকারি",
    image:"assets/emergency.png"
  },

  {
    name:"বিজলি বিভ্রাট",
    english:"Electricity Outage",
    number:"16216",
    category:"বিদ্যুৎ",
    image:"assets/emergency.png"
  },

  {
    name:"ব্রাক",
    english:"Brac",
    number:"16445",
    category:"এনজিও",
    image:"assets/brac.png"
  },

  {
    name:"বাংলাদেশ রেলওয়ে",
    english:"Bangladesh Railway",
    number:"163",
    category:"পরিবহন",
    image:"assets/Bangladesh-Railway.png"
  }
];

const cardsContainer = document.getElementById("cards-container");
const historyList = document.getElementById("history-list");

let heartCount = 0;
let coinCount = 100;
let copyCount = 0;



services.forEach(service => {

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `

    <div class="card-top">

      <div class="card-icon">
        <img src="${service.image}">
      </div>

      <i class="fa-regular fa-heart heart-icon"></i>

    </div>

    <h2>${service.name}</h2>

    <h4>${service.english}</h4>

    <div class="number">${service.number}</div>

    <div class="badge">${service.category}</div>

    <div class="card-buttons">

      <button class="copy-btn">
        <i class="fa-regular fa-copy"></i>
        Copy
      </button>

      <button class="call-btn">
        <i class="fa-solid fa-phone"></i>
        Call
      </button>

    </div>
  `;

  cardsContainer.appendChild(card);

  /* heart */

  const heartBtn = card.querySelector(".heart-icon");

  heartBtn.addEventListener("click", () => {

    heartCount++;

    document.getElementById("heart-count").innerText = heartCount;
  });

  /* copy */

  const copyBtn = card.querySelector(".copy-btn");

  copyBtn.addEventListener("click", () => {

    navigator.clipboard.writeText(service.number);

    copyCount++;

    document.getElementById("copy-count").innerText = copyCount;

    alert(`${service.number} copied successfully`);
  });

  /*call */

  const callBtn = card.querySelector(".call-btn");

  callBtn.addEventListener("click", () => {

    if(coinCount < 20){
      alert("You don't have enough coins. Minimum 20 coins required.");
      return;
    }

    coinCount -= 20;

    document.getElementById("coin-count").innerText = coinCount;

    alert(`Calling ${service.name} (${service.number})`);

    const historyItem = document.createElement("div");

    historyItem.classList.add("history-item");

    const currentTime = new Date().toLocaleTimeString();

    historyItem.innerHTML = `

      <div>
        <h4>${service.name}</h4>
        <p>${service.number}</p>
      </div>

      <div class="time">${currentTime}</div>
    `;

    historyList.prepend(historyItem);

  });

});

/* clear history */

document.getElementById("clear-history")
.addEventListener("click", () => {

  historyList.innerHTML = "";

});
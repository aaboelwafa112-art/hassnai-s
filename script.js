/* =========================
   1. Birthday Letter
========================= */

const letter = `حبيبتي حسناء،

كل سنة وإنتِ أجمل حاجة حصلت في حياتي، وكل سنة وإنتِ معايا وبخير ومبسوطة

عارفة؟ كان نفسي أكون جنبك النهارده، وأشوف فرحتك بعيني، وأكون أول واحد يقولك كل سنة وإنتِ طيبة وهو بيبص في عينيكي.

بس رغم إني بعيد عنك ومش هقدر أكون معاكي النهارده، عايزك تعرفي إنك في بالي، وإن اليوم ده مش يوم عادي بالنسبالي، ده يوم ميلاد الإنسانة اللي نفسي أشوفها دايمًا مبسوطة.

نفسي السنة الجديدة من عمرك تكون مليانة راحة وفرحة ونجاح، وأكون أنا سبب في حاجات حلوة كتير فيها.

بحبك يا حسنائي ، وكل سنة وإنتِ حبيبتي ونصيبي الحلو ❤️

أحمد`;


/* =========================
   2. Reasons Data
========================= */

const reasons = [
  ["روحك الحلوة", "بحب شخصيتك وروحك الحلوة، والطريقة اللي بتخليكي مختلفة ومميزة عن أي حد."],
  ["جمالك", "بحب جمالك، وتفاصيلك، وكل مرة بشوفك فيها بحس إني لسه منبهر بيكي من أول وجديد."],
  ["الدفا اللي بحسه معاكي", "وجودك جنبي بيديني إحساس بالدفا، كأن الدنيا مهما كانت صعبة، فيه مكان برتاح فيه وهو معاكي."],
  ["الأمان", "بحس معاكي إني على طبيعتي، مش محتاج أمثل أو أكون حد تاني. وجودك لوحده بيطمني."],
  ["ضحكتي بسببك", "بحب إن مجرد ما أشوفك أو أسمع صوتك ألاقي نفسي مبسوط، حتى لو يومي كان صعب."],
  ["صوتك", "صوتك من الحاجات اللي بتغير مود يومي، ومهما كنت مشغول، سماعه بيخليني أنسى أي حاجة مضايقاني."],
  ["طريقتك اللي بتفرحني", "بحب طريقتك في الكلام، وتفاعلك معايا، والحاجات العفوية اللي بتعمليها من غير ما تقصدي، واللي بتخليني أبتسم حتى وأنا مش واخد بالي."],
  ["وجودك في حياتي", "بحب إنك بقيتي جزء من يومي وتفكيري، وإن فيه إنسانة وجودها لوحده بيخليني مستني بكرة."],
  ["الراحة معاكي", "بحب إن الوقت معاكي بيعدي بسرعة، وإن أبسط لحظة تجمعنا ممكن تبقى أحلى جزء في يومي."],
  ["لأنك إنتِ", "يمكن أقدر أكتب أسباب كتير، بس في النهاية أنا بحبك عشان إنتِ حسناء، ومش محتاج سبب أكبر من كده."]
];


/* =========================
   3. Opening Animation
========================= */

const opening = document.querySelector("#opening");
const main = document.querySelector("#main");
const envelope = document.querySelector(".envelope");
const openButton = document.querySelector("#openBtn");

document.body.style.overflow = "hidden";

openButton.addEventListener("click", () => {
  if (openButton.disabled) return;

  envelope.classList.add("open");
  openButton.disabled = true;

  setTimeout(() => {
    opening.classList.add("hide");

    main.inert = false;
    document.body.style.overflow = "";

    setTimeout(() => {
      opening.remove();
    }, 1000);

  }, 2600);
});


/* =========================
   4. Music Control
========================= */

const audio = document.querySelector("#audio");
const musicButton = document.querySelector("#music");

musicButton.addEventListener("click", async () => {
  if (audio.paused) {
    audio.volume = 0.5;

    try {
      await audio.play();
      musicButton.textContent = "♫";
    } catch (error) {
      console.error("تعذر تشغيل الموسيقى:", error);
    }

  } else {
    audio.pause();
  }
});

audio.addEventListener("pause", () => {
  musicButton.textContent = "♫";
});

audio.addEventListener("play", () => {
  musicButton.textContent = "♫";
});


/* =========================
   5. Typing Letter Effect
========================= */

const letterElement = document.querySelector("#letterText");
const showLetterButton = document.querySelector("#showLetter");

let charIndex = 0;
let typingInterval;

function typeLetter() {
  const characters = Array.from(letter);

  typingInterval = setInterval(() => {
    letterElement.textContent = characters
      .slice(0, charIndex)
      .join("");

    charIndex++;

    if (charIndex > characters.length) {
      clearInterval(typingInterval);
      showLetterButton.hidden = true;
    }

  }, 55);
}

showLetterButton.addEventListener("click", () => {
  clearInterval(typingInterval);

  letterElement.textContent = letter;
  showLetterButton.hidden = true;
});

typeLetter();


/* =========================
   6. Reasons Cards
========================= */

const cardsContainer = document.querySelector("#cards");

const arabicNumbers = [
  "١", "٢", "٣", "٤", "٥",
  "٦", "٧", "٨", "٩", "١٠"
];

function renderReasons() {
  cardsContainer.innerHTML = reasons.map((reason, index) => `
    <button
      type="button"
      class="reason"
      aria-pressed="false"
      aria-label="اكتشفي ${reason[0]}"
    >
      <span class="reason-inner">

        <span class="face front">
          <strong>${arabicNumbers[index]}</strong>
          <small>اضغطي لاكتشاف السبب</small>
        </span>

        <span class="face back">
          <b>${reason[0]}</b>
          <span>${reason[1]}</span>
        </span>

      </span>
    </button>
  `).join("");

  cardsContainer.querySelectorAll(".reason").forEach(card => {
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");

      card.setAttribute("aria-pressed", String(flipped));
    });
  });
}

renderReasons();

cardsContainer.querySelectorAll(".reason").forEach(card => {
  card.addEventListener("click", () => {
    const isFlipped = card.classList.toggle("flipped");

    card.setAttribute("aria-pressed", isFlipped);
  });
});


/* =========================
   7. Photo Lightbox
========================= */

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightImg");
const closeLightbox = document.querySelector("#closeLight");

document.querySelectorAll(".photo img").forEach(image => {
  image.addEventListener("click", () => {
    lightboxImage.src = image.src;
    lightbox.classList.add("show");
  });
});

closeLightbox.addEventListener("click", () => {
  lightbox.classList.remove("show");
});

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    lightbox.classList.remove("show");
  }
});


/* =========================
   8. Celebration Confetti
========================= */

function burst() {
  const holder = document.querySelector("#confetti");

  holder.innerHTML = "";

  const colors = [
    "#d4b56b",
    "#c77b8c",
    "#702c3b",
    "#ead39b"
  ];

  for (let i = 0; i < 34; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti";

    piece.style.left = `${(i * 37 + 11) % 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${(i % 9) * 0.14}s`;
    piece.style.animationDuration = `${3 + (i % 5) * 0.45}s`;

    holder.appendChild(piece);
  }

  setTimeout(() => {
    holder.innerHTML = "";
  }, 6000);
}

document.querySelector("#celebrate").addEventListener("click", burst);


/* =========================
   9. Countdown
========================= */

const targetDate = new Date(2026, 11, 15);

const countdown = document.querySelector("#countdown");
const countMessage = document.querySelector("#countmsg");

const countdownLabels = [
  "يوم",
  "ساعة",
  "دقيقة",
  "ثانية"
];

function toArabicNumbers(number) {
  return String(number).replace(/\d/g, digit => "٠١٢٣٤٥٦٧٨٩"[digit]);
}

function updateCountdown() {
  const difference = Math.max(0, targetDate - new Date());

  const totalSeconds = Math.floor(difference / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const values = [days, hours, minutes, seconds];

  const isFinished = difference === 0;

  countMessage.textContent = isFinished
    ? "لقد حان موعدنا."
    : "في هذا اليوم نلتقي. أعدّ الأيام والساعات حتى أراكِ.";

  countdown.innerHTML = isFinished
    ? ""
    : values.map((value, index) => `
        <div class="unit">
          <strong>${toArabicNumbers(String(value).padStart(2, "0"))}</strong>
          <span>${countdownLabels[index]}</span>
        </div>
      `).join("");
}

updateCountdown();

const countdownInterval = setInterval(() => {
  updateCountdown();

  if (Date.now() >= targetDate.getTime()) {
    clearInterval(countdownInterval);
  }
}, 1000);


/* =========================
   10. Replay Gift
========================= */
const replayButton = document.querySelector("#replay");

replayButton.addEventListener("click", () => {
  window.location.replace(
    window.location.pathname + window.location.search
  );
});
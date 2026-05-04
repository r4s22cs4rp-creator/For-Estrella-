const message = `Dear Estrella❤️…

I don’t even know where to start, because there’s so much I feel when it comes to you. You have this way of making me smile without even trying. Just thinking about you can turn my whole day around. You’re honestly one of the most gorgeous people I’ve ever seen, but it’s more than that—it’s your heart, your kindness, and the way you love that makes you truly beautiful.

I love how funny you are, how you can make me laugh even when I don’t feel like it. I love how caring and loving you are, not just with me but with everything around you. Being with you feels easy, like I can just be myself.

I know I make a lot of mistakes sometimes, and I’m not perfect, but the fact that you still choose to stay with me means more than I can explain. It makes me want to be better every day—for you, for us.

I really hope our relationship keeps growing, that we keep building something strong and real together. I want us to keep loving each other, learning each other, and choosing each other no matter what.

Because the truth is… I love you so much, my princess. More than words can fully explain.



— always yours`;

let index = 0;

function typeText() {
    const el = document.getElementById("typedText");

    if (index < message.length) {
        el.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeText, 35);
    } else {
        spawnFlowers();
    }
}

function openLetter(el) {
    el.classList.add("open");

    spawnStars();

    setTimeout(() => {
        typeText();
        document.getElementById("music").play();
    }, 1400);

    spawnHearts();
}

/* hearts */
function spawnHearts() {
    for (let i = 0; i < 25; i++) {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "0";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }
}

/* flowers */
function spawnFlowers() {
    for (let i = 0; i < 20; i++) {
        let flower = document.createElement("div");
        flower.className = "flower";
        flower.innerHTML = "🌸";

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.bottom = "0";

        document.body.appendChild(flower);
        setTimeout(() => flower.remove(), 4000);
    }
}

/* stars */
function spawnStars() {
    for (let i = 0; i < 20; i++) {
        let star = document.createElement("div");
        star.className = "star";
        star.innerHTML = "✨";

        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";
        star.style.fontSize = (10 + Math.random() * 20) + "px";

        document.body.appendChild(star);
        setTimeout(() => star.remove(), 3000);
    }
}
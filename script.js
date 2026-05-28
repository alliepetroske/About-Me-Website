document.addEventListener("mousemove", function(e) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.innerHTML = "❤️"; 
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    const size = Math.random() * 20 + 10; 
    heart.style.fontSize = size + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
});
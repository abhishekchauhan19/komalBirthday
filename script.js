const balloonGif = "ballon3.gif";

// Fix positions for balloons
const positions = [
  { top: "80px", left: "100px" },
  { top: "200px", left: "250px" },
  { top: "120px", left: "500px" },
  { top: "300px", left: "700px" },
  { top: "180px", left: "900px" },
  { top: "350px", left: "400px" },
  { top: "100px", left: "1100px" }
];

const container = document.getElementById("fallingbg");

// Birthday message div bana lo (hidden by default)
const message = document.createElement("div");
message.id = "birthdayMessage";
message.innerHTML = `
  🎉 Happy Birthday to you dear Komal! 💖<br><br>
  <button id="redirectBtn">Abhi se thak gaye, please click me</button>
`;
container.appendChild(message);

let balloonsLeft = positions.length; // Track balloons count

// Balloons add karo
positions.forEach(pos => {
  const img = document.createElement("img");
  img.src = balloonGif;
  img.className = "balloon";
  img.style.top = pos.top;
  img.style.left = pos.left;

  // Click par pop out + remove
  img.addEventListener("click", () => {
    img.classList.add("pop");
    setTimeout(() => {
      img.remove();
      balloonsLeft--;

      // Agar saare balloons pop ho gaye to message dikhado
      if (balloonsLeft === 0) {
        showBirthdayMessage();
      }
    }, 300);
  });

  container.appendChild(img);
});

function showBirthdayMessage() {
  message.style.display = "block";

  // Button click event to go to index4.html
  const btn = document.getElementById("redirectBtn");
  btn.addEventListener("click", function() {
    window.location.href = "index4.html";
  });
}

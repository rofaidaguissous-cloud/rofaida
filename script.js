
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const trashBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalSpan = document.querySelector(".total");

function updateTotal() {
  let total = 0;

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const unitPrice = card.querySelector(".unit-price").innerText;
    const price = Number(unitPrice.replace("$", ""));
    const quantity = Number(card.querySelector(".quantity").innerText);

    total += price * quantity;
  });

  totalSpan.innerText = total + " $";
}

plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;
    quantitySpan.innerText++;
    updateTotal();
  });
});


minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;
    if (quantitySpan.innerText > 0) {
      quantitySpan.innerText--;
      updateTotal();
    }
  });
});


trashBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const cardBody = btn.closest(".card-body");
    cardBody.remove();
    updateTotal();
  });
});


heartBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.style.color === "red") {
      btn.style.color = "black";
    } else {
      btn.style.color = "red";
    }
  });
});

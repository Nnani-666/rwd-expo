document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".product-card");

      const name = card.querySelector(".product-title").innerText;
      const price = parseInt(
        card.querySelector(".price").innerText.replace("₹", "")
      );

      // store EXACT image name as in HTML
      const image = card.querySelector("img").getAttribute("src");

      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push({ name, price, image });

      localStorage.setItem("cart", JSON.stringify(cart));
      window.location.href = "cart.html";
    });
  });
});

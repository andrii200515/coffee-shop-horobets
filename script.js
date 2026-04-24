// Масив об'єктів з даними меню кав'ярні
const menuItems = [
  {
    name: "Еспресо",
    description: "Міцна класична кава для швидкого заряду енергії.",
    price: 50,
    icon: "☕"
  },
  {
    name: "Лате",
    description: "Ніжна кава з молоком та легкою пінкою.",
    price: 70,
    icon: "🥛"
  },
  {
    name: "Капучино",
    description: "Ароматний напій з густою молочною піною.",
    price: 65,
    icon: "🍵"
  },
  {
    name: "Американо",
    description: "Класична чорна кава з м’яким смаком.",
    price: 55,
    icon: "🫘"
  },
  {
    name: "Круасан",
    description: "Свіжа випічка з хрусткою скоринкою.",
    price: 40,
    icon: "🥐"
  },
  {
    name: "Чизкейк",
    description: "Ніжний десерт до кави або чаю.",
    price: 85,
    icon: "🍰"
  },
  {
    name: "Мафін",
    description: "Солодка випічка з шоколадною начинкою.",
    price: 45,
    icon: "🧁"
  },
  {
    name: "Чай",
    description: "Гарячий напій для спокійного відпочинку.",
    price: 35,
    icon: "🫖"
  }
];

const menuList = document.getElementById("menuList");
const orderDetails = document.getElementById("orderDetails");
const totalPrice = document.getElementById("totalPrice");
const itemsCount = document.getElementById("itemsCount");

function renderMenu() {
  menuItems.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    card.innerHTML = `
      <div class="menu-icon">${item.icon}</div>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <p class="price">${item.price} грн</p>
      <div class="qty-control">
        <label for="item-${index}">Кількість:</label>
        <input id="item-${index}" type="number" min="0" value="0" oninput="calculateOrder()">
      </div>
    `;

    menuList.appendChild(card);
  });
}

function calculateOrder() {
  let total = 0;
  let count = 0;
  let details = "";

  menuItems.forEach((item, index) => {
    const quantity = Number(document.getElementById(`item-${index}`).value);

    if (quantity > 0) {
      const itemTotal = quantity * item.price;
      total += itemTotal;
      count += quantity;

      details += `
        <div class="order-item">
          <span>${item.name} × ${quantity}</span>
          <strong>${itemTotal} грн</strong>
        </div>
      `;
    }
  });

  orderDetails.innerHTML = details || "Поки що нічого не обрано.";
  totalPrice.textContent = total + " грн";
  itemsCount.textContent = count;
}

function clearOrder() {
  menuItems.forEach((item, index) => {
    document.getElementById(`item-${index}`).value = 0;
  });

  calculateOrder();
}

function showMessage() {
  const message = document.getElementById("formMessage");
  if (message) {
    message.textContent = "Дякуємо! Ваше повідомлення прийнято для демонстрації.";
  }
}

if (menuList) {
  renderMenu();
  calculateOrder();
}

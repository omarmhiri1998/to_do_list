let cardsData = JSON.parse(localStorage.getItem("cards") || "[]");
function saveLocalStorage() {
    localStorage.setItem("cards", JSON.stringify(cardsData));
}
class Card {
    constructor(contain, datum, important, id = crypto.randomUUID()) {
        this.id = id;
        this.contain = contain;
        this.datum = datum;
        this.important = important;
        this.createCard();
    }
    createCard() {
        this.card = document.createElement("div");
        this.card.classList.add("card");
        this.card.innerHTML = `
            <div class="card-logo">
                <img class="category-image" src="" alt="">
            </div>

            <div class="content">

                <div class="descrip">
                    <h1 class="title"></h1>
                    <h2 class="time"></h2>
                </div>

                <div class="buttons">
                    <button type="button" class="minus"></button>
                    <button type="button" class="modivier"></button>
                </div>

            </div>
        `;
        this.descrip =
            this.card.querySelector(".descrip");
        this.title =
            this.card.querySelector(".title");
        this.time =
            this.card.querySelector(".time");
        this.buttons =
            this.card.querySelector(".buttons");
        this.minus =
            this.card.querySelector(".minus");
        this.modivier =
            this.card.querySelector(".modivier");
        this.logo =
            this.card.querySelector(".category-image");
        this.minus.addEventListener("click", () => {
            this.remove();
        });
        this.modivier.addEventListener("click", () => {
            this.modify();
        });
    }
    updateCard() {
        this.title.textContent = this.contain;
        this.time.textContent = this.datum;
        this.logo.src = this.getImage();
        this.logo.alt = this.getType();
        if (this.important) {
            this.card.style.backgroundColor =
                this.getImportantColor();
        }
        else {
            this.card.style.backgroundColor = "white";
        }
    }
    saveToStorage() {
        const cardData = {
            id: this.id,
            category: this.getType(),
            contain: this.contain,
            datum: this.datum,
            important: this.important
        };
        const index = cardsData.findIndex(item => item.id === this.id);
        if (index === -1) {
            cardsData.push(cardData);
        }
        else {
            cardsData[index] = cardData;
        }
        saveLocalStorage();
    }
    remove() {
        this.card.remove();
        cardsData = cardsData.filter(item => item.id !== this.id);
        saveLocalStorage();
    }
    modify() {
        this.descrip.innerHTML = `
        <div class="inputt">

            <input
                type="text"
                class="inputcontain"
            >

            <input
                type="date"
                class="inputdatum"
            >

            <label class="important-edit">
                <input
                    type="checkbox"
                    class="inputimportant"
                >
                Important
            </label>

            <button
                type="button"
                class="save"
            >
                Save
            </button>

        </div>
    `;
        const containInput = this.descrip.querySelector(".inputcontain");
        const datumInput = this.descrip.querySelector(".inputdatum");
        const importantInput = this.descrip.querySelector(".inputimportant");
        const saveButton = this.descrip.querySelector(".save");
        containInput.value = this.contain;
        datumInput.value = this.datum;
        importantInput.checked = this.important;
        this.buttons.style.display = "none";
        saveButton.addEventListener("click", () => {
            this.contain =
                containInput.value.trim();
            this.datum =
                datumInput.value;
            this.important =
                importantInput.checked;
            this.descrip.innerHTML = `
            <h1 class="title"></h1>
            <h2 class="time"></h2>
        `;
            this.title =
                this.descrip.querySelector(".title");
            this.time =
                this.descrip.querySelector(".time");
            this.buttons.style.display = "";
            this.updateCard();
            this.saveToStorage();
        });
    }
    show() {
        const cards = document.querySelector(".cards");
        if (cards) {
            cards.append(this.card);
        }
    }
}
class Work extends Card {
    getType() {
        return "work";
    }
    getImage() {
        return "imagesc/business-man-icon-working-at-his-office-desk-flat-illustration-isolated-on-white-background-vector.jpg";
    }
    getImportantColor() {
        return "#ffcccc";
    }
}
class Studys extends Card {
    getType() {
        return "studys";
    }
    getImage() {
        return "imagesc/566985.png";
    }
    getImportantColor() {
        return "#d9ccff";
    }
}
class Sport extends Card {
    getType() {
        return "sport";
    }
    getImage() {
        return "imagesc/2553625.png";
    }
    getImportantColor() {
        return "#ffe0b3";
    }
}
class Health extends Card {
    getType() {
        return "health";
    }
    getImage() {
        return "imagesc/913382.png";
    }
    getImportantColor() {
        return "#ccf2d6";
    }
}
class Voyage extends Card {
    getType() {
        return "voyage";
    }
    getImage() {
        return "imagesc/3125792.png";
    }
    getImportantColor() {
        return "#cceeff";
    }
}
function createCard(category, contain, datum, important, id) {
    switch (category) {
        case "work":
            return new Work(contain, datum, important, id);
        case "studys":
            return new Studys(contain, datum, important, id);
        case "sport":
            return new Sport(contain, datum, important, id);
        case "health":
            return new Health(contain, datum, important, id);
        case "voyage":
            return new Voyage(contain, datum, important, id);
    }
}
function read(event) {
    event.preventDefault();
    const categoryInput = document.querySelector("#category");
    const containInput = document.querySelector("#contain");
    const datumInput = document.querySelector("#datum");
    const checkInput = document.querySelector("#check");
    const category = categoryInput.value;
    const contain = containInput.value.trim();
    const datum = datumInput.value;
    const important = checkInput.checked;
    if (contain === "") {
        return;
    }
    const card = createCard(category, contain, datum, important);
    card.updateCard();
    card.show();
    card.saveToStorage();
    containInput.value = "";
    datumInput.value = "";
    checkInput.checked = false;
}
const form = document.querySelector("form");
form?.addEventListener("submit", read);
cardsData.forEach((data) => {
    const card = createCard(data.category, data.contain, data.datum, data.important, data.id);
    card.updateCard();
    card.show();
});

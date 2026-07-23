type CardType = "work" | "studys" | "sport" | "health" | "voyage";

interface CardData {
    id: string;
    category: CardType;
    contain: string;
    datum: string;
    important: boolean;
}

let cardsData: CardData[] =
    JSON.parse(localStorage.getItem("cards") || "[]");


function saveLocalStorage(): void {
    localStorage.setItem(
        "cards",
        JSON.stringify(cardsData)
    );
}


abstract class Card {

    id: string;
    contain: string;
    datum: string;
    important: boolean;

    card!: HTMLDivElement;
    descrip!: HTMLDivElement;
    title!: HTMLHeadingElement;
    time!: HTMLHeadingElement;
    buttons!: HTMLDivElement;
    minus!: HTMLButtonElement;
    modivier!: HTMLButtonElement;
    logo!: HTMLImageElement;


    constructor(
        contain: string,
        datum: string,
        important: boolean,
        id: string = crypto.randomUUID()
    ) {
        this.id = id;
        this.contain = contain;
        this.datum = datum;
        this.important = important;

        this.createCard();
    }


    abstract getType(): CardType;

    abstract getImage(): string;

    abstract getImportantColor(): string;


    createCard(): void {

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
            this.card.querySelector(".descrip") as HTMLDivElement;

        this.title =
            this.card.querySelector(".title") as HTMLHeadingElement;

        this.time =
            this.card.querySelector(".time") as HTMLHeadingElement;

        this.buttons =
            this.card.querySelector(".buttons") as HTMLDivElement;

        this.minus =
            this.card.querySelector(".minus") as HTMLButtonElement;

        this.modivier =
            this.card.querySelector(".modivier") as HTMLButtonElement;

        this.logo =
            this.card.querySelector(".category-image") as HTMLImageElement;


        this.minus.addEventListener("click", () => {
            this.remove();
        });


        this.modivier.addEventListener("click", () => {
            this.modify();
        });
    }


    updateCard(): void {

        this.title.textContent = this.contain;

        this.time.textContent = this.datum;

        this.logo.src = this.getImage();

        this.logo.alt = this.getType();


        if (this.important) {

            this.card.style.backgroundColor =
                this.getImportantColor();

        } else {

            this.card.style.backgroundColor = "white";
        }
    }


    saveToStorage(): void {

        const cardData: CardData = {
            id: this.id,
            category: this.getType(),
            contain: this.contain,
            datum: this.datum,
            important: this.important
        };


        const index =
            cardsData.findIndex(
                item => item.id === this.id
            );


        if (index === -1) {

            cardsData.push(cardData);

        } else {

            cardsData[index] = cardData;
        }


        saveLocalStorage();
    }


    remove(): void {

        this.card.remove();


        cardsData = cardsData.filter(
            item => item.id !== this.id
        );


        saveLocalStorage();
    }


    modify(): void {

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

    const containInput =
        this.descrip.querySelector(
            ".inputcontain"
        ) as HTMLInputElement;

    const datumInput =
        this.descrip.querySelector(
            ".inputdatum"
        ) as HTMLInputElement;

    const importantInput =
        this.descrip.querySelector(
            ".inputimportant"
        ) as HTMLInputElement;

    const saveButton =
        this.descrip.querySelector(
            ".save"
        ) as HTMLButtonElement;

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
            this.descrip.querySelector(
                ".title"
            ) as HTMLHeadingElement;

        this.time =
            this.descrip.querySelector(
                ".time"
            ) as HTMLHeadingElement;

        this.buttons.style.display = "";

        this.updateCard();

        this.saveToStorage();
    });
}


    show(): void {

        const cards =
            document.querySelector(".cards");


        if (cards) {

            cards.append(this.card);
        }
    }
}


class Work extends Card {

    getType(): CardType {
        return "work";
    }

    getImage(): string {
        return "imagesc/business-man-icon-working-at-his-office-desk-flat-illustration-isolated-on-white-background-vector.jpg";
    }

    getImportantColor(): string {
        return "#ffcccc";
    }
}


class Studys extends Card {

    getType(): CardType {
        return "studys";
    }

    getImage(): string {
        return "imagesc/566985.png";
    }

    getImportantColor(): string {
        return "#d9ccff";
    }
}


class Sport extends Card {

    getType(): CardType {
        return "sport";
    }

    getImage(): string {
        return "imagesc/2553625.png";
    }

    getImportantColor(): string {
        return "#ffe0b3";
    }
}


class Health extends Card {

    getType(): CardType {
        return "health";
    }

    getImage(): string {
        return "imagesc/913382.png";
    }

    getImportantColor(): string {
        return "#ccf2d6";
    }
}


class Voyage extends Card {

    getType(): CardType {
        return "voyage";
    }

    getImage(): string {
        return "imagesc/3125792.png";
    }

    getImportantColor(): string {
        return "#cceeff";
    }
}


function createCard(
    category: CardType,
    contain: string,
    datum: string,
    important: boolean,
    id?: string
): Card {

    switch (category) {

        case "work":

            return new Work(
                contain,
                datum,
                important,
                id
            );


        case "studys":

            return new Studys(
                contain,
                datum,
                important,
                id
            );


        case "sport":

            return new Sport(
                contain,
                datum,
                important,
                id
            );


        case "health":

            return new Health(
                contain,
                datum,
                important,
                id
            );


        case "voyage":

            return new Voyage(
                contain,
                datum,
                important,
                id
            );
    }
}


function read(event: Event): void {

    event.preventDefault();


    const categoryInput =
        document.querySelector(
            "#category"
        ) as HTMLSelectElement;


    const containInput =
        document.querySelector(
            "#contain"
        ) as HTMLInputElement;


    const datumInput =
        document.querySelector(
            "#datum"
        ) as HTMLInputElement;


    const checkInput =
        document.querySelector(
            "#check"
        ) as HTMLInputElement;


    const category =
        categoryInput.value as CardType;


    const contain =
        containInput.value.trim();


    const datum =
        datumInput.value;


    const important =
        checkInput.checked;


    if (contain === "") {
        return;
    }


    const card =
        createCard(
            category,
            contain,
            datum,
            important
        );


    card.updateCard();

    card.show();

    card.saveToStorage();


    containInput.value = "";

    datumInput.value = "";

    checkInput.checked = false;
}


const form =
    document.querySelector("form");


form?.addEventListener(
    "submit",
    read
);


cardsData.forEach(
    (data: CardData) => {

        const card =
            createCard(
                data.category,
                data.contain,
                data.datum,
                data.important,
                data.id
            );


        card.updateCard();

        card.show();
    }
);
class Shape {
    #xs1 = 0;
    #ys1 = 0;
    #xs2 = 0;
    #ys2 = 0;

    constructor() {
        if (new.target === Shape) {
            throw new Error('Shape — абстрактний клас, його не можна створити напряму');
        }
    }

    set(x1, y1, x2, y2) {
        this.#xs1 = x1;
        this.#ys1 = y1;
        this.#xs2 = x2;
        this.#ys2 = y2;
    }

    get xs1() { return this.#xs1; }
    get ys1() { return this.#ys1; }
    get xs2() { return this.#xs2; }
    get ys2() { return this.#ys2; }

    show(ctx) {
        throw new Error('Метод show() має бути реалізований у дочірньому класі');
    }
}

module.exports = Shape;
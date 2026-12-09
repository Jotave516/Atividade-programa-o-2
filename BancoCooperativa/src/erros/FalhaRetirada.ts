export abstract class FalhaRetirada extends Error {
    constructor(texto: string) {
        super(texto);
        this.name = new.target.name;
    }
}

import Calculo from "./calculo";

export default class Bhaskara extends Calculo{

    public calcular (a: number, b: number, c: number): any {
        
        let delta = (b ** 2) - (4 * a * c);

        if (delta < 0) {
            return "Delta negativo";
        }

        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);

        return `x' = ${x1} e x'' = ${x2}`;
    }
}
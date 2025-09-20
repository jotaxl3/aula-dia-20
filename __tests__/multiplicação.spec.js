function multiplicação(a,b){
    return a * b
}

describe ('Testa a função multiplicação' ,()=>{
    test("teste se a multiplicação está correta",() => {

        const resultado = multiplicação (3,3);
        expect(resultado). toBe(9);
    });
});
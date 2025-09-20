function subtração (a,b){
    return a - b
}

describe ('Testa a função subtração' ,()=> {
    test("teste se a subtração está correta",() => {

        const resultado = subtração (10,5);
        expect(resultado). toBe(5);
    });
});

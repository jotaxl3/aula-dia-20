function soma (a,b){
    return a + b
}

describe ('Testa a função soma' ,()=>{
    test("teste se a soma está correta",() => {

        const resultado = soma (1,2);
        expect(resultado). toBe(3);
    });
});


function divisão (a,b){
    return a / b
}

describe ('Testa a função divisão' ,()=>{
    test("teste se a divisão está correta",() => {

        const resultado = divisão (20,2);
        expect(resultado). toBe(10);
    });
}); 
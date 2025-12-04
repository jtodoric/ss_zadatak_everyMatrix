// svjestan sam da nekada faila test, jer zna odabrati dogadakje iz super sanse, a za njih treba minimalno 6 dogadaja na listicu
// tkoder nekada isto faila test, jer zna odabrati dogadaj koji je vec na listicu pa se kvota zamijeni, a test ocekuje 3 kvote, odnosno umnozak
// to je trenutno van mojih kapaciteta i vremena da rijesim, ali osnovna logika i funkcionalnost je tu :)

const {test, expect} = require('@playwright/test');

test('Uplata listica', async ({page}) => {

    await page.goto('https://www.supersport.hr/');

    await page.click('a[href="/sport"]');
    const kvota = page.locator('td.table-outcomes-module_outcome__uBRmU');
    const count = (await kvota.count());
    const randomIndex = Math.floor(Math.random() * count);
    const prvaKvota = kvota.nth(randomIndex);
    await prvaKvota.click();

    await page.click('a[href="/sport"]');
    const kvota2 = page.locator('td.table-outcomes-module_outcome__uBRmU');
    const count2 = (await kvota2.count());
    const randomIndex2 = Math.floor(Math.random() * count2);
    const drugaKvota = kvota2.nth(randomIndex2);
    await drugaKvota.click();

    await page.click('a[href="/sport"]');
    const kvota3 = page.locator('td.table-outcomes-module_outcome__uBRmU');
    const count3 = (await kvota3.count());
    const randomIndex3 = Math.floor(Math.random() * count3);
    const trecaKvota = kvota3.nth(randomIndex3);
    await trecaKvota.click();

    const text1 = await prvaKvota.textContent();
    const text2 = await drugaKvota.textContent();
    const text3 = await trecaKvota.textContent();

    const k1 = parseFloat(text1.replace(',', '.'));
    const k2 = parseFloat(text2.replace(',', '.'));
    const k3 = parseFloat(text3.replace(',', '.'));

    const ukupniTecaj = +(k1 * k2 * k3);
    console.log('Ukupni tecaj:', ukupniTecaj);

    const ulog = 1;
    const ocekivaniDobitak = +(ulog * ukupniTecaj);
    console.log('Ocekivani dobitak:', ocekivaniDobitak);

    const dobitakElement = page.locator('div.SlipPreparationFinancialHeader-module_value__NjUAA.SlipPreparationFinancialHeader-module_sub-heading__6SNAi');
    const dobitakText = await dobitakElement.textContent();
    const prikazaniDobitak = parseFloat(dobitakText.replace(',', '.'));
    console.log('Prikazani dobitak na stranici:', prikazaniDobitak);

    expect(prikazaniDobitak).toStrictEqual(ocekivaniDobitak);

    await page.click('button.button-module_m5-button__W9V52.button-module_fullWidth__A1-hm');
    console.log('Listic je uplacen');


});
const data = ["д-30","мт-12","т-12","д-20","2а36","2а65","2а46","2а46м","2а33","2а31","шкала","сальники"];

window.onload = () => {
    search.addEventListener("input", showSuggestions);
    searchBtn.addEventListener("click", searchData);
    themeBtn.addEventListener("click", toggleTheme);
};

// 🔍 підказки
function showSuggestions(){
    let val = search.value.toLowerCase();
    suggestions.innerHTML="";

    if(!val){
        suggestions.style.display="none";
        return;
    }

    data.filter(i=>i.includes(val)).forEach(i=>{
        let d=document.createElement("div");
        d.textContent=i;
        d.onclick=()=>{
            search.value=i;
            suggestions.style.display="none";
            searchData();
        };
        suggestions.appendChild(d);
    });

    suggestions.style.display="block";
}

// 🔎 пошук
function searchData(){
    let i = search.value.toLowerCase();

    // 🔴 Д-30
    if(i.includes("д-30")){
        result.innerHTML = `
        <h2>Д 30 (2Ф18)</h2>
        <div class="table-wrap">
        <table>
        <tr>
        <th>N п.п</th><th></th><th>Кількість рідини (л)</th><th>кг</th><th>МГЕ 10А</th><th>Олива АУ</th><th>Тиск</th>
        </tr>
        <tr><td>1</td><td>Накатник</td><td>9,77</td><td></td><td></td><td></td><td>46 (+2 -1)</td></tr>
        <tr><td>2</td><td>Гальмо відкату</td><td>10,3</td><td></td><td></td><td></td><td></td></tr>
        <tr><td>3</td><td>Урівноважуючий механізм</td><td>0,45</td><td></td><td></td><td></td>
        <td>97( при зложеному стволі)63 +,-2 (при возвишенні на 70%)</td></tr>
        <tr><td>4</td><td>Тиск при штучному відкаті на 250 мм</td><td></td><td></td><td></td><td></td><td>По таблиці</td></tr>
        <tr><td>5</td><td>Кількість рідини в домкраті
        </td><td>3</td><td></td><td></td><td></td><td></td></tr>
        </table>
        </div>
        <img src="img/d30.png" style="width:300px; margin:10px; border-radius:10px;">
        <p><b>Довжина відкату на повному заряді :</b></p>
        <p>Нормальний – 790 - 930</p>
        <p>Максимальний – 940</p>
        `;
    }

    else if(i.includes("шкала")){
    result.innerHTML = `
    <h2>Шкала рівня рідини</h2>

    <p><b>Два види шкали рівня рідини в механізмі підйому ствола</b></p>

    <img src="img/scale1.png" style="width:280px; margin:10px;">
    <img src="img/scale2.png" style="width:280px; margin:10px;">
    `;
    }

        // 🔵 МТ-12 
    else if(i.includes("мт-12") || i.includes("мт12")){
        result.innerHTML = `
        <h2>МТ-12 (2А29)</h2>
        <div class="table-wrap">
        <table>
        <tr>
        <th>N п.п</th><th></th><th>Кількість рідини (л)</th><th>кг</th><th>МГЕ 10А</th><th>Олива АУ</th><th>Тиск</th>
        </tr>
        <tr><td>1</td><td>Накатник</td><td>3,6 - 4,0</td><td></td><td></td><td></td><td>60 (+2 -1)</td></tr>
        <tr><td>2</td><td>Гальмо відкату</td><td>5,45</td><td></td><td></td><td></td><td></td></tr>
        <tr><td>3</td><td>Аморизатор</td><td></td><td></td><td>0,93</td><td></td><td>97 (+5)</td></tr>
        <tr><td>4</td><td>Тиск при штучному відкаті (200 мм)</td><td></td><td></td><td></td><td></td><td>По таблиці</td></tr>
        </table>
        </div>
        <img src="img/t12.png" style="width:300px; margin:10px; border-radius:10px;">
        <p><b>Довжина відкату :</b></p>
        <p>Нормальна – 680 - 770</p>
        <p>Максимальна – 780</p>
        `;
    }

    // 🔵 Т-12
    else if(i.includes("т-12")){
        result.innerHTML = `
        <h2>Т-12 (2А29)</h2>
        <div class="table-wrap">
        <table>
        <tr>
        <th>N п.п</th><th></th><th>Кількість рідини (л)</th><th>кг</th><th>МГЕ 10А</th><th>Олива АУ</th><th>Тиск</th>
        </tr>
        <tr><td>1</td><td>Накатник</td><td>4,0</td><td></td><td></td><td></td><td>60 , + 2, -1</td></tr>
        <tr><td>2</td><td>Гальмо відкату</td><td>5,5</td><td></td><td></td><td></td><td></td></tr>
        <tr><td>3</td><td>Урівноважуючий механізм</td><td></td><td></td><td></td><td>0,7</td><td>97, + - 5</td></tr>
        <tr><td>4</td><td>Тиск при штучному відкаті на 200 мм</td><td></td><td></td><td></td><td></td><td>По таблиці</td></tr>
        </table>
        </div>
        <img src="img/t12.png" style="width:300px; margin:10px; border-radius:10px;">
        <p><b>Довжина відкату :</b></p>
        <p>Нормальна – 680 - 770</p>
        <p>Максимальна – 780</p>
        `;
    }

    // 🟢 Д-20
    else if(i.includes("д-20")){
        result.innerHTML = `
        <h2>Д-20 (52-П-546)</h2>
        <div class="table-wrap">
        <table>
        <tr>
        <th>N</th><th></th><th>Кількість рідини</th><th>кг</th><th>МГЕ 10 А</th><th>Олива АУ</th><th>Тиск</th>
        </tr>
        <tr><td>1</td><td>Накатник</td><td>13,4</td><td></td><td></td><td></td><td>63 , + 2, -1</td></tr>
        <tr><td>2</td><td>Гальмо відкату</td><td>14,7</td><td></td><td></td><td></td><td></td></tr>
        <tr><td>3</td><td>Урівноважуючий механізм</td><td>0,150 + 20-30 гр графітки</td><td></td><td></td><td></td><td>57 – 67 (при возвишенні ствола 45%)</td></tr>
        <tr><td>4</td><td>Домкрат</td><td>1,0</td><td></td><td></td><td></td><td></td></tr>
        <tr><td>5</td><td>Тиск при штучному відкаті 250</td><td></td><td></td><td></td><td></td><td>По таблиці</td></tr>
        </table>
        </div>
        <img src="img/d20.png" style="width:300px; margin:10px; border-radius:10px;">
        <p><b>Довжина відкату :</b></p>
        <p>Нормальна - 910 (+20,-120)</p>
        <p>Максимальна – 950</p>
        `;
    }

    // 🟡 2А36
    else if(i.includes("2а36")){
        result.innerHTML = `
        <h2>2А36 (Гіацинт)</h2>
        <div class="table-wrap">
        <table>
        <tr>
        <th>N</th><th></th><th>Кількість рідини (л)</th><th>кг</th><th>МГЕ 10 А</th><th>Тиск</th>
        </tr>
        <tr><td>1</td><td>Накатник</td><td>1,5</td><td></td><td></td><td>55 , +2, -1</td></tr>
        <tr><td>2</td><td>Гальмо відкату</td><td>32,6</td><td></td><td></td><td></td></tr>
        <tr><td>3</td><td>Урівноважуючий механізм</td><td>1,4</td><td></td><td></td><td>72, +7, -5</td></tr>
        <tr><td>4</td><td>Домкрат</td><td>1,0</td><td></td><td></td><td></td></tr>
        <tr><td>5</td><td>Гідропневмоакумулятор</td><td>5,0</td><td></td><td></td><td>50, +1</td></tr>
        <tr><td>6</td><td>Домкрат з піддоном</td><td>8,0</td><td></td><td></td><td></td></tr>
        <tr><td>7</td><td>Тиск при штучному відкаті</td><td></td><td></td><td></td><td></td></tr>
        </table>
        </div>
        <p><b>Довжина відкату ствола на повному заряді, мм :</b></p>
        <p>Довгий – 1350 ( +70, - 100)</p>
        <p>Короткий – 785 ( +,- 50)</p>
        <p>Максимальний (до СТОП) – 1450</p>
        <img src="img/2a36.png" style="width:300px; margin:10px; border-radius:10px;">
        `;
    }

    // 🟣 2А65
    else if(i.includes("2а65")){
        result.innerHTML = `
        <h2>2А65 (Мста-Б)</h2>
        <div class="table-wrap">
        <table>
        <tr>
        <th>N</th><th></th><th>Кількість рідини (л)</th><th>кг</th><th>МГЕ 10А</th><td>Олива АУ</td><th>Тиск</th>
        </tr>
        <tr><td>1</td><td>Накатник</td><td>1,0</td><td></td><td></td><td></td><td>55 , +,-2,5</td></tr>
        <tr><td>2</td><td>Гальмо відкату</td><td>17,5</td><td></td><td></td><td></td><td></td></tr>
        <tr><td>3</td><td>Урівноважуючий механізм</td><td>0,45</td><td></td><td></td><td></td><td>95, +,-5(ствол в 0%)</td></tr>
        <tr><td>4</td><td>Компенсатор</td><td></td><td></td><td>1,25</td><td></td><td></td></tr>
        <tr><td>5</td><td>Гідроциліндр</td><td></td><td></td><td>0,3</td><td></td><td></td></tr>
        <tr><td>6</td><td>Гідробуфер (досилач)</td><td>0,45</td><td></td><td></td><td></td><td></td></tr>
        <tr><td>7</td><td>Кожух люльки</td><td>10,5</td><td></td><td></td><td></td><td></td></tr>
        </table>
        </div>

        <p>Максимальна довжина відкату:</p>
        <p>Нормальна - ?</p>
        <p>Максимальна – 1000</p>
        `;
    }

    // ⚫ 2А46
    else if(i === "2а46"){
        result.innerHTML = `
        <h2>2А46 (Т-72 / Т-64)</h2>
        <div class="table-wrap">
        <table>
        <tr>
        <th>N</th><th></th><th>Кількість рідини (л)</th><th>кг</th><th>МГЕ 10А</th><td>Олива АУ</td><th>Тиск</th>
        </tr>
        <tr><td>1</td><td>Накатник</td><td>4,6 – 4,8</td><th></th><th></th><th></th><td>63 - 67</td></tr>
        <tr><td>2</td><td>Гальмо відкату</td><td>7,3</td><th></th><th></th><th></th><td></td></tr>
        </table>
        </div>
        <p>Довжина відкату :</p>
        <p>Нормальна - 270 - 325</p>
        <p>Максимальна – 340</p>
        <p>Тормоз відкату без компенсатора наповнюється рідиною повністю з наступним відливом 0,4л.</p>
        <img src="img/scale1.png" style="width:280px; margin:10px;">
        <img src="img/scale2.png" style="width:280px; margin:10px;">
        <img src="img/2a46.png" style="width:300px; margin:10px; border-radius:10px;">
        `;
    }

    // ⚫ 2А46М
    else if(i.includes("2а46м")){
        result.innerHTML = `
        <h2>2А46М</h2>
        <div class="table-wrap">
        <table>
        <th>N</th><th></th><th>Кількість рідини (л)</th><th>кг</th><th>МГЕ 10А</th><td>Олива АУ</td><th>Тиск</th>
        <tr><td>1</td><td>Накатник</td><td>0,3</td><th></th><th></th><th></th><td>58 - 62</td></tr>
        <tr><td>2</td><td>Гальмо відкату (2 шт)</td><td>7,2 (по 3,6)</td><th></th><th></th><th></th><td></td></tr>
        </table>
        </div>
          <p><b>В накатнику штоки повинні бути заховані до штопорного кольца</b></p>
        <p><b>В тормоз</b></p>
        <p><b>Довжина відкату :</b></p>
        <p>Нормальна - 640 -720</p>
        <p>Максимальна – 740</p>
        <p><b>Шкала підйому ствола – роз’яснення дивимось нижче під фото</b></p>
        <img src="img/scale1.png" style="width:280px; margin:10px;">
        <img src="img/scale2.png" style="width:280px; margin:10px;">
        `;
    }

    // 🔵 2А33
    else if(i.includes("2а33")){
        result.innerHTML = `
        <h2>2А33 (2С3М)</h2>
        <p><b>В накатнику штоки повинні бути втоплені на 18мм.</b></p>
        <p><b>В тормозах відкату штоки повинні бути в рівень зрізу.</b></p>
        <div class="table-wrap">
        <table>
        <tr><th>N</th><th></th><th>л</th><th>кг</th><th>МГЕ 10 А</th><th>Олива АУ</th><th>Тиск</th></tr>
        <tr><td>1</td><td>Накатник</td><td>0,5</td><th></th><th></th><th></th><td>65 (+1 -2)</td></tr>
        <tr><td>2</td><td>Гальмо відкату</td><td>13,2</td><th></th><th></th><th></th><td></td></tr>
        <tr><td>3</td><td>Урівноважувач</td><td>0,45</td><th></th><th></th><th></th><td>59 – 69 (при 60%)</td></tr>
        </table>
        </div>
        <p>В накатнику штоки повинні бути втоплені на 18мм.</p>
        <p>В тормозах відкату штоки повинні бути в рівень зрізу.</p>
        <p><b>Довжина відкату :</b></p>
        <p>Нормальна - 260 - 300</p>
        <p>Максимальна – 310</p>
        `;
    }
    else if(i.includes("сальники")){
    result.innerHTML = `
    <h2>Сальники</h2>

    <p><b>Сальники використовуються для герметизації вузлів та утримання рідини.</b></p>

    <img src="img/seals1.png" style="width:280px; margin:10px;">
    <img src="img/seals2.png" style="width:280px; margin:10px;">
    <img src="img/seals3.png" style="width:280px; margin:10px;">
    <img src="img/seals4.png" style="width:280px; margin:10px;">
    <img src="img/seals5.png" style="width:280px; margin:10px;">
      `;
     }

    // 🟢 2А31
    else if(i.includes("2а31")){
        result.innerHTML = `
        <h2>2А31 (2С1)</h2>
        <div class="table-wrap">
        <table>
        <th>N</th><th></th><th>Кількість рідини (л)</th><th>кг</th><th>МГЕ 10А</th><td>Олива АУ</td><th>Тиск</th>
        <tr><td>1</td><td>Накатник</td><td>0,5</td><th></th><th></th><th></th><td>42 (+2 -1)</td></tr>
        <tr><td>2</td><td>Гальмо</td><td>7</td><th></th><th></th><th></th><td></td></tr>
        <tr><td>3</td><td>Урівноважувач</td><td>0,15</td><th></th><th></th><th></th><td>50 (+2 -1) (при 70%)</td></tr>
        </table>
        </div>
        <p><b>В накатнику штоки повинні бути заховані до штопорного кольца.</b></p>
        <p><b>В гальмі відкату відкриваємо віконечко, відкручуємо пробку і при возвишенні ствола на 3% рівень рідини повина проглядатись.</b></p>
        <p><b>Довжина відкату :</b></p>
        <p>Нормальна - 535 - 565</p>
        <p>Максимальна – 600</p>
        `;
    }

    else{
        result.innerHTML = "<p>Нічого не знайдено</p>";
    }
}

// 🌙 тема
function toggleTheme(){
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");
}

/* TYT Matematik — çok basit, adım adım konu anlatımı.
   Her kart: ["t", başlık, html] anlatım | ["q", soru, [şıklar], doğru şık sırası, açıklama] kendin dene */
"use strict";
const DERS=(()=>{
const f=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const ex=s=>`<div class="dex">${s}</div>`;
const tip=s=>`<div class="dtip">${s}</div>`;
return {
temel:[
 ["t","İşlemlerin bir sırası var","Bir işlemde toplama, çıkarma, çarpma ve bölme bir aradaysa hepsini soldan sağa sırayla yapmayız. Matematikte herkesin aynı sonucu bulması için bir sıra kuralı vardır."],
 ["t","Sıra kuralı",`<ol><li><b>Parantez</b> içi</li><li><b>Üs</b> ve kök</li><li><b>Çarpma ve bölme</b> (hangisi önce gelirse, soldan sağa)</li><li><b>Toplama ve çıkarma</b> (soldan sağa)</li></ol>`+tip("Kısaca: önce parantez, sonra çarp-böl, en son topla-çıkar.")],
 ["t","Çözümlü örnek",`10 + 2 · 3 = ?`+ex(`Önce çarpma: 2 · 3 = 6<br>Sonra toplama: 10 + 6 = <b>16</b>`)+`Soldan sağa yapsaydık 12 · 3 = 36 bulurduk; bu yanlış.`],
 ["t","Parantezli örnek",`20 − 4 · (5 − 3) = ?`+ex(`Parantez: 5 − 3 = 2<br>Çarpma: 4 · 2 = 8<br>Çıkarma: 20 − 8 = <b>12</b>`)],
 ["t","Tek ve çift sayılar",`Çift + çift = çift, tek + tek = çift, tek + çift = tek.<br>Çarpımda sayılardan biri çiftse sonuç çifttir.`+ex(`3 + 5 = 8 (çift), 3 · 4 = 12 (çift), 3 · 5 = 15 (tek)`)+tip("0 çift bir sayıdır.")],
 ["q","12 − 2 · 3 işleminin sonucu kaçtır?",["30","6","18","4"],1,"Önce çarpma: 2 · 3 = 6. Sonra 12 − 6 = 6."],
 ["q","(8 − 2) : 3 + 1 işleminin sonucu kaçtır?",["3","1","5","2"],0,"Parantez: 6. Bölme: 6 : 3 = 2. Toplama: 2 + 1 = 3."]
],
basamak:[
 ["t","Rakam ve sayı","0'dan 9'a kadar on rakam vardır. Sayılar bu rakamların yan yana gelmesiyle oluşur. 47 sayısında 4 onlar basamağında, 7 birler basamağındadır."],
 ["t","Basamak değeri",`47 = 4 · 10 + 7<br>352 = 3 · 100 + 5 · 10 + 2`+tip("Her rakam bulunduğu basamağın değeriyle çarpılır.")],
 ["t","Harfle yazılan sayılar",`Soruda <b>AB</b> görürsen bu A ile B'nin çarpımı değil, iki basamaklı bir sayıdır.<br><b>AB = 10A + B</b>`+ex(`A = 3, B = 8 ise AB = 38 = 10 · 3 + 8`)],
 ["t","İşe yarayan kısa yol",`AB + BA = 11(A + B)<br>AB − BA = 9(A − B)`+ex(`52 + 25 = 77 = 11 · 7 (5 + 2 = 7)<br>52 − 25 = 27 = 9 · 3 (5 − 2 = 3)`)],
 ["t","Dikkat",`Bir sayının ilk rakamı 0 olamaz. AB iki basamaklıysa A en az 1'dir.<br>Rakamlar en çok 9 olabilir.`],
 ["q","AB + BA = 99 ise A + B kaçtır?",["9","11","8","10"],0,"AB + BA = 11(A + B). 11(A + B) = 99, A + B = 9."],
 ["q","AB − BA = 36 ise A − B kaçtır?",["6","3","4","9"],2,"AB − BA = 9(A − B). 9(A − B) = 36, A − B = 4."]
],
bolunebilme:[
 ["t","Bölmeden anlamak","Bir sayının başka bir sayıya kalansız bölünüp bölünmediğini, bölme yapmadan küçük kurallarla anlayabiliriz."],
 ["t","2, 5 ve 10",`<b>2:</b> son rakam çift (0, 2, 4, 6, 8)<br><b>5:</b> son rakam 0 ya da 5<br><b>10:</b> son rakam 0`+ex(`348 → 2 ile bölünür. 345 → 5 ile bölünür. 340 → 2, 5 ve 10 ile bölünür.`)],
 ["t","3 ve 9",`Rakamları topla.<br><b>3:</b> toplam 3'ün katıysa<br><b>9:</b> toplam 9'un katıysa`+ex(`513 → 5 + 1 + 3 = 9 → hem 3 hem 9 ile bölünür.<br>411 → 4 + 1 + 1 = 6 → 3 ile bölünür, 9 ile bölünmez.`)],
 ["t","4",`Son iki basamağa bak. Son iki basamağın oluşturduğu sayı 4'e bölünüyorsa bütün sayı da bölünür.`+ex(`1316 → 16, 4'e bölünür → 1316 da bölünür.`)],
 ["t","Birleşik kurallar",`12 ile bölünme = 3 ile ve 4 ile bölünme<br>15 = 3 ve 5, 18 = 2 ve 9, 36 = 4 ve 9, 45 = 5 ve 9`+tip("İki kuralı birden sağlayan rakamları ara.")],
 ["q","Aşağıdakilerden hangisi 9 ile tam bölünür?",["124","351","242","505"],1,"3 + 5 + 1 = 9, 9'un katı."],
 ["q","3a2 sayısı 3 ile bölünüyorsa a aşağıdakilerden hangisi olabilir?",["2","3","4","5"],2,"3 + a + 2 = 5 + a, 3'ün katı olmalı. a = 4 için 9."]
],
bolme:[
 ["t","Bölme ve kalan","17 elmayı 5 kişiye eşit dağıtırsak herkese 3 elma düşer, 2 elma artar. 17 bölünen, 5 bölen, 3 bölüm, 2 kalandır."],
 ["t","Ana kural",`<b>Bölünen = Bölen · Bölüm + Kalan</b>`+ex(`17 = 5 · 3 + 2`)+tip("Kalan her zaman bölenden küçüktür.")],
 ["t","Kalanla düşünmek",`"x'in 5 ile bölümünden kalan 2" demek x = 5k + 2 demektir.<br>5k kısmı 5'e tam bölünür, kalanı sadece 2 belirler.`],
 ["t","Çözümlü örnek",`x'in 5 ile bölümünden kalan 2 ise 3x + 1'in 5 ile bölümünden kalan kaçtır?`+ex(`x yerine kalanı koy: 3 · 2 + 1 = 7<br>7'nin 5 ile bölümünden kalan <b>2</b>`)],
 ["q","Bir sayı 7 ile bölününce bölüm 4, kalan 3 oluyor. Sayı kaçtır?",["28","31","25","34"],1,"7 · 4 + 3 = 31."],
 ["q","x'in 4 ile bölümünden kalan 3 ise 2x'in 4 ile bölümünden kalan kaçtır?",["2","3","1","0"],0,"2 · 3 = 6, 6'nın 4 ile bölümünden kalan 2."]
],
ebob:[
 ["t","İki fikir","<b>EBOB:</b> iki sayıyı da bölen en büyük sayı. Bir şeyi eşit, en büyük parçalara ayırırken kullanılır.<br><b>EKOK:</b> iki sayının da katı olan en küçük sayı. İki şeyin yeniden aynı anda olacağı zamanı bulurken kullanılır."],
 ["t","EBOB'u bulmak",`12'nin bölenleri: 1, 2, 3, 4, 6, 12<br>18'in bölenleri: 1, 2, 3, 6, 9, 18<br>Ortak olanların en büyüğü: <b>6</b>`],
 ["t","EKOK'u bulmak",`4'ün katları: 4, 8, <b>12</b>, 16…<br>6'nın katları: 6, <b>12</b>, 18…<br>İlk ortak kat: <b>12</b>`],
 ["t","Hangisini kullanayım?",`"En büyük parça", "en az sayıda kutu", "eşit aralık" → <b>EBOB</b><br>"Birlikte ilk ne zaman", "en az kaç tane olmalı ki ikisine de bölünsün" → <b>EKOK</b>`+ex(`İki otobüs 10 ve 15 dakikada bir kalkıyor. Birlikte kalktıktan sonra yeniden ne zaman birlikte kalkarlar? EKOK(10, 15) = 30 dakika sonra.`)],
 ["t","Faydalı kural",`İki sayı için EBOB · EKOK = sayıların çarpımı`+ex(`EBOB(4, 6) · EKOK(4, 6) = 2 · 12 = 24 = 4 · 6`)],
 ["q","EBOB(8, 12) kaçtır?",["2","4","24","8"],1,"8'in bölenleri 1, 2, 4, 8; 12'ninkiler 1, 2, 3, 4, 6, 12. Ortak en büyük 4."],
 ["q","EKOK(6, 9) kaçtır?",["54","3","18","36"],2,"6, 12, 18… ve 9, 18… İlk ortak kat 18."]
],
rasyonel:[
 ["t","Kesir nedir?",`Bir pizzayı 4 eşit dilime böl, 3 dilim al: pizzanın ${f(3,4)}'ünü aldın.<br>Üstteki sayı <b>pay</b>, alttaki <b>payda</b>.`],
 ["t","Toplama ve çıkarma",`Paydalar aynıysa payları topla, paydayı aynen yaz.`+ex(`${f(1,5)} + ${f(2,5)} = ${f(3,5)}`)+`Paydalar farklıysa önce paydaları eşitle.`+ex(`${f(1,2)} + ${f(1,3)} = ${f(3,6)} + ${f(2,6)} = ${f(5,6)}`)],
 ["t","Çarpma",`Pay ile payı, payda ile paydayı çarp.`+ex(`${f(2,3)} · ${f(3,5)} = ${f(6,15)} = ${f(2,5)}`)],
 ["t","Bölme",`İkinci kesri ters çevir, sonra çarp.`+ex(`${f(1,2)} : ${f(1,4)} = ${f(1,2)} · ${f(4,1)} = 2`)],
 ["t","En sık hata",`${f(1,2)} + ${f(1,3)} ≠ ${f(2,5)}<br>Payları ve paydaları ayrı ayrı toplamak yanlıştır.`],
 ["q",`${f(1,4)} + ${f(2,4)} kaçtır?`,[f(3,8),f(3,4),f(2,4),f(1,2)],1,"Paydalar aynı: paylar toplanır, 1 + 2 = 3."],
 ["q",`${f(2,3)} · ${f(3,4)} kaçtır?`,[f(5,7),f(1,2),f(6,7),f(8,9)],1,"2 · 3 = 6, 3 · 4 = 12, 6/12 = 1/2."]
],
ondalik:[
 ["t","Virgüllü sayılar",`0,5 "yarım", 0,25 "çeyrek" demektir.<br>0,5 = ${f(5,10)} = ${f(1,2)}, 0,25 = ${f(25,100)} = ${f(1,4)}`],
 ["t","Toplama ve çıkarma",`Virgülleri alt alta getir, sonra normal topla.`+ex(`2,5 + 1,25 = 3,75`)],
 ["t","Bölme için kolay yol",`Virgülden kurtul: iki sayıyı da aynı sayıyla (10, 100…) çarp.`+ex(`0,6 : 0,2 → ikisini de 10 ile çarp → 6 : 2 = <b>3</b>`)],
 ["t","Çarpma",`Virgülleri unutup çarp, sonra virgülden sonraki basamak sayılarını topla, o kadar basamak ayır.`+ex(`0,3 · 0,2 → 3 · 2 = 6 → toplam 2 basamak → 0,06`)],
 ["q","0,8 : 0,2 kaçtır?",["0,4","4","40","1,6"],1,"İkisini de 10 ile çarp: 8 : 2 = 4."],
 ["q","1,5 + 0,25 kaçtır?",["1,75","1,30","4","1,525"],0,"Virgüller alt alta: 1,50 + 0,25 = 1,75."]
],
esitsizlik:[
 ["t","Küçük ve büyük işaretleri","<b>&lt;</b> küçüktür, <b>&gt;</b> büyüktür. Ağzı açık taraf büyük sayıya bakar: 3 &lt; 7."],
 ["t","Aralık okumak",`−2 &lt; x &lt; 3 demek x, −2'den büyük ve 3'ten küçük demektir.<br>x tam sayıysa: −1, 0, 1, 2`+tip("Uçlar (−2 ve 3) dahil değildir. ≤ işareti olsaydı dahil olurdu.")],
 ["t","Altın kural",`Eşitsizliği <b>negatif</b> bir sayıyla çarpar ya da bölersen işaret yön değiştirir.`+ex(`−2x &lt; 6 → iki tarafı −2'ye böl → x &gt; −3`)],
 ["t","En büyük, en küçük",`x − y ifadesinin en büyük olması için x en büyük, y en küçük seçilir.`+ex(`1 &lt; x &lt; 5 ve 2 &lt; y &lt; 6 tam sayılar. x − y en büyük: 4 − 3 = 1`)],
 ["q","−1 &lt; x &lt; 4 koşulunu sağlayan kaç tam sayı vardır?",["5","4","3","6"],1,"0, 1, 2, 3 → 4 tane."],
 ["q","−3x &gt; 9 ise aşağıdakilerden hangisi doğrudur?",["x &gt; −3","x &lt; −3","x &gt; 3","x &lt; 3"],1,"−3'e bölünce yön değişir: x &lt; −3."]
],
mutlak:[
 ["t","Uzaklık olarak mutlak değer","|x| sayının sıfıra olan uzaklığıdır. Uzaklık eksi olmaz."+ex("|5| = 5, |−5| = 5, |0| = 0")],
 ["t","İçi eksiyse",`Mutlak değerin içi negatifse işaretini değiştirip çıkar.`+ex(`|3 − 7| = |−4| = 4`)],
 ["t","Eşitsizlikte",`|x| &lt; 3 demek x'in sıfıra uzaklığı 3'ten az demektir: −3 &lt; x &lt; 3`+ex(`|x − 2| &lt; 3 → −3 &lt; x − 2 &lt; 3 → −1 &lt; x &lt; 5`)],
 ["t","Tam sayıları saymak",`|x − a| &lt; b ise 2b − 1 tane tam sayı vardır.<br>|x − a| ≤ b ise 2b + 1 tane.`+ex(`|x| ≤ 2 → −2, −1, 0, 1, 2 → 5 tane = 2 · 2 + 1`)],
 ["q","|−8| + |3| kaçtır?",["−5","5","11","−11"],2,"|−8| = 8, |3| = 3, toplam 11."],
 ["q","|x| &lt; 4 koşulunu sağlayan kaç tam sayı vardır?",["7","8","9","4"],0,"−3'ten 3'e kadar: 7 tane (2 · 4 − 1)."]
],
uslu:[
 ["t","Üs ne demek?",`2³ = 2 · 2 · 2 = 8. Alttaki <b>taban</b>, üstteki <b>üs</b>: tabanı kendisiyle kaç kez çarptığımızı söyler.`],
 ["t","Çarpma ve bölme",`Tabanlar aynıysa:<br>çarparken üsler <b>toplanır</b>: 2³ · 2⁴ = 2⁷<br>bölerken üsler <b>çıkarılır</b>: 2⁵ : 2² = 2³`],
 ["t","Üssün üssü ve sıfır",`(2³)² = 2⁶ (üsler çarpılır)<br>Sıfırdan farklı her sayının 0. kuvveti 1'dir: 7⁰ = 1`],
 ["t","Tabanları eşitle",`Farklı tabanları aynı tabana çevir: 4 = 2², 8 = 2³, 9 = 3², 27 = 3³`+ex(`4² · 8 = (2²)² · 2³ = 2⁴ · 2³ = 2⁷`)],
 ["t","Negatif sayılar",`(−2)² = 4 (çift üs → pozitif)<br>(−2)³ = −8 (tek üs → negatif)`+tip("−2² ile (−2)² farklıdır: −2² = −4.")],
 ["q","3² · 3³ kaçtır?",["3⁶","3⁵","9⁵","6⁵"],1,"Tabanlar aynı, üsler toplanır: 2 + 3 = 5."],
 ["q","8 = 2ˣ ise x kaçtır?",["2","4","3","8"],2,"2 · 2 · 2 = 8, yani 2³."]
],
koklu:[
 ["t","Karekök",`√9 = 3 çünkü 3 · 3 = 9. Karekök "hangi sayıyı kendisiyle çarparsam bu çıkar?" sorusunun cevabıdır.`],
 ["t","Tam kareler",`1, 4, 9, 16, 25, 36, 49, 64, 81, 100<br>Bunların kökleri tam sayıdır: √49 = 7`],
 ["t","Sadeleştirme",`Kökün içinden tam kare çarpanı dışarı çıkar.`+ex(`√12 = √(4 · 3) = 2√3<br>√50 = √(25 · 2) = 5√2`)],
 ["t","Toplama",`Sadece kökün içi aynı olanlar toplanır, tıpkı elma ile elmayı toplamak gibi.`+ex(`2√3 + 5√3 = 7√3`)+tip("√2 + √3 ≠ √5. İçleri farklıysa toplanmaz.")],
 ["t","Çarpma",`√a · √b = √(a · b)`+ex(`√2 · √8 = √16 = 4`)],
 ["q","√18 sadeleşince ne olur?",["2√3","3√2","9√2","6√3"],1,"18 = 9 · 2, √9 = 3, sonuç 3√2."],
 ["q","3√5 + 2√5 kaçtır?",["5√10","6√5","5√5","√25"],2,"İçleri aynı: 3 + 2 = 5, sonuç 5√5."]
],
carpan:[
 ["t","Çarpanlara ayırmak","12 = 3 · 4 yazmak gibi, ifadeleri de çarpım olarak yazabiliriz. Bu, uzun ifadeleri sadeleştirmeyi çok kolaylaştırır."],
 ["t","İki kare farkı",`<b>a² − b² = (a − b)(a + b)</b>`+ex(`x² − 9 = (x − 3)(x + 3)<br>51² − 49² = (51 − 49)(51 + 49) = 2 · 100 = 200`)],
 ["t","Tam kare",`<b>(a + b)² = a² + 2ab + b²</b><br><b>(a − b)² = a² − 2ab + b²</b>`+tip("(a + b)² ≠ a² + b². Ortadaki 2ab unutulmamalı.")],
 ["t","Üç terimli ifade",`x² + 5x + 6 ifadesinde çarpımı 6, toplamı 5 olan iki sayı ara: 2 ve 3.<br>x² + 5x + 6 = (x + 2)(x + 3)`],
 ["t","Sadeleştirme",`${f("x² − 4","x + 2")} = ${f("(x − 2)(x + 2)","x + 2")} = x − 2`],
 ["q","x² − 25 ifadesi neye eşittir?",["(x − 5)²","(x − 5)(x + 5)","(x + 5)²","x(x − 25)"],1,"İki kare farkı: x² − 5²."],
 ["q","x − y = 2 ve x + y = 7 ise x² − y² kaçtır?",["9","14","5","49"],1,"x² − y² = (x − y)(x + y) = 2 · 7 = 14."]
],
denklem:[
 ["t","Terazi gibi düşün","Denklem dengede bir terazidir. İki tarafa aynı şeyi yaparsan denge bozulmaz. Amaç x'i tek başına bırakmaktır."],
 ["t","Adım adım",`2x + 3 = 11<br>İki taraftan 3 çıkar: 2x = 8<br>İki tarafı 2'ye böl: <b>x = 4</b>`],
 ["t","Taraf değiştirme",`Bir terim eşittirin öbür tarafına geçerken işareti değişir.<br>+ olan − olur, − olan + olur.`+ex(`x − 5 = 2 → x = 2 + 5 = 7`)],
 ["t","Parantezli denklem",`3(x − 2) = x + 4<br>Parantezi aç: 3x − 6 = x + 4<br>x'leri sola, sayıları sağa: 3x − x = 4 + 6 → 2x = 10 → <b>x = 5</b>`],
 ["t","Kontrol et",`Bulduğun değeri yerine koy: 3(5 − 2) = 9 ve 5 + 4 = 9. İki taraf eşit, cevap doğru.`],
 ["q","3x − 4 = 11 ise x kaçtır?",["5","7","3","15"],0,"3x = 15, x = 5."],
 ["q","2(x + 1) = 10 ise x kaçtır?",["5","3","4","6"],2,"2x + 2 = 10, 2x = 8, x = 4."]
],
oran:[
 ["t","Oran","Bir sınıfta 2 kıza 3 erkek düşüyorsa kızların erkeklere oranı 2/3'tür. Oran, iki miktarı karşılaştırır."],
 ["t","k yöntemi",`${f("x",2)} = ${f("y",3)} ise x = 2k, y = 3k yaz. Sonra verilen bilgiyle k'yı bul.`+ex(`x + y = 20 → 2k + 3k = 5k = 20 → k = 4 → x = 8, y = 12`)],
 ["t","Doğru orantı",`Biri artarken öbürü de aynı oranda artar.`+ex(`3 kalem 15 TL ise 6 kalem 30 TL.`)],
 ["t","Ters orantı",`Biri artarken öbürü azalır.`+ex(`Bir işi 4 işçi 6 günde bitiriyorsa 8 işçi 3 günde bitirir. (4 · 6 = 8 · 3)`)],
 ["q",`${f("a",3)} = ${f("b",5)} ve a + b = 24 ise b kaçtır?`,["9","15","8","12"],1,"3k + 5k = 8k = 24, k = 3, b = 15."],
 ["q","2 kg elma 18 TL ise 5 kg elma kaç TL'dir?",["36","45","40","90"],1,"1 kg 9 TL, 5 kg 45 TL."]
],
kumeler:[
 ["t","Küme","Belli şeylerin oluşturduğu topluluktur. A = {1, 2, 3}. s(A) kümedeki eleman sayısıdır: s(A) = 3."],
 ["t","Birleşim ve kesişim",`<b>A ∪ B</b>: A'da ya da B'de olanların hepsi<br><b>A ∩ B</b>: hem A'da hem B'de olanlar`+ex(`A = {1, 2, 3}, B = {2, 3, 4}<br>A ∪ B = {1, 2, 3, 4}, A ∩ B = {2, 3}`)],
 ["t","Sayma formülü",`<b>s(A ∪ B) = s(A) + s(B) − s(A ∩ B)</b><br>Ortak olanlar iki kez sayılmasın diye bir kez çıkarılır.`+ex(`Sınıfta 20 kişi futbol, 15 kişi basketbol oynuyor, 5 kişi ikisini de oynuyor. En az birini oynayan: 20 + 15 − 5 = 30`)],
 ["t","Fark",`<b>A − B</b>: A'da olup B'de olmayanlar. s(A − B) = s(A) − s(A ∩ B)`],
 ["t","Alt küme sayısı",`n elemanlı kümenin 2ⁿ alt kümesi vardır.`+ex(`{a, b} → ∅, {a}, {b}, {a, b} → 4 = 2²`)],
 ["q","s(A) = 8, s(B) = 6, s(A ∩ B) = 3 ise s(A ∪ B) kaçtır?",["14","17","11","5"],2,"8 + 6 − 3 = 11."],
 ["q","3 elemanlı bir kümenin kaç alt kümesi vardır?",["6","8","3","9"],1,"2³ = 8."]
],
fonksiyon:[
 ["t","Fonksiyon bir makinedir","Makineye bir sayı atarsın, kurala göre işleyip başka bir sayı verir. f(x) = 2x + 1 makinesine 3 atarsan 2 · 3 + 1 = 7 çıkar: f(3) = 7."],
 ["t","Değer bulmak",`x gördüğün her yere sayıyı yaz.`+ex(`f(x) = x² − 1 → f(4) = 16 − 1 = 15`)],
 ["t","Bileşke",`(f∘g)(x) = f(g(x)): önce g makinesi çalışır, çıkan sonuç f'ye girer.`+ex(`f(x) = x + 1, g(x) = 2x → (f∘g)(3) = f(g(3)) = f(6) = 7`)],
 ["t","İki bilgiden kuralı bulmak",`f(x) = ax + b, f(1) = 5, f(3) = 9 ise:<br>a + b = 5 ve 3a + b = 9 → çıkar: 2a = 4 → a = 2, b = 3`],
 ["q","f(x) = 3x − 2 ise f(4) kaçtır?",["10","12","14","6"],0,"3 · 4 − 2 = 10."],
 ["q","f(x) = x + 2 ve g(x) = 3x ise f(g(1)) kaçtır?",["9","5","6","3"],1,"g(1) = 3, f(3) = 5."]
],
polinom:[
 ["t","Polinom","x'in kuvvetlerinden oluşan ifadedir: P(x) = 2x² + 3x − 1. Sayılara katsayı denir: 2, 3 ve −1."],
 ["t","Değer bulmak",`P(2) için x yerine 2 yaz: 2 · 4 + 3 · 2 − 1 = 13`],
 ["t","İki pratik bilgi",`<b>Katsayılar toplamı = P(1)</b><br><b>Sabit terim = P(0)</b>`+ex(`P(x) = 2x² + 3x − 1 → P(1) = 4, P(0) = −1`)],
 ["t","Kalan bulmak",`P(x)'in x − a ile bölümünden kalan <b>P(a)</b>'dır. Bölme yapmaya gerek yok.`+ex(`P(x) = x² + 1'in x − 2 ile bölümünden kalan: P(2) = 5`)],
 ["q","P(x) = x³ − 2x + 4 ise P(0) kaçtır?",["0","4","3","−2"],1,"x = 0 yazınca 4 kalır."],
 ["q","P(x) = x² + x + 1'in katsayılar toplamı kaçtır?",["1","2","3","0"],2,"P(1) = 1 + 1 + 1 = 3."]
],
ikinci:[
 ["t","x² olan denklem","x² − 5x + 6 = 0 gibi denklemlerin genellikle iki çözümü (kökü) vardır."],
 ["t","Çarpanlarla çözmek",`Çarpımı 6, toplamı −5 olan iki sayı: −2 ve −3<br>(x − 2)(x − 3) = 0 → x = 2 ya da x = 3`+tip("Çarpım sıfırsa çarpanlardan biri sıfırdır.")],
 ["t","Kökleri bulmadan",`ax² + bx + c = 0 için<br>Kökler toplamı: <b>−b/a</b><br>Kökler çarpımı: <b>c/a</b>`+ex(`x² − 5x + 6 = 0 → toplam 5, çarpım 6 (2 + 3 = 5, 2 · 3 = 6)`)],
 ["t","Kullanışlı formül",`x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂`+ex(`Toplam 5, çarpım 6 → 25 − 12 = 13 (4 + 9 = 13)`)],
 ["q","x² − 7x + 10 = 0 denkleminin kökleri hangileridir?",["2 ve 5","−2 ve −5","1 ve 10","3 ve 4"],0,"Çarpımı 10, toplamı 7: 2 ve 5."],
 ["q","x² + 4x − 3 = 0 denkleminin kökler çarpımı kaçtır?",["4","−4","3","−3"],3,"c/a = −3/1 = −3."]
],
p_sayi:[
 ["t","Problemi Türkçeden matematiğe çevir","Bilmediğin sayıya x de ve cümleyi parça parça yaz."],
 ["t","Sözlük",`"3 katı" → 3x<br>"5 fazlası" → + 5<br>"yarısı" → x/2<br>"4 eksiği" → − 4`+ex(`"Bir sayının 2 katının 3 fazlası 15'tir" → 2x + 3 = 15 → x = 6`)],
 ["t","Ardışık sayılar",`Ardışık üç sayı: x, x + 1, x + 2<br>Ardışık çift sayılar: x, x + 2, x + 4`+ex(`Ardışık üç sayının toplamı 30 → 3x + 3 = 30 → x = 9 → 9, 10, 11`)],
 ["q","Bir sayının 4 katının 2 eksiği 18'dir. Sayı kaçtır?",["4","5","6","20"],1,"4x − 2 = 18, 4x = 20, x = 5."],
 ["q","Ardışık iki sayının toplamı 25'tir. Büyük olan kaçtır?",["12","13","14","11"],1,"x + x + 1 = 25, x = 12, büyük olan 13."]
],
p_kesir:[
 ["t","Bütüne x de","Paranın, yolun ya da işin tamamına x de. Kesir kadarını almak çarpmak demektir: x'in 1/3'ü = x/3."],
 ["t","Kalan nasıl bulunur?",`x'in 1/4'ü harcanırsa ${f(3,4)}x kalır.<br>Kalanın 1/3'ü harcanırsa kalanın ${f(2,3)}'ü kalır: ${f(3,4)} · ${f(2,3)}x = ${f(1,2)}x`],
 ["t","Çözümlü örnek",`Paranın 1/3'ünü harcayan birinin 40 TL'si kalıyor. Kaç TL'si vardı?`+ex(`Kalan: ${f(2,3)}x = 40 → x = 40 · ${f(3,2)} = <b>60</b>`)],
 ["t","Kolay yol",`Paydalar 3 ise bütünü 3 eşit parça düşün: 1 parça harcandı, 2 parça 40 TL → 1 parça 20 TL → bütün 60 TL.`],
 ["q","Bir kitabın 1/4'ü okununca 60 sayfa kalıyor. Kitap kaç sayfadır?",["80","75","240","90"],0,"3/4x = 60, x = 80."],
 ["q","120 TL'nin 2/5'i kaç TL'dir?",["24","48","60","40"],1,"120 : 5 = 24, 24 · 2 = 48."]
],
p_yas:[
 ["t","İki altın kural","1) Yıllar geçince herkes aynı kadar yaşlanır.<br>2) İki kişinin yaş farkı hiç değişmez."],
 ["t","Tablo kur",`Şimdi ve sonra için iki satırlı tablo yap.`+ex(`Baba 40, oğul 10 yaşında. Kaç yıl sonra baba oğlunun 2 katı olur?<br>x yıl sonra: 40 + x = 2(10 + x) → 40 + x = 20 + 2x → <b>x = 20</b>`)],
 ["t","Kontrol",`20 yıl sonra baba 60, oğul 30. 60 = 2 · 30. Doğru.`],
 ["q","Ali 8, ablası 14 yaşındadır. 10 yıl sonra yaşları farkı kaç olur?",["16","6","4","24"],1,"Yaş farkı değişmez: 14 − 8 = 6."],
 ["q","Annenin yaşı kızının 3 katıdır. Kız 9 yaşındaysa anne kaç yaşındadır?",["12","27","18","30"],1,"3 · 9 = 27."]
],
p_isci:[
 ["t","Bir günde ne kadar?","Bir işi 6 günde bitiren kişi bir günde işin 1/6'sını yapar. İşçi problemlerinin anahtarı budur."],
 ["t","Birlikte çalışma",`Bir günde yaptıklarını topla.`+ex(`A 6 günde, B 3 günde bitiriyor.<br>Bir günde: ${f(1,6)} + ${f(1,3)} = ${f(1,6)} + ${f(2,6)} = ${f(3,6)} = ${f(1,2)}<br>Günde işin yarısı → iş <b>2 günde</b> biter.`)],
 ["t","Kısa formül",`İki kişi için birlikte süre = ${f("a · b","a + b")}`+ex(`${f("6 · 3","6 + 3")} = ${f(18,9)} = 2 gün`)],
 ["q","Bir işi A 4 günde, B 4 günde bitiriyor. Birlikte kaç günde bitirirler?",["8","4","2","1"],2,"Günde 1/4 + 1/4 = 1/2, iş 2 günde biter."],
 ["q","Bir işi 10 günde bitiren kişi 2 günde işin ne kadarını yapar?",[f(1,10),f(1,5),f(1,2),f(2,5)],1,"Günde 1/10, 2 günde 2/10 = 1/5."]
],
p_yuzde:[
 ["t","Yüzde ne demek?","%20 = yüzde 20 = her 100'de 20 = 20/100."],
 ["t","Yüzdesini bulmak",`x'in %a'sı = x · ${f("a",100)}`+ex(`200'ün %15'i = 200 · ${f(15,100)} = 30`)],
 ["t","Zam ve indirim",`%20 zam: fiyat · ${f(120,100)}<br>%20 indirim: fiyat · ${f(80,100)}`+ex(`100 TL'ye %20 zam → 120 TL`)],
 ["t","Tuzak",`%20 zam ve ardından %20 indirim fiyatı eski haline getirmez.`+ex(`100 → %20 zam → 120 → %20 indirim → 96`)+tip("İkinci yüzde yeni fiyat üzerinden hesaplanır.")],
 ["q","300'ün %30'u kaçtır?",["30","90","100","9"],1,"300 · 30/100 = 90."],
 ["q","50 TL'lik ürüne %10 indirim yapılırsa yeni fiyatı kaç TL olur?",["40","45","5","55"],1,"50'nin %10'u 5, 50 − 5 = 45."]
],
p_kar:[
 ["t","Kâr ve zarar","Bir şeyi kaça aldıysan o <b>maliyet</b>tir. Kaça sattıysan <b>satış fiyatı</b>dır. Satış − maliyet = kâr (eksi çıkarsa zarar)."],
 ["t","Yüzde kâr",`Kâr yüzdesi <b>maliyet</b> üzerinden hesaplanır.`+ex(`80 TL'ye alınıp %25 kârla satılan ürün: 80 · ${f(125,100)} = 100 TL`)],
 ["t","Maliyeti bulmak",`%25 kârla 100 TL'ye satılıyorsa: maliyet · ${f(125,100)} = 100 → maliyet = 80 TL`+tip("100'ün %25'ini çıkarmak (75) yanlış olur, çünkü yüzde maliyet üzerinden alınır.")],
 ["q","60 TL'ye alınan ürün %50 kârla kaça satılır?",["80","90","110","30"],1,"60'ın %50'si 30, 60 + 30 = 90."],
 ["q","Bir ürün 40 TL'ye alınıp 30 TL'ye satılıyor. Zarar yüzde kaçtır?",["%10","%25","%30","%33"],1,"Zarar 10 TL, 10/40 = %25."]
],
p_karisim:[
 ["t","Karışım","Tuzlu suda iki şey vardır: tuz ve su. Tuz oranı = tuz / karışımın tamamı."],
 ["t","Tuzu hesapla",`%20'lik 100 gram tuzlu suda 100 · ${f(20,100)} = 20 gram tuz vardır.`],
 ["t","Su eklenince",`Tuz değişmez, karışım büyür.`+ex(`20 gram tuz, 100 grama 100 gram su eklendi → 200 gram<br>Yeni oran: ${f(20,200)} = %10`)],
 ["t","Su buharlaşınca",`Tuz yine değişmez, karışım küçülür, oran artar.`],
 ["q","%30'luk 200 gram tuzlu suda kaç gram tuz vardır?",["30","60","20","170"],1,"200 · 30/100 = 60."],
 ["q","10 gram tuz ve 40 gram sudan oluşan karışımın tuz oranı yüzde kaçtır?",["%25","%20","%10","%40"],1,"Toplam 50 gram, 10/50 = %20."]
],
p_hareket:[
 ["t","Ana formül",`<b>Yol = Hız · Zaman</b>`+ex(`Saatte 60 km giden araba 3 saatte 180 km gider.`)],
 ["t","Birbirine doğru",`Hızlar toplanır, çünkü ikisi de aradaki yolu kapatır.`+ex(`Aralarında 300 km var, hızlar 70 ve 80. 300 : (70 + 80) = <b>2 saat</b> sonra karşılaşırlar.`)],
 ["t","Aynı yönde",`Hızlar çıkarılır, çünkü arkadaki saatte sadece hız farkı kadar yaklaşır.`+ex(`Önde 30 km fark, hızlar 90 ve 60. 30 : (90 − 60) = <b>1 saat</b> sonra yetişir.`)],
 ["q","Saatte 50 km hızla giden bir araç 4 saatte kaç km gider?",["54","200","12,5","150"],1,"50 · 4 = 200."],
 ["q","Aralarında 120 km olan iki kişi saatte 20 ve 40 km hızla birbirine doğru gidiyor. Kaç saat sonra karşılaşırlar?",["6","3","2","4"],2,"120 : (20 + 40) = 2."]
],
perm:[
 ["t","Kaç farklı şekilde?","Sayma sorularının çoğu bu soruyu sorar. Her adımdaki seçenek sayılarını çarparız."],
 ["t","Çarpma ilkesi",`3 tişört ve 2 pantolonun var. Kaç farklı kombin yaparsın?<br>3 · 2 = 6`],
 ["t","Sıralama ve faktöriyel",`3 kişi yan yana kaç şekilde dizilir? İlk sıraya 3, ikinciye 2, üçüncüye 1 kişi → 3 · 2 · 1 = 6<br>Bu çarpıma <b>3!</b> (3 faktöriyel) denir.`+ex(`4! = 24, 5! = 120`)],
 ["t","Yan yana olmalılar",`İki kişiyi tek kişi gibi bağla, sonra kendi aralarında yer değiştirmelerini (2!) ekle.`+ex(`4 kişi, Ali ile Ayşe yan yana: 3! · 2! = 6 · 2 = 12`)],
 ["q","5 kişi bir sıraya kaç farklı şekilde dizilir?",["25","60","120","5"],2,"5! = 120."],
 ["q","4 gömlek ve 3 kravattan kaç farklı ikili seçilir?",["7","12","24","1"],1,"4 · 3 = 12."]
],
komb:[
 ["t","Sıra önemli değilse","Bir takımdan 2 kişi seçerken Ali-Veli ile Veli-Ali aynı seçimdir. Buna <b>kombinasyon</b> denir."],
 ["t","Formül",`C(n, r) = n kişiden r kişi seçme sayısı`+ex(`C(5, 2) = ${f("5 · 4","2 · 1")} = 10`)+tip("Üstte n'den başlayıp r tane sayı çarp, altta r!'e böl.")],
 ["t","Kısa bilgiler",`C(n, 1) = n<br>C(n, n) = 1<br>C(n, r) = C(n, n − r): 10 kişiden 8'ini seçmek, 2'sini dışarıda bırakmakla aynıdır.`],
 ["t","Farklı gruplardan",`3 kız ve 4 erkekten 1 kız 2 erkek seç: C(3, 1) · C(4, 2) = 3 · 6 = 18`],
 ["q","6 kişiden 2 kişi kaç farklı şekilde seçilir?",["12","30","15","36"],2,"6 · 5 / 2 = 15."],
 ["q","C(7, 1) kaçtır?",["1","7","6","49"],1,"7 kişiden 1 kişi 7 şekilde seçilir."]
],
olasilik:[
 ["t","Olasılık","Bir şeyin olma şansıdır. 0 ile 1 arasında bir sayıdır. 0 imkânsız, 1 kesin demektir."],
 ["t","Formül",`<b>Olasılık = ${f("istenen durum sayısı","tüm durumların sayısı")}</b>`+ex(`Zar atınca 4 gelme olasılığı ${f(1,6)}<br>Çift gelme olasılığı ${f(3,6)} = ${f(1,2)} (2, 4, 6)`)],
 ["t","Art arda olaylar",`Olasılıklar çarpılır.`+ex(`Bir para iki kez atılırsa ikisinin de yazı gelmesi ${f(1,2)} · ${f(1,2)} = ${f(1,4)}`)],
 ["t","Geri koymadan",`Torbadan top çekip geri koymazsan ikinci çekilişte toplam azalır.`+ex(`3 kırmızı, 2 mavi. İki kırmızı çekme: ${f(3,5)} · ${f(2,4)} = ${f(6,20)} = ${f(3,10)}`)],
 ["q","Bir zar atılıyor. 5'ten büyük gelme olasılığı kaçtır?",[f(1,6),f(5,6),f(1,3),f(1,2)],0,"Sadece 6 → 1/6."],
 ["q","Torbada 4 kırmızı, 6 mavi top var. Çekilen topun kırmızı olma olasılığı kaçtır?",[f(4,6),f(2,5),f(1,4),f(3,5)],1,"4/10 = 2/5."]
],
istatistik:[
 ["t","Veriyi tek sayıyla anlatmak","Bir sınıfın notlarını tek bakışta anlamak için ortalama, medyan ve mod kullanılır."],
 ["t","Aritmetik ortalama",`Hepsini topla, kaç tane olduğuna böl.`+ex(`4, 6, 8 → ${f("4 + 6 + 8",3)} = 6`)],
 ["t","Medyan",`Küçükten büyüğe sırala, tam ortadakini al.`+ex(`7, 2, 5 → 2, 5, 7 → medyan 5`)+`Sayı çiftse ortadaki ikisinin ortalamasını al.`+ex(`2, 4, 6, 8 → (4 + 6) : 2 = 5`)],
 ["t","Mod ve açıklık",`<b>Mod:</b> en çok tekrar eden<br><b>Açıklık:</b> en büyük − en küçük`+ex(`3, 5, 5, 9 → mod 5, açıklık 9 − 3 = 6`)],
 ["q","2, 4, 9 verilerinin ortalaması kaçtır?",["4","5","15","3"],1,"2 + 4 + 9 = 15, 15 : 3 = 5."],
 ["q","8, 1, 6, 3, 2 verilerinin medyanı kaçtır?",["6","3","4","2"],1,"Sırala: 1, 2, 3, 6, 8. Ortadaki 3."]
],
aci:[
 ["t","Üçgenin açıları","Her üçgenin üç iç açısının toplamı <b>180°</b>dir. Bu kural hiç değişmez."],
 ["t","Eksik açıyı bulmak",`İki açı 70° ve 50° ise üçüncü: 180 − 70 − 50 = <b>60°</b>`],
 ["t","x'li açılar",`Açılar 2x, 3x, 4x ise 9x = 180, x = 20. Açılar 40°, 60°, 80°.`],
 ["t","Dış açı",`Bir dış açı, yanında olmayan iki iç açının toplamına eşittir.`+ex(`İç açılar 50° ve 60° ise üçüncü köşedeki dış açı 110°`)],
 ["t","Özel üçgenler",`Eşkenar üçgen: hepsi 60°<br>İkizkenar üçgen: taban açıları eşit<br>Dik üçgen: bir açı 90°`],
 ["q","Bir üçgenin iki açısı 45° ve 75° ise üçüncü açı kaç derecedir?",["70","60","50","80"],1,"180 − 45 − 75 = 60."],
 ["q","Açıları x, x ve 2x olan üçgende x kaçtır?",["45","60","30","90"],0,"4x = 180, x = 45."]
],
pisagor:[
 ["t","Dik üçgen","Bir açısı 90° olan üçgendir. 90°'nin karşısındaki en uzun kenara <b>hipotenüs</b> denir."],
 ["t","Pisagor",`<b>a² + b² = c²</b> (c hipotenüs)`+ex(`Dik kenarlar 3 ve 4 → 9 + 16 = 25 → hipotenüs 5`)],
 ["t","Ezberle, zaman kazan",`3-4-5, 5-12-13, 8-15-17, 7-24-25<br>ve katları: 6-8-10, 9-12-15…`],
 ["t","Dik kenarı bulmak",`Hipotenüs 13, bir kenar 5 → diğer kenar² = 169 − 25 = 144 → 12`],
 ["q","Dik kenarları 6 ve 8 olan üçgenin hipotenüsü kaçtır?",["14","10","12","48"],1,"36 + 64 = 100, √100 = 10."],
 ["q","Hipotenüsü 17, bir dik kenarı 8 olan üçgenin diğer dik kenarı kaçtır?",["9","15","25","12"],1,"289 − 64 = 225, √225 = 15."]
],
ucgenalan:[
 ["t","Alan","Bir şeklin kapladığı yerdir. cm² ile ölçülür."],
 ["t","Üçgenin alanı",`<b>Alan = ${f("taban · yükseklik",2)}</b>`+ex(`Taban 10, yükseklik 6 → ${f("10 · 6",2)} = 30`)],
 ["t","Yükseklik nedir?",`Karşı köşeden tabana <b>dik</b> inen çizgidir. Yan kenar yükseklik değildir (dik üçgen hariç).`],
 ["t","Dik üçgende",`Dik kenarlardan biri taban, öbürü yükseklik olur.`+ex(`Dik kenarlar 6 ve 8 → alan 24`)],
 ["t","Eşkenar üçgen",`Kenar a ise alan ${f("a²√3",4)}`+ex(`a = 4 → ${f("16√3",4)} = 4√3`)],
 ["q","Tabanı 12, yüksekliği 5 olan üçgenin alanı kaçtır?",["60","30","17","24"],1,"12 · 5 / 2 = 30."],
 ["q","Dik kenarları 5 ve 4 olan dik üçgenin alanı kaçtır?",["20","9","10","40"],2,"5 · 4 / 2 = 10."]
],
dortgen:[
 ["t","Dikdörtgen",`Alan = uzun kenar · kısa kenar<br>Çevre = 2 · (uzun + kısa)`+ex(`5 ve 3 → alan 15, çevre 16`)],
 ["t","Kare",`Bütün kenarları eşit dikdörtgen.<br>Alan = a², çevre = 4a, köşegen = a√2`],
 ["t","Paralelkenar",`Alan = taban · yükseklik`+tip("Eğik kenar yükseklik değildir; tabana dik olan uzunluk kullanılır.")],
 ["t","Yamuk",`Alan = ${f("alt taban + üst taban",2)} · yükseklik`+ex(`Tabanlar 6 ve 4, yükseklik 3 → 5 · 3 = 15`)],
 ["q","Kenarları 7 ve 4 olan dikdörtgenin çevresi kaçtır?",["28","11","22","14"],2,"2 · (7 + 4) = 22."],
 ["q","Çevresi 20 olan karenin alanı kaçtır?",["20","25","16","100"],1,"Kenar 5, alan 25."]
],
cember:[
 ["t","Çember ve daire","Çember yuvarlak çizgidir, daire bu çizginin içi de dahil bütün yüzeydir. Merkezden çembere uzaklık <b>yarıçap (r)</b>dır."],
 ["t","Çevre",`<b>Çevre = 2πr</b>. TYT'de çoğu zaman π = 3 alınır.`+ex(`r = 5 → 2 · 3 · 5 = 30`)],
 ["t","Alan",`<b>Alan = πr²</b>`+ex(`r = 4 → 3 · 16 = 48`)],
 ["t","Parçalar",`Yarım dairenin alanı tamamın yarısı, çeyrek dairenin alanı dörtte biridir.`],
 ["q","Yarıçapı 2 olan dairenin alanı kaçtır? (π = 3)",["6","12","36","24"],1,"3 · 2² = 12."],
 ["q","Çevresi 18 olan çemberin yarıçapı kaçtır? (π = 3)",["3","6","9","2"],0,"2 · 3 · r = 18, r = 3."]
],
kati:[
 ["t","Hacim ve yüzey","<b>Hacim:</b> içine ne kadar şey sığar (cm³).<br><b>Yüzey alanı:</b> dışını kaplamak için ne kadar kâğıt gerekir (cm²)."],
 ["t","Dikdörtgenler prizması",`Kutu şekli. Kenarlar a, b, c ise<br>Hacim = a · b · c<br>Yüzey alanı = 2(ab + bc + ac)`+ex(`2, 3, 4 → hacim 24, yüzey 2(6 + 12 + 8) = 52`)],
 ["t","Küp",`Bütün kenarları eşit kutu.<br>Hacim = a³, yüzey alanı = 6a²`+ex(`a = 3 → hacim 27, yüzey 54`)],
 ["t","Silindir",`Hacim = πr² · h (taban alanı · yükseklik)`],
 ["q","Kenarları 2, 5 ve 3 olan kutunun hacmi kaçtır?",["10","30","15","62"],1,"2 · 5 · 3 = 30."],
 ["q","Kenarı 2 olan küpün yüzey alanı kaçtır?",["8","12","24","16"],2,"6 · 2² = 24."]
],
analitik:[
 ["t","Koordinat düzlemi","Bir nokta iki sayıyla yazılır: A(3, 2). İlk sayı yatayda (x), ikinci düşeyde (y) kaç birim gidileceğidir."],
 ["t","Eğim",`Doğrunun ne kadar dik olduğunu gösterir.<br><b>Eğim = ${f("y farkı","x farkı")}</b>`+ex(`A(1, 2), B(3, 6) → ${f("6 − 2","3 − 1")} = ${f(4,2)} = 2`)],
 ["t","İki nokta arası uzaklık",`Pisagor'dan gelir: x farkı ve y farkı dik kenarlar gibi düşünülür.`+ex(`A(0, 0), B(3, 4) → √(9 + 16) = 5`)],
 ["t","Orta nokta",`x'lerin ortalaması ve y'lerin ortalaması`+ex(`A(2, 4), B(6, 8) → (4, 6)`)],
 ["q","A(1, 1) ve B(3, 5) noktalarından geçen doğrunun eğimi kaçtır?",["4","2",f(1,2),"3"],1,"(5 − 1)/(3 − 1) = 4/2 = 2."],
 ["q","A(0, 0) ile B(6, 8) arasındaki uzaklık kaçtır?",["14","10","48","12"],1,"√(36 + 64) = √100 = 10."]
]
};})();

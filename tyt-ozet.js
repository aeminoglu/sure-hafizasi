/* TYT Matematik — kısa konu özetleri */
"use strict";
const OZET={
temel:`<p><b>İşlem önceliği:</b> önce parantez, sonra üs ve kök, sonra çarpma ve bölme (soldan sağa), en son toplama ve çıkarma (soldan sağa).</p>
<p><b>Sayı kümeleri:</b> doğal sayılar N = {0, 1, 2, …}, tam sayılar Z, rasyonel sayılar Q. Sıfır çifttir; 0 pozitif de negatif de değildir.</p>
<p><b>Tek ve çift:</b> çift ± çift = çift, tek ± tek = çift, tek · tek = tek; çarpanlardan biri çiftse çarpım çifttir.</p>
<p><b>Örnek:</b> 20 − 3 · (5 − 1) : 2 = 20 − 12 : 2 = 20 − 6 = 14</p>`,
basamak:`<p>İki basamaklı AB sayısı: <b>AB = 10A + B</b>. Üç basamaklı ABC = 100A + 10B + C.</p>
<p><b>AB + BA = 11(A + B)</b>, <b>AB − BA = 9(A − B)</b>.</p>
<p>Rakamlar 0–9 arasındadır; sayının ilk rakamı 0 olamaz.</p>
<p><b>Örnek:</b> AB + BA = 77 ise A + B = 7.</p>`,
bolunebilme:`<p><b>2:</b> son rakam çift. <b>3:</b> rakamlar toplamı 3'ün katı. <b>4:</b> son iki basamak 4'ün katı. <b>5:</b> son rakam 0 ya da 5.</p>
<p><b>9:</b> rakamlar toplamı 9'un katı. <b>10:</b> son rakam 0. <b>11:</b> sağdan başlayarak rakamlar +, −, +, … işaretiyle toplanınca 11'in katı.</p>
<p>Bileşik sayılar için aralarında asal çarpanlara bakılır: 12 = 3 · 4, 15 = 3 · 5, 18 = 2 · 9, 36 = 4 · 9, 45 = 5 · 9.</p>`,
bolme:`<p><b>Bölünen = Bölen · Bölüm + Kalan</b> ve 0 ≤ kalan &lt; bölen.</p>
<p>x'in m ile bölümünden kalan r ise x = mk + r yazılır. Böylece ax + b'nin m ile bölümünden kalan, ar + b'nin m ile bölümünden kalana eşittir.</p>
<p><b>Örnek:</b> x'in 7 ile bölümünden kalan 3 ise 2x + 5 → 2 · 3 + 5 = 11, 11'in 7 ile bölümünden kalan 4.</p>`,
ebob:`<p><b>EBOB:</b> sayıların ortak bölenlerinin en büyüğü. <b>EKOK:</b> ortak katlarının en küçüğü.</p>
<p>İki sayı için <b>EBOB · EKOK = a · b</b>. Aralarında asal sayıların EBOB'u 1'dir.</p>
<p><b>İpucu:</b> "en büyük parça, en az sayıda bidon, eşit aralıkla ağaç" gibi sorularda EBOB; "birlikte ilk ne zaman, en az kaç tane" gibi sorularda EKOK kullanılır.</p>`,
rasyonel:`<p>Toplama ve çıkarmada paydalar eşitlenir: a/b + c/d = (ad + bc)/bd.</p>
<p>Çarpmada pay payla, payda paydayla çarpılır. Bölmede ikinci kesir ters çevrilip çarpılır.</p>
<p><b>Sık hata:</b> a/b + c/d ≠ (a + c)/(b + d).</p>`,
ondalik:`<p>Ondalık sayılar kesre çevrilebilir: 0,25 = 25/100 = 1/4.</p>
<p>Bölmede bölen ve bölünen aynı sayıyla (10, 100, …) çarpılarak virgül atılır: 0,12 : 0,04 = 12 : 4 = 3.</p>
<p>Toplama ve çıkarmada virgüller alt alta getirilir.</p>`,
esitsizlik:`<p>Eşitsizliğin her iki tarafı negatif bir sayıyla çarpılır ya da bölünürse yön değişir.</p>
<p>a &lt; x &lt; b ve c &lt; y &lt; d ise x + y için alt ve üst sınırlar toplanır; x − y için x'in sınırlarından y'nin ters sınırları çıkarılır.</p>
<p>Tam sayı sorularında uç değerler alınmaz (açık aralık): −2 &lt; x &lt; 3 ise x ∈ {−1, 0, 1, 2}.</p>`,
mutlak:`<p>|x| bir sayının sıfıra uzaklığıdır, hiçbir zaman negatif değildir.</p>
<p><b>|x − a| &lt; b</b> ⇔ a − b &lt; x &lt; a + b. <b>|x − a| &gt; b</b> ⇔ x &lt; a − b ya da x &gt; a + b.</p>
<p>|x − a| &lt; b'yi sağlayan tam sayı sayısı 2b − 1, |x − a| ≤ b için 2b + 1'dir.</p>`,
uslu:`<p>aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1 (a ≠ 0), a⁻ⁿ = 1/aⁿ.</p>
<p>Tabanlar eşitlenerek çözülür: 4 = 2², 8 = 2³, 16 = 2⁴, 9 = 3², 27 = 3³, 81 = 3⁴.</p>
<p>Negatif sayının çift kuvveti pozitif, tek kuvveti negatiftir.</p>`,
koklu:`<p>√(a·b) = √a · √b, √(a²b) = a√b (a ≥ 0).</p>
<p>Yalnızca kök içleri aynı olan terimler toplanır: 2√3 + 5√3 = 7√3; ama √2 + √3 ≠ √5.</p>
<p>Sadeleştirme için kök içindeki en büyük tam kare çarpan bulunur: √72 = √(36 · 2) = 6√2.</p>`,
carpan:`<p><b>İki kare farkı:</b> a² − b² = (a − b)(a + b)</p>
<p><b>Tam kare:</b> (a ± b)² = a² ± 2ab + b²</p>
<p>x + 1/x = k ise x² + 1/x² = k² − 2.</p>
<p>x² + bx + c ifadesi, çarpımı c ve toplamı b olan iki sayıyla (x + m)(x + n) biçiminde ayrılır.</p>`,
denklem:`<p>Parantezler açılır, x'li terimler bir tarafa, sabitler diğer tarafa toplanır, sonra x'in katsayısına bölünür.</p>
<p>Bir terim eşitliğin diğer tarafına geçerken işareti değişir.</p>
<p><b>Kontrol:</b> bulunan değer denklemde yerine yazılarak doğrulanabilir.</p>`,
oran:`<p>x/a = y/b = z/c = k ise x = ak, y = bk, z = ck yazılır ve verilen toplam ya da fark kullanılarak k bulunur.</p>
<p><b>Doğru orantı:</b> biri artarken diğeri aynı oranda artar (x/y sabit). <b>Ters orantı:</b> biri artarken diğeri azalır (x · y sabit).</p>`,
kumeler:`<p>s(A ∪ B) = s(A) + s(B) − s(A ∩ B)</p>
<p>s(A − B) = s(A) − s(A ∩ B)</p>
<p>n elemanlı kümenin alt küme sayısı 2ⁿ, öz alt küme sayısı 2ⁿ − 1; r elemanlı alt küme sayısı C(n, r).</p>`,
fonksiyon:`<p>f(x) = ax + b doğrusal fonksiyonunda iki değer verilirse a ve b iki denklemle bulunur.</p>
<p><b>Bileşke:</b> (f∘g)(x) = f(g(x)); önce içteki g hesaplanır, sonuç f'ye verilir. Genellikle f∘g ≠ g∘f.</p>
<p><b>Ters fonksiyon:</b> f(x) = ax + b ise f⁻¹(x) = (x − b)/a.</p>`,
polinom:`<p>P(x)'in <b>katsayılar toplamı P(1)</b>, <b>sabit terimi P(0)</b>'dır.</p>
<p><b>Kalan teoremi:</b> P(x)'in x − a ile bölümünden kalan P(a)'dır.</p>
<p>P(x + 1)'in sabit terimi P(1), katsayılar toplamı P(2)'dir.</p>`,
ikinci:`<p>ax² + bx + c = 0 denkleminde kökler toplamı <b>x₁ + x₂ = −b/a</b>, kökler çarpımı <b>x₁ · x₂ = c/a</b>.</p>
<p>x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ ve 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂).</p>
<p>Diskriminant Δ = b² − 4ac: Δ &gt; 0 iki farklı kök, Δ = 0 çakışık kök, Δ &lt; 0 reel kök yok.</p>`,
p_sayi:`<p>Bilinmeyen sayıya x denir ve cümle parça parça denkleme çevrilir: "3 katının 5 fazlası" = 3x + 5, "yarısının 4 eksiği" = x/2 − 4.</p>
<p>"Ardışık sayılar" x, x + 1, x + 2; "ardışık çift sayılar" x, x + 2, x + 4 diye alınır.</p>`,
p_kesir:`<p>Tümüne x denir. "Kalanın" sözü geçiyorsa her adımda kalan miktar üzerinden işlem yapılır.</p>
<p>x'in 1/3'ü harcanırsa 2/3x kalır; kalanın 2/5'i harcanırsa 2/3x · 3/5 = 2/5x kalır.</p>
<p>İpucu: x'i paydaların EKOK'u kadar parça diye düşünmek hesabı kolaylaştırır.</p>`,
p_yas:`<p>Şimdiki yaşlar x ile yazılır. n yıl sonra herkesin yaşı n artar, n yıl önce n azalır.</p>
<p>İki kişinin yaş farkı hiç değişmez. k kişinin yaşları toplamı n yıl sonra k · n artar.</p>`,
p_isci:`<p>Bir işi a günde bitiren kişi bir günde işin 1/a'sını yapar.</p>
<p>Birlikte çalışıldığında günlük işler toplanır: 1/a + 1/b = 1/t, t birlikte bitirme süresidir.</p>
<p>Havuz problemlerinde dolduran musluk +, boşaltan musluk − alınır.</p>`,
p_yuzde:`<p>x'in %a'sı = x · a/100. %a zam: x · (100 + a)/100; %a indirim: x · (100 − a)/100.</p>
<p>Ardışık zam ve indirimde her yüzde yeni fiyata uygulanır; %20 zam ve %20 indirim fiyatı eski haline getirmez.</p>`,
p_kar:`<p><b>Kâr = Satış − Maliyet.</b> Kâr ve zarar yüzdesi, aksi söylenmedikçe maliyet üzerinden hesaplanır.</p>
<p>%a kârla satış fiyatı = maliyet · (100 + a)/100; %a zararla satış fiyatı = maliyet · (100 − a)/100.</p>`,
p_karisim:`<p>Tuz (ya da şeker, alkol) miktarı = karışım miktarı · oran.</p>
<p>Saf su eklenince tuz miktarı değişmez, karışım büyür; su buharlaşınca tuz aynı kalır, karışım küçülür.</p>
<p>İki karışım birleşirse tuz miktarları toplanır, karışım miktarları toplanır, sonra yeni oran bulunur.</p>`,
p_hareket:`<p><b>Yol = Hız · Zaman.</b></p>
<p>Birbirine doğru giden iki araç: karşılaşma süresi = aradaki yol / (v₁ + v₂).</p>
<p>Aynı yönde giden araçlar: yetişme süresi = aradaki yol / (v₁ − v₂).</p>`,
perm:`<p>n farklı nesne n! farklı biçimde sıralanır. n nesneden r tanesi sıralanırsa P(n, r) = n!/(n − r)!.</p>
<p>Yan yana olması istenenler tek nesne gibi düşünülür, sonra kendi aralarındaki sıralamayla çarpılır.</p>
<p>Tekrarlı harfler: kelimenin harf sayısının faktöriyeli, tekrar eden harflerin faktöriyellerine bölünür.</p>`,
komb:`<p>Sıranın önemli olmadığı seçimlerde C(n, r) = n!/(r!(n − r)!).</p>
<p>C(n, 0) = C(n, n) = 1, C(n, 1) = n, C(n, r) = C(n, n − r).</p>
<p>Farklı gruplardan seçimlerde her grubun seçim sayıları çarpılır.</p>`,
olasilik:`<p><b>Olasılık = istenen durum sayısı / tüm durumların sayısı</b>; değer 0 ile 1 arasındadır.</p>
<p>Art arda olaylarda olasılıklar çarpılır. Geri koymadan çekilişte ikinci çekilişte toplam azalır.</p>
<p>İki zar atılınca 36 durum vardır; tek zarda 6.</p>`,
istatistik:`<p><b>Aritmetik ortalama:</b> toplam / veri sayısı. <b>Medyan:</b> sıralanmış verilerde ortadaki değer (çift sayıda veride ortadaki iki değerin ortalaması).</p>
<p><b>Mod (tepe değer):</b> en çok tekrar eden değer. <b>Açıklık:</b> en büyük − en küçük.</p>`,
aci:`<p>Üçgenin iç açıları toplamı 180°, dış açılar toplamı 360°.</p>
<p>Bir dış açı kendisine komşu olmayan iki iç açının toplamına eşittir.</p>
<p>Büyük açı karşısında büyük kenar bulunur. İkizkenar üçgende taban açıları eşittir.</p>`,
pisagor:`<p>Dik üçgende <b>a² + b² = c²</b> (c hipotenüs).</p>
<p>Sık kullanılan üçlüler: 3-4-5, 5-12-13, 8-15-17, 7-24-25 ve katları (6-8-10, 9-12-15).</p>
<p>Dik üçgenin alanı dik kenarların çarpımının yarısıdır.</p>`,
ucgenalan:`<p>Alan = taban · yükseklik / 2. Yükseklik tabana dik çizilen uzunluktur.</p>
<p>Eşkenar üçgenin alanı a²√3/4, yüksekliği a√3/2.</p>
<p>Yükseklikleri eşit üçgenlerin alanları tabanlarıyla orantılıdır.</p>`,
dortgen:`<p><b>Dikdörtgen:</b> alan a · b, çevre 2(a + b). <b>Kare:</b> alan a², köşegen a√2.</p>
<p><b>Paralelkenar:</b> alan taban · o tabana ait yükseklik. <b>Yamuk:</b> alan (alt + üst taban)/2 · yükseklik.</p>
<p><b>Eşkenar dörtgen:</b> alan köşegenlerin çarpımının yarısı.</p>`,
cember:`<p>Çevre 2πr, alan πr². TYT'de genellikle π = 3 alınır.</p>
<p>Daire diliminin alanı πr² · α/360, yay uzunluğu 2πr · α/360.</p>
<p>Çapı gören çevre açı 90°'dir.</p>`,
kati:`<p><b>Dikdörtgenler prizması:</b> hacim abc, yüzey alanı 2(ab + bc + ac).</p>
<p><b>Küp:</b> hacim a³, yüzey alanı 6a², cisim köşegeni a√3.</p>
<p><b>Silindir:</b> hacim πr²h, yanal alan 2πrh.</p>`,
analitik:`<p>A(x₁, y₁) ve B(x₂, y₂) için <b>eğim m = (y₂ − y₁)/(x₂ − x₁)</b>.</p>
<p>Uzaklık |AB| = √((x₂ − x₁)² + (y₂ − y₁)²). Orta nokta ((x₁ + x₂)/2, (y₁ + y₂)/2).</p>
<p>Paralel doğruların eğimleri eşit, dik doğruların eğimleri çarpımı −1'dir.</p>`
};

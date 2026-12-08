## 1. İki istiqaməti eyni vaxtda təsvir etmək

Üfüqə müəyyən bucaq altında hərəkətə başlayan cismin trayektoriyası həm üfüqi, həm şaquli mövqeyin dəyişməsindən yaranır. Bu mürəkkəb görünən hərəkəti iki birölçülü məsələyə ayırırıq. Hər iki istiqamət üçün **eyni zaman t** işlədilir. Başlanğıcı atılma nöqtəsində, x oxunu üfüqi, y oxunu yuxarı seçirik.

Bu dərsdə hava müqaviməti və külək nəzərə alınmır, Yer səthi düz, cazibə təcili sabit sayılır. Cisim maddi nöqtədir. Hesablamalar ideal tədris modelidir; real topun fırlanması və hava ilə qarşılıqlı təsiri nəticəni dəyişə bilər.

## 2. Sürəti komponentlərə ayırmaq

Başlanğıc sürətin modulu v₀, üfüqlə bucağı θ olduqda **vₓ₀ = v₀ cos θ**, **vᵧ₀ = v₀ sin θ**. Pifaqor teoremi ilə v₀² = vₓ₀² + vᵧ₀² alınır. Sinus və kosinusun arqumentini proqramda radianla vermək üçün **θ_rad = θ_dərəcəπ/180** çevirməsi edilir.

Üfüqi qüvvə olmadığına görə aₓ = 0 və **vₓ = v₀ cos θ** sabitdir. Şaquli istiqamətdə aᵧ = −g, buna görə **vᵧ = v₀ sin θ − gt**. Zirvədə vᵧ sıfırdır, lakin vₓ adətən sıfır deyil: cisim zirvədə tam dayanmır. Təcil isə zirvədə də aşağıya g olaraq qalır.

## 3. Koordinatlar və trayektoriya

**x(t) = v₀ cos θ · t**

**y(t) = v₀ sin θ · t − gt²/2**

Vahidlər metr, saniyə, m/s və m/s²-dir. Üfüqi başlanğıc sürət sıfır deyilsə, t-ni birinci tənlikdən çıxarıb ikinciyə qoymaq olar:

**y = x tan θ − gx²/(2v₀² cos² θ)**.

Bu, parabola tənliyidir. 90° şaquli atışda cos θ = 0 olduğundan bu y(x) forması işlədilmir; zaman tənlikləri isə keçərlidir.

![İdeal maili atışın parabolik trayektoriyası və zirvədə üfüqi sürət](assets/images/mechanics/projectile.svg)

*20 m/s, 45° və g = 9,81 m/s² üçün trayektoriya. Hava müqaviməti yoxdur; başlanğıc və son səviyyələr eynidir.*

## 4. Uçuş müddəti, hündürlük və məsafə

Zirvədə vᵧ = 0 olduğuna görə **t_zirvə = v₀ sin θ/g**. Bunu y(t)-də yerinə yazdıqda **H = v₀² sin² θ/(2g)** alınır.

Cisim başlanğıc səviyyəsinə qayıdırsa y(T) = 0 tənliyinin başlanğıcdan sonrakı kökü **T = 2v₀ sin θ/g**-dir. Buna görə üfüqi məsafə **R = v₀² sin(2θ)/g** olur. Bu iki nəticə başlanğıc və enmə hündürlükləri eyni olduqda keçərlidir. Fərqli hündürlüklərdə y(t) tənliyini yeni son koordinata bərabər qoymaq lazımdır.

Sabit v₀ üçün sin(2θ) maksimum 1 olduğundan ideal modeldə ən böyük məsafə **45°**-də alınır. 30° və 60° kimi tamamlayıcı bucaqlar eyni məsafə, fərqli uçuş müddəti və hündürlük verir. Hava müqaviməti və ya fərqli enmə səviyyəsi varsa 45° nəticəsi ümumi qayda deyil.

## 5. Həll edilmiş nümunələr

**Nümunə A — 45° atış.** v₀ = 20 m/s, θ = 45°, g = 9,81 m/s².

1. vₓ₀ = vᵧ₀ ≈ **14,14 m/s**.
2. T = 2 × 14,14/9,81 ≈ **2,88 s**.
3. H = 14,14²/(2 × 9,81) ≈ **10,19 m**.
4. R = 20²/9,81 ≈ **40,77 m**.
5. Zirvədə yalnız üfüqi komponent qaldığı üçün sürətin modulu **14,14 m/s**-dir.

**Nümunə B — üfüqi başlanğıc sürət.** Cisim 20 m yüksəklikdən 5 m/s üfüqi sürətlə hərəkətə başlayır; g = 10 m/s². Başlanğıc nöqtəsinə görə enmə koordinatı −20 m-dir: −20 = −10t²/2, t = **2 s**. Üfüqi yol 5 × 2 = **10 m**. Eyni hündürlüyə qayıtma üçün T düsturunda θ = 0 yazmaq bu məsələyə uyğun deyil.

## 6. Simulyasiya ilə araşdırma

Dərsin sonundakı simulyasiyada əvvəl 20 m/s və 45° seçin, nəticəni nümunə ilə müqayisə edin. Sonra bucağı 30° və 60° edin. Məsafə eyni qalırmı? Daha uzun uçan cisim hansıdır? Sürəti 20-dən 40 m/s-ə qaldıranda T ikiqat, H və R dördqat olmalıdır. Qrafikin miqyası avtomatik dəyişdiyindən müqayisəni ekrandakı ədədlərlə aparın.

## 7. Müstəqil məşq

1. v₀ = 10 m/s, θ = 30° üçün şaquli başlanğıc komponent nədir?
2. Eyni səviyyəyə enmə və g = 10 m/s² halında bu atışın uçuş müddəti və maksimum hündürlüyü nədir?
3. Zirvədə təcil sıfırdırmı? Səbəbini yazın.

<details><summary>Cavablar və əsaslandırma</summary>

1. 10 sin 30° = **5 m/s**.
2. T = 2 × 5/10 = **1 s**; H = 25/20 = **1,25 m**.
3. Xeyr: **aᵧ = −g**. Şaquli sürətin bir anlıq sıfır olması cazibə qüvvəsini aradan qaldırmır.

</details>

**Xülasə:** üfüqi və şaquli hərəkətləri eyni zamanla ayrı hesablayın; sonra komponentləri birləşdirin. Hazır uçuş düsturlarından əvvəl enmə hündürlüyünü yoxlayın.

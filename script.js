let container = document.getElementById("products");
let search = document.getElementById("search");

let products = [

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1775068716687-230-150.png",price:"140 شيكل",desc:"بكج الجمال",shortDesc:"عناية كاملة للجسم",fullDesc:"شامبو زيت الزيتون , سيروم الرموش , سيروم الاظافر , مزيل العرق بالرائحة التي تريدينها",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1775068247735-836-416.png",price:"150 شيكل",desc:"بكج روبي",shortDesc:"راحة واسترخاء",fullDesc:"بكج روبي الحجم الصغير مع سبلاش الجسم الطبيعي",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1775068023483-771-810.png",price:"50 شيكل",desc:"كريم قدمين",shortDesc:"ترطيب وعلاج عميق",fullDesc:"ترطيب عميق وعلاجي , يحتوي على زيوت كلها طبيعية , تقشير الخلايا الميتة , توريد طبيعي و جذاب , استخدامه قبل النوم ولبس جراب ليتم امتصاصه بشكل افضل",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1770808367992-519-95.png",price:"45 شيكل",desc:"حنة شعر",shortDesc:"تقوية وعلاج الشعر",fullDesc:"افضل انواع الحنة مضاف اليها اعشاب علاجية للشعر التالف مثل اوراق السدر والقرنفل واكليل الجبل والكركديه والمورينجا , تعمل على تنظيف فروة الراس ونمو الشعر وعلاج الشعر المقصف , طريقة الاستعمال موضحة على العبوة",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769789746602-491-486.png",price:"20 شيكل",desc:"مرطب شفاه",shortDesc:"ترطيب طبيعي بالفراولة",fullDesc:"10 مل برائحة الفراولة ، مرطب طبيعي للتشققات بزيت جوز الهند الطبيعي وبدون لون",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769789199082-728-540.png",price:"35 شيكل",desc:"سيروم اظافر",shortDesc:"تقوية واطالة الاظافر",fullDesc:"سيروم اظافر طبيعي يعمل على تقوية أظافرك واطالتهم",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769789137701-957-635.png",price:"35 شيكل",desc:"سيروم رموش",shortDesc:"تكثيف وتطويل الرموش",fullDesc:"سيروم رموش طبيعي يعمل على تقوية وتطويل رموشك ، يستخدم ليلا قبل النوم يوميا",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769788518376-328-54.png",price:"50 شيكل",desc:"صابون مغربي",shortDesc:"تقشير وتجديد البشرة",fullDesc:"طبيعي 100% طريقة الاستخدام : يرطب الجسم بالماء ثم يوضع الصابون على الجسم لدقائق ويفرك بالليفة المغربية حيث يعمل على تقشير الجسم وتجديد الخلايا",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1768891898393-79-499.png",price:"35 شيكل",desc:"ليفة مغربية",shortDesc:"تقشير فعال للجسم",fullDesc:"ليفة اصلية صناعة المغرب , يجب نقعها بماء بارد قبل اول استخدام فقط لمدة ساعة , ثم يجب نقعها ب ماء ساخن لمدة ربع ساعة قبل كل استخدام",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1765900073584-820-526.png",price:"25 شيكل",desc:"صابونة",shortDesc:"تنظيف وترطيب",fullDesc:"طبيعي 100% تعمل على ترطيب البشرة وتعقيمها , يمكن استخدامها للوجه ,الشعر , الجسم",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1768673419415-978-107.png",price:"50 شيكل",desc:"تونيك اللبان",shortDesc:"توحيد لون البشرة",fullDesc:"منتج طبيعي 100 % , يعمل على توحيد لون البشرة , تخفيف الهالات السوداء , يطفي الحبوب واثارها , يجب غسل البشرة بغسول قبل استدخدامه ثم وضع كمية قليلة منه على قطنة ومسح كامل الوجه فيها وتركه لمدة دقيقتين حتى ينشف وجهك ثم غسل الوجه بالماء",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769461637632-308-790.png",price:"40 شيكل",desc:"مزيل عرق نسائي",shortDesc:"ثبات 24 ساعة",fullDesc:"مزيل عرق طبيعي 100%, يعمل على قتل الفطريات التي تسبب الرائحة الكريهة ,ثبات 24 ساعة برائحة بكج روبي",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769461566170-153-786.png",price:"40 شيكل",desc:"مزيل عرق",shortDesc:"انتعاش baby powder",fullDesc:"مزيل عرق طبيعي 100%, يعمل على قتل الفطريات التي تسبب الرائحة الكريهة ,ثبات 24 ساعة برائحة baby powder",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769461456696-382-983.png",price:"40 شيكل",desc:"مزيل عرق رجالي",shortDesc:"رائحة رجالية منعشة",fullDesc:"مزيل عرق طبيعي 100%, يعمل على قتل الفطريات التي تسبب الرائحة الكريهة ,ثبات 24 ساعة برائحة blue channel",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1765302797935-411-173.png",price:"120 شيكل",desc:"بكج اسيل",shortDesc:"عناية متكاملة للشعر",fullDesc:"ابدأي لحظتك الهادئة مع بكج اسيل ...",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1765302918493-325-455.png",price:"120 شيكل",desc:"بكج روبي",shortDesc:"راحة واسترخاء للجسم",fullDesc:"حوَلي لحظة العناية بجسمك الى طقس حب وراحة ...",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1765301574330-38-741.png",price:"200 شيكل",desc:"بكج اسيل هدية",shortDesc:"بكج مع هدية",fullDesc:"ابدأي لحظتك الهادئة مع بكج اسيل ...",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1765739087034-351-86.png",price:"12 شيكل",desc:"بكلة ستان",shortDesc:"حماية للشعر",fullDesc:"تحمي الشعر من التكسر فهي افضل من الربطات العادية لانها تقلل من الشد على الجذور",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1765300983457-776-401.png",price:"200 شيكل",desc:"بكج روبي كبير",shortDesc:"ترطيب وتقشير كامل",fullDesc:"حوَلي لحظة العناية بجسمك الى طقس حب وراحة ...",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769460683199-989-822.png",price:"70 شيكل",desc:"واقي شمس",shortDesc:"حماية وترطيب",fullDesc:"واقي شمس طبيعي بدون اي مواد كيميائية بالاضافة الى انه مرطب , بعد وضعه على الوجه اتركيه لحظات لتمتصه البشرة",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769788924167-113-95.png",price:"30 شيكل",desc:"سبلاش fruity",shortDesc:"انتعاش يومي",fullDesc:"120 مل ، سبلاش جسم طبيعي يمنح بشرتك انتعاشا دون ان تسبب جفافا ، تركيبة طبيعية لطيفة على البشرة ، لا يترك اثرا لزجا ، يمنح احساس النظافة والانتعاش",rating:5},

{img:"https://wecan-images-ohio.s3.us-east-2.amazonaws.com/1769788833511-372-703.png",price:"30 شيكل",desc:"سبلاش rose oud",shortDesc:"رائحة فخمة",fullDesc:"120 مل ، سبلاش جسم طبيعي يمنح بشرتك انتعاشا دون ان تسبب جفافا ، تركيبة طبيعية لطيفة على البشرة ، لا يترك اثرا لزجا ، يمنح احساس النظافة والانتعاش",rating:5}

];

function displayProducts(list){
container.innerHTML = "";

for(let i=0;i<list.length;i++){

let stars = "⭐".repeat(list[i].rating);

container.innerHTML += `
<div class="card">

<img src="${list[i].img}">

<h3>${list[i].desc}</h3>

<p class="price">${list[i].price}</p>

<p class="desc">${list[i].shortDesc}</p>

<p>${stars}</p>

<button class="btn" onclick="openProduct(${i})">View</button>

</div>
`;
}
}

function openProduct(i){
localStorage.setItem("product", JSON.stringify(products[i]));
window.location.href = "product.html";
}

search.onkeyup = function(){
let value = search.value.toLowerCase();

let filtered = products.filter(p => 
p.desc.toLowerCase().includes(value)
);

displayProducts(filtered);
}

displayProducts(products);
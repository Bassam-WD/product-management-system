let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let searchInput = document.getElementById("search-input");

let mood="creat";
let inxUpdate;

let priceInputs = document.querySelectorAll(".price-input input");//Get All price Input
//get total
priceInputs.forEach( input => {
    input.addEventListener("input",()=>{
    if(price.value != "" && price.value != 0){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result ;
        total.style.backgroundColor="#067da1ff";
    }else{
        total.innerHTML="",
        total.style.backgroundColor="rgba(255, 0, 0, 0.565)";
    }

})
});


//creat product
let dataProduct; //Array فيها كل البيانات الي تضاف
dataProduct = JSON.parse(localStorage.products || "[]"); // علشان لو مفيش قيمة في الlocalStoraeميحصلش eror.    ممكن تعملها بif
submit.onclick = () =>{
    let dataPr = {
        title : title.value.toLowerCase(),
        price : price.value,
        taxes : taxes.value,
        ads : ads.value,
        discount : discount.value,
        total : total.innerHTML,
        count : count.value,
        category : category.value.toLowerCase(),
    };

    // التحقق من المودانشاء او تعديل
    if(mood == "creat"){
        //count 
        if(dataPr.count > 1){
            for(let i = 0; i < dataPr.count;i++){
                dataProduct.push(dataPr);//لو اكتر من منتج واحد
            }
        }else{
            dataProduct.push(dataPr); //اضافة معلومات المنتج الي الArray
        }
    }else{
        dataProduct[inxUpdate] = dataPr ;
        mood="creat";
        submit.innerHTML="Create";
        count.style.display="block";
    }
    
    localStorage.setItem("products",JSON.stringify(dataProduct)); //save  Array to local storage..
    clearInputs(); //بتفضي كل المدخلات 
    showData(); // اضافة البيانات للجدول
};

//clear inputs
function clearInputs(){
    title.value = "";
    price.value = "" ;
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
    total.style.backgroundColor="rgba(255, 0, 0, 0.565)";
};


//read
function showData(){
    let table ="";
    for(let i = 0 ; i < dataProduct.length ; i++){
        table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataProduct[i].title}</td>
                <td>${dataProduct[i].price}</td>
                <td>${dataProduct[i].taxes}</td>
                <td>${dataProduct[i].ads}</td>
                <td>${dataProduct[i].discount}</td>
                <td>${dataProduct[i].total}</td>
                <td>${dataProduct[i].category}</td>
                <td><button onclick="updateData(${i})" id="update">Update</button></td>
                <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>  <!-- تشغيل الدالة ممر ليها لindex-->
            </tr>
        ` ;
    };
    document.getElementById("tbody").innerHTML = table; 
    let delAllDiv = document.getElementById("delete-all"); //div الي هنضيف فية الزرار
    //التحقق من وجود بيانات  
    if(dataProduct.length > 0){
        delAllDiv.innerHTML=`
            <button onclick="deleteAll()" id="deleteAll">Delete All (${dataProduct.length}) </button>
        `
    }else{
        delAllDiv.innerHTML="";
    };
};
showData(); //علشان البيانات تظهر من غير ما تضطر تضغطcreat


//delete
function deleteData(index){
    dataProduct.splice(index , 1);    //حذف العنصر باستخدام indexالممرر للدالة
    localStorage.products = JSON.stringify(dataProduct); // localStorage تحديث البيانات في 
    showData(); // تحديث الجدول
};


// deleteAll
function deleteAll(){
    dataProduct.splice(0); //مسح كل عناصر Array
    localStorage.products = JSON.stringify(dataProduct); // localStorage تحديث بيانات 
    
    // localStorage.clear();
    // dataProduct = []
    showData(); //  تحديث البيانات في الجدول 
}


//update
function updateData(index){
    title.value = dataProduct[index].title;
    price.value = dataProduct[index].price ;
    taxes.value = dataProduct[index].taxes;
    ads.value = dataProduct[index].ads;
    discount.value = dataProduct[index].discount;
    category.value = dataProduct[index].category;
    //Get total
    let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result ;
        total.style.backgroundColor="#067da1ff";
    // اخفاء خانة العدد
    count.style.display="none";
    //تعديل زرالاضافة لتحديث
    submit.innerHTML="Update";
    //تغير المود للتعديل
    mood="update";
    //حفظ رقم العنصر في global varebile
    inxUpdate = index;

    scroll({
        top: 0,
        behavior:"smooth",
    })
};


//search

//search Mood.
let searchMode = "titel";
let searchBottons = document.querySelectorAll(".search");
searchBottons.forEach(button =>{
    button.addEventListener("click",(e)=>{
        searchInput.focus();
        if(e.target.id == "searchTitel"){
            searchMode = "titel";
            searchInput.placeholder = "Search By Titel..";
        }else{
            searchMode = "category";
            searchInput.placeholder = "Search By Category..";
        }
        searchInput.value = '';
        showData();
    })
})

// search Function.
searchInput.oninput = ()=> {
    let table ="";
    if(searchMode == "titel"){
        for(let i = 0; i<dataProduct.length;i++){
            if(dataProduct[i].title.includes(searchInput.value.toLowerCase())){
                table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataProduct[i].title}</td>
                <td>${dataProduct[i].price}</td>
                <td>${dataProduct[i].taxes}</td>
                <td>${dataProduct[i].ads}</td>
                <td>${dataProduct[i].discount}</td>
                <td>${dataProduct[i].total}</td>
                <td>${dataProduct[i].category}</td>
                <td><button onclick="updateData(${i})" id="update">Update</button></td>
                <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>  <!-- تشغيل الدالة ممر ليها لindex-->
            </tr>
        ` ;
            }
        }
    }else{
        for(let i = 0; i<dataProduct.length;i++){
            if(dataProduct[i].category.includes(searchInput.value.toLowerCase())){
                table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataProduct[i].title}</td>
                <td>${dataProduct[i].price}</td>
                <td>${dataProduct[i].taxes}</td>
                <td>${dataProduct[i].ads}</td>
                <td>${dataProduct[i].discount}</td>
                <td>${dataProduct[i].total}</td>
                <td>${dataProduct[i].category}</td>
                <td><button onclick="updateData(${i})" id="update">Update</button></td>
                <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>  <!-- تشغيل الدالة ممر ليها لindex-->
            </tr>
        ` ;
            }
        }
    }
    document.getElementById("tbody").innerHTML = table;
}


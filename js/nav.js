let listitem = "";
for(i = 0; i <= 6; i++){
    listitem += '<li><a href="">test</a></li>';
    
}
document.getElementById("mylist").innerHTML = listitem;
//             <li><a href=""></a></li>
//             <li><a href=""></a></li>
//             <li><a href=""></a></li>
//             <li><a href=""></a></li>
//             <li><a href=""></a></li>
//             <li><a href=""></a></li>


let articleitem = "";
for(i = 1; i<=6; i++){
    articleitem +='<article><div class="infoimg"><img src="assets/img/scss.png" alt=""></div><h2>test</h2><p>I LOVE SCSS</p></article>';
}
document.getElementById("myarticle").innerHTML = articleitem;
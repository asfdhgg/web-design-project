//made by ben prodducts page checkout system
// total
let total = parseFloat("0");



// cart
let cart="";

//price list
let price1= parseFloat("350.00");
let price2= parseFloat("350.00");
let price3= parseFloat("500.00");
let price4= parseFloat("500.00");
let price5= parseFloat("");
let price6= parseFloat("");

//check out function
function checkOut(items){
	//setting all items as vars
	let item1 = document.getElementById('product1');
	let item2 = document.getElementById('product2');
	let item3 = document.getElementById('product3');
	let item4 = document.getElementById('product4');
	let item5 = document.getElementById('product5');
	let item6 = document.getElementById('product6');

   // was test code
	//console.log(item1);

// checks if item 1 was pressed
	if(items== item1.id){
		//debug log
		console.log("product1")
		//sets name of the product
		let name1="Spring Power bUrO";
		//then this adds it to cart with name
		cart += name1;
		// adds price to total
		total+= price1;

	
	}
     // rest is same as above!
	else if(items== item2.id){
		console.log("product2")
		let name2="Spring Power bUrO";
		cart += name2;
		total += price2;

		
	}

	else if(items== item3.id){
		console.log("product3")
		let name3="";
		cart += name3;
		total+= price3;
	}

	else if(items== item4.id){
		console.log("product4")
		let name4="";
		cart += name4;
		total+= price4;
	}

	else if(items== item5.id){
		console.log("product5")
		let name5="";
		cart+=name5;
		total+= price5;

	}

	else if(items== item6.id){
		console.log("product6")
		let name6="";
		cart+= name6;
		total+=price6;

	}
   
    // changes the html to display whats in your cart
     document.getElementById('cart').innerText= cart;
     // changes the html to display your total
	document.getElementById('total').innerText = total;

}


function purchase(){
	console.log("test");
	//purchase forum declaring all vars here
	const name = document.getElementById("nam").value.trim();
	const card = document.getElementById("cardNum").value;
	const date = document.getElementById("dats").value;
	const cvv= document.getElementById("ccv").value;

	let error = "";
	let vaild  = true;

	//declaring all the error vars
	const nameError= document.getElementById("nameError");
	const cardError=document.getElementById("cardError");
	const dateError=document.getElementById("dateError");
	const cvvError=document.getElementById("cvvError");


	nameError.innerText="";
	cardError.innerText="";
	dateError.innerText="";
	cvvError.innerText="";

   // checks if name is blank and length
	if(name=== ""|| name.length < 2){
		error="name is invaild";
		//then displays the error
		nameError.innerText=error;
		vaild=false;
	}
	//same as above checks if blank and also checks if the number is exactally 16 numberts
	if (card=== ""|| card.length !==16){
		error="card number must be 16 digits";
		cardError.innerText=error;
		vaild=false;
	
	}

	if(date===""){
		error="no date";
		dateError.innerText=error;
		vaild=false;
	}
	//checks if blank and checks if the cvv is exactally 3 numbers :D
	if(cvv===""|| cvv.length!== 3){
		error ="no cvv or cvv is not 3 numbers";
		cvvError.innerText=error
		vaild=false;
	}

	if(!vaild){
		return false;
	}

	// using alert function to display there card details
	alert("are your card details right "+ "name= "+ name+"  card number= "+card + " expire date= "+date+" cvv= "+cvv);
   // then just another alert to allow them to press confirm
	alert("Press confirm to buy" + cart +"total= €"+total);
	//then sucessful alert
	alert("purchase sucessful");
	purchaseC();
	return true;
	

}





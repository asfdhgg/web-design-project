
// made by ben
function navFunction(page){
  //sets page for products to 1 so it displays product 1 and 2 :D
    let currentPage=1;

    // i just changed it for the if statements so currentPages equals page...
    currentPage=page;

    if(page==1){
      // checks if its page 1 it displays 1 only and hides all the another pages 
        document.getElementById("product4").style.display = "none";
        document.getElementById("product3").style.display = "none";

        document.getElementById("product1").style.display = "block";
        document.getElementById("product2").style.display = "block";
        
        document.getElementById("product5").style.display = "none";
        document.getElementById("product6").style.display = "none";
    }

    else if(page ==2){
      // same again as above
        document.getElementById("product2").style.display = "none";
        document.getElementById("product1").style.display = "none";
        document.getElementById("product5").style.display = "none";
        document.getElementById("product6").style.display = "none";

        document.getElementById("product3").style.display = "block";
        document.getElementById("product4").style.display = "block";
 
    }
}

//displays info using button on products page :D
function displayInfo(id){
  document.getElementById(id).style.display="block";
}

// hides information on products
function hideInfo(hh){
  document.getElementById(hh).style.display="none";
}

// using random variable for "info(num)" , "product(num)"
function hideStuff(d1,d2){
  //this makes sure product 1 and 2 are always show
  document.getElementById(d1).style.display="block";
  document.getElementById(d2).style.display="block";
  //debug log
  //console.log("test");

}
console.log("made by ben");
// to display purchase forum
function purchForm(forumm){
  //makes forum visible 
  document.getElementById("forumm").style.display="block";
  //hides checkout button
  document.getElementById("temp").style.display="none";
  //makes confirm purchase visible
  document.getElementById("clear").style.display="block";

}
//sets night mode as false
let night= false;

//function for when night mode button is press it changes it to night mode
function nightMode(){
  //if statement to control it
  if(night==false){
    //this sets night as true
    night=true;
// changes style to darkmode for every id in the products page
    document.body.style.backgroundColor="black";
    document.body.style.color="white";


    document.getElementById("forumm").style.backgroundColor="black";
    document.getElementById("forumm").style.color="white";

    document.getElementById("navv").style.backgroundColor="black";
    document.getElementById("side").style.backgroundColor="black";
    document.getElementById("car").style.backgroundColor="black";
    document.getElementById("im").style.backgroundColor="black";
    document.getElementById("ss").style.color="white";
    document.getElementById("ma").style.backgroundColor="black";
// used to change color for the products using for loop to do it with how many products u have etc
    for(let i =1; i <=6; i++){
      document.getElementById("product"+ i).style.backgroundColor="black";
      document.getElementById("product"+i).style.color="white";
    }
    //use to fidn all prices with a loop :D
    for(let i=1; i<=6; i++){
      //sets price  as var for all
      let price = document.getElementById("price"+ i);
      
      if(price){
        //then this changes the color for it
        price.style.color="white";
      }
    }
  }
  else{
    //this for switching everything back to light mode
    night= false;
    document.body.style.backgroundColor="white";
    document.body.style.color="black";

     //same for loop above in the dark mode part
     for(let i =1; i <=6; i++){
      document.getElementById("product"+ i).style.backgroundColor="#f4f4f6";
      document.getElementById("product"+i).style.color="black";
    }

    for(let i=1; i<=6; i++){
      let price1 = document.getElementById("price"+ i);
      if(price1){
        price1.style.color="black";
      }
    }

    

    document.getElementById("navv").style.backgroundColor="white";
    document.getElementById("side").style.backgroundColor="#f4f4f6";
    document.getElementById("car").style.backgroundColor="#f4f4f6";
    document.getElementById("im").style.backgroundColor="#f4f4f6";
    document.getElementById("ss").style.color="black";
    document.getElementById("ma").style.backgroundColor="#f4f4f6";
    document.getElementById("forumm").style.backgroundColor="white";
    document.getElementById("forumm").style.color="black";


  }
}


//allows the cart to be clear
function clearCart(){
  //sets the cart var to blank same with total
  cart="";
  total=0;
 //changes html text to none
  document.getElementById("cart").innerText="none";
  //changes the price to 0.00
  document.getElementById("total").innerText="0.00";
  // hides checkout forum
  document.getElementById("forumm").style.display="none";
  //hides conf purchase button 
  document.getElementById("temp").style.display="block";
  // then alert to say the cart is cleared
  alert("cleared cart");

}

function purchaseC(){
  //sets the cart var to blank same with total
  cart="";
  total=0;
 //changes html text to none
  document.getElementById("cart").innerText="none";
  //changes the price to 0.00
  document.getElementById("total").innerText="0.00";
  // hides checkout forum
  document.getElementById("forumm").style.display="none";
  //hides conf purchase button 
  document.getElementById("temp").style.display="block";

}
// Home page JS section by Berhan

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('carboyCalc');

    if (form) {
        form.addEventListener('submit', function(event) {
            // 1. Stop the page from reloading
            event.preventDefault();

            // 2. Get values from the input fields
            const weeklyUsage = parseFloat(document.getElementById('weeklyUsage').value) || 0;
            const costPerJug = parseFloat(document.getElementById('carboyCost').value) || 0;

            // 3. Calculate monthly consumption (using 4 weeks per month)
            const weeksPerMonth = 4;
            const monthlyJugs = weeklyUsage * weeksPerMonth;
            const totalCost = monthlyJugs * costPerJug;

            // 4. Format the cost as Euros
            const euroFormatter = new Intl.NumberFormat('en-IE', {
                style: 'currency',
                currency: 'EUR'
            });

            // 5. Display the result in the existing resultDisplay div
            document.getElementById('resultDisplay').textContent = 
                `Estimated Monthly Consumption: ${monthlyJugs.toFixed(1)} jugs | Total Cost: ${euroFormatter.format(totalCost)}`;
        });
    }
});
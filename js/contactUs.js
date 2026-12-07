function submitted(event){
    event.preventDefault();
    const response = "Thank You For Reaching Out, We Will Do Our Best To Respond To You Within 24 Hours Of Your Message. If Needing Immediate Response Use The Number Found At The Bottom Of The Page Under Our Information.";
    document.getElementById("contactResponse").innerHTML = response;
}
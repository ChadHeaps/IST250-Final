function takeInfo(event) {
    event.preventDefault();

    let response;
    const firstName = document.getElementById("firstName").value;
    const mediaName = document.getElementById("mediaName").value;
    const mediaType = document.getElementById("mediaType").value;
    const year = document.getElementById("year").value;

    let reason =  document.getElementById("reason").value;
    if(reason === "") {
        response = firstName + " Has Requested Something To Be Reviewed! They Requested " + mediaName + "! Which Is " + mediaType + " Released In " + year + "! Thanks For Requesting Us To Review, We Will Take A Look To Verify, Then We Will Add It To Our Request List Below! - Reviews Reviewed";
    }else{
        response = firstName + " Has Requested Something To Be Reviewed! They Requested " + mediaName + "! Which Is " + mediaType + " Released In " + year + "! Here Is What They Had To Say: '" + reason + "' Thanks For Requesting Us To Review, We Will Take A Look To Verify, Then We Will Add It To Our Request List Below! - Reviewed Reviews";
    }
    console.log(firstName, mediaName, mediaType, year, reason);

    
    let responseOutput = document.getElementById("response").innerHTML = response;
}
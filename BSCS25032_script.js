if (window.location.pathname == "/BSCS25032_Home.html")
{
    window.onload = function greet()
{
    alert("Welcome to our website !!");
}
}

document.getElementById("year").textContent = "Year " + new Date().getFullYear();

function Availability(id){

    if (id == 'button1')
        alert("In Stock");

    if (id == 'button2')
        alert("In Stock");

    if (id == 'button3')
        alert("Out of Stock");

    if (id == 'button4')
        alert("In Stock");

    if (id == 'button5')
        alert("Out of Stock");
}

function Validator()
{
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();

    if (username == "")
        if(email == "")
        {
            alert("Please enter your username and email !!");
            return false;
        }

     if (username == "") {
        alert("Please enter your username !!");
        return false;
    }

    if (email == "") {
        alert("Please enter your email !!");
        return false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a VALID EMAIL ADDRESS.");
        return false;
    }

    alert("You successfully submitted the form !!");
    document.querySelector("form").reset();
    return false;

}

function sending()
{
    let input = document.getElementById("chat-input").value;
    let input_checker = input.toLowerCase();
    let chatLog = document.getElementById("chat_history");

    // Show user message
    let userMsg = document.createElement("p");
    userMsg.textContent = "You: " + input;
    chatLog.appendChild(userMsg);

    // Bot Reply
    let bot_reply = document.createElement("p");
    bot_reply.textContent = "Bot: " + bot_response(input_checker);
    chatLog.appendChild(bot_reply);

    // Clear Input
    document.getElementById("chat-input").value = "";
}

function bot_response(input_checker)
{
    if (input_checker.includes("hello") || input_checker.includes("hi"))
        return "Hi, Got any query?";
    else if (input_checker.includes("bye") || input_checker.includes("goodbye"))
        return "Bye buddy, Take care !!";
    else if (input_checker.includes("allah hafiz"))
        return "Allah Hafiz brother, have a nice day.";
    else if (input_checker.includes("how are you"))
        return "Fine , thanks for askin , what about you?";
    else if (input_checker.includes("thanks"))
        return "I am glad I could help , you are welcome.";
    else if (input_checker.includes("cash on delivery"))
        return "I am afraid but for now Cash on Delivery is not available in your region.";
    else if (input_checker.includes("most popular"))
        return "Most popular product is Alpha Noir. People love black luxury.";
    else if (input_checker.includes("most sold"))
        return "Of course !! , the most inexpensive of all The Alpha Classic.";
    else if (input_checker.includes("least sold"))
        return "The Alpha Gold is least sold as only rich people can afford it."
}
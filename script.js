

const registerForm =
    document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


           

            const name =
                document.getElementById("name")
                    .value.trim();


            const email =
                document.getElementById("email")
                    .value.trim()
                    .toLowerCase();


            const accountNumber =
                document.getElementById("accountNumber")
                    .value.trim();


            const password =
                document.getElementById("password")
                    .value;


            

            let users =
                JSON.parse(
                    localStorage.getItem("bankUsers")
                ) || [];


           

            const existingUser =
                users.find(function (user) {

                    return (
                        user.email === email ||
                        user.accountNumber === accountNumber
                    );

                });


            if (existingUser) {

                showMessage(
                    "registerMessage",
                    "Email or Account Number already exists.",
                    "danger"
                );

                return;
            }


           

            const newUser = {

                id: Date.now(),

                name: name,

                email: email,

                accountNumber: accountNumber,

                password: password,

                balance: 0

            };


            

            users.push(newUser);


            // Save users

            localStorage.setItem(
                "bankUsers",
                JSON.stringify(users)
            );


            showMessage(
                "registerMessage",
                "Registration successful!",
                "success"
            );


            registerForm.reset();



            setTimeout(function () {

                window.location.href =
                    "login.html";

            }, 1200);

        }
    );

}




const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document.getElementById("loginEmail")
                    .value.trim()
                    .toLowerCase();


            const password =
                document.getElementById("loginPassword")
                    .value;


          

            const users =
                JSON.parse(
                    localStorage.getItem("bankUsers")
                ) || [];


            // Find user

            const user =
                users.find(function (item) {

                    return (
                        item.email === email &&
                        item.password === password
                    );

                });


           

            if (!user) {

                showMessage(
                    "loginMessage",
                    "Invalid email or password.",
                    "danger"
                );

                return;
            }


            

            localStorage.setItem(
                "loggedInUser",
                user.email
            );


            showMessage(
                "loginMessage",
                "Login successful!",
                "success"
            );



            setTimeout(function () {

                window.location.href =
                    "home.html";

            }, 700);

        }
    );

}




if (
    window.location.pathname.endsWith(
        "home.html"
    )
) {

    const loggedInEmail =
        localStorage.getItem(
            "loggedInUser"
        );


    // If not logged in

    if (!loggedInEmail) {

        window.location.href =
            "login.html";

    }

    else {

        loadUser();

    }

}



function loadUser() {

    const loggedInEmail =
        localStorage.getItem(
            "loggedInUser"
        );


    const users =
        JSON.parse(
            localStorage.getItem("bankUsers")
        ) || [];


    const user =
        users.find(function (item) {

            return item.email === loggedInEmail;

        });


    if (!user) {

        logout();

        return;
    }



    document.getElementById(
        "navUser"
    ).textContent =
        user.name;


    

    document.getElementById(
        "userName"
    ).textContent =
        user.name;


    

    document.getElementById(
        "displayName"
    ).textContent =
        user.name;


    document.getElementById(
        "displayEmail"
    ).textContent =
        user.email;


    document.getElementById(
        "displayAccount"
    ).textContent =
        user.accountNumber;


    

    document.getElementById(
        "balance"
    ).textContent =
        user.balance.toFixed(2);

}




const depositForm =
    document.getElementById(
        "depositForm"
    );


if (depositForm) {

    depositForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const amount =
                Number(
                    document.getElementById(
                        "depositAmount"
                    ).value
                );


            const account =
                document.getElementById(
                    "depositAccount"
                ).value.trim();


            updateBalance(
                amount,
                account,
                "deposit"
            );

        }
    );

}




const withdrawForm =
    document.getElementById(
        "withdrawForm"
    );


if (withdrawForm) {

    withdrawForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const amount =
                Number(
                    document.getElementById(
                        "withdrawAmount"
                    ).value
                );


            const account =
                document.getElementById(
                    "withdrawAccount"
                ).value.trim();


            updateBalance(
                amount,
                account,
                "withdraw"
            );

        }
    );

}




function updateBalance(
    amount,
    accountNumber,
    type
) {

    const loggedInEmail =
        localStorage.getItem(
            "loggedInUser"
        );


    let users =
        JSON.parse(
            localStorage.getItem("bankUsers")
        ) || [];


  

    const userIndex =
        users.findIndex(function (user) {

            return user.email === loggedInEmail;

        });


    if (userIndex === -1) {

        logout();

        return;
    }


    const user =
        users[userIndex];


   

    if (
        accountNumber !==
        user.accountNumber
    ) {

        showMessage(
            "transactionMessage",
            "Account number does not match your account.",
            "danger"
        );

        return;
    }


    

    if (amount <= 0) {

        showMessage(
            "transactionMessage",
            "Please enter a valid amount.",
            "danger"
        );

        return;
    }


    

    if (
        type === "withdraw" &&
        amount > user.balance
    ) {

        showMessage(
            "transactionMessage",
            "Insufficient balance.",
            "danger"
        );

        return;
    }


  

    if (type === "deposit") {

        user.balance =
            user.balance + amount;


        showMessage(
            "transactionMessage",
            "₹" +
            amount.toFixed(2) +
            " deposited successfully.",
            "success"
        );

    }


   

    else {

        user.balance =
            user.balance - amount;


        showMessage(
            "transactionMessage",
            "₹" +
            amount.toFixed(2) +
            " withdrawn successfully.",
            "success"
        );

    }



    users[userIndex] =
        user;


    localStorage.setItem(
        "bankUsers",
        JSON.stringify(users)
    );


    // Update screen

    loadUser();


   

    if (depositForm) {

        depositForm.reset();

    }


    if (withdrawForm) {

        withdrawForm.reset();

    }

}




function logout() {

    // Remove login session

    localStorage.removeItem(
        "loggedInUser"
    );


    // Go home

    window.location.href =
        "index.html";

}




function showMessage(
    elementId,
    message,
    type
) {

    const element =
        document.getElementById(
            elementId
        );


    if (element) {

        element.innerHTML = `

            <div
                class="alert alert-${type}"
                role="alert">

                ${message}

            </div>

        `;

    }

}
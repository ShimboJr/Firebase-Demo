// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
  import { getFirestore, setDoc, getDoc, writeBatch, doc } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyDihh_Wo-Cssqi5P8dj6Gm7hObk4fpK0vE",
    authDomain: "sjr-class.firebaseapp.com",
    databaseURL: "https://sjr-class-default-rtdb.firebaseio.com",
    projectId: "sjr-class",
    storageBucket: "sjr-class.firebasestorage.app",
    messagingSenderId: "795741452425",
    appId: "1:795741452425:web:92701fa77a248bf370ee58",
    measurementId: "G-ZHERNV7QL6"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const provider = new GoogleAuthProvider();


function showMessage(message, divId, isError = false) {
  const messageDiv = document.getElementById(divId);
  messageDiv.textContent = message;
  messageDiv.style.display = 'block';
  messageDiv.style.opacity = '1';
  setTimeout(() => {
    messageDiv.style.opacity = '0';
      messageDiv.style.display = 'none';
  }, 5000);
  if (isError) {
    messageDiv.style.backgroundColor = '#ef4444';
  } else {
    messageDiv.style.backgroundColor = '#10b981';
  }
}

const btnSignUp = async () => {
  const email = document.getElementById('emailReg').value.trim();
  const password = document.getElementById('passwordReg').value.trim();
  const firstName = document.getElementById('fName').value.trim();
  const lastName = document.getElementById('lName').value.trim();
  const username = document.getElementById('username').value.trim();
  const dob = document.getElementById('dob').value;
  const gender = document.getElementById('gender').value;

  // 1. Validation check
  if (!email || !password || !firstName || !lastName || !username || !dob || !gender) {
    showMessage('Please fill in all required fields.', 'signUpMessage', true);
    return; // Early exit to prevent nesting
  }

  // 2. Normalize username for document ID (e.g., "JohnDoe" -> "johndoe")
  // This prevents someone from registering "JohnDoe" if "johndoe" already exists.
  const usernameDocId = username.toLowerCase();
  const emailDocId = email.toLowerCase();


  try {
    // 3. Check if username already exists in Firestore
    const usernameRef = doc(db, "usernames", usernameDocId);
    const emailRef = doc(db, "emails", emailDocId);
    const usernameSnap = await getDoc(usernameRef);

    if (usernameSnap.exists()) {
      showMessage('This username is already taken. Please choose another.', 'signUpMessage', true);
      return; // Stop execution right here
    }

    // 4. Username is free -> Create the Auth user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userData = {
      email: email,
      firstName: firstName,
      lastName: lastName,
      username: `@${username.toLowerCase()}`, // Keeps your preferred display formatting
      dob: dob,
      gender: gender
    };

    // 5. Save to "users" collection using the UID
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, userData);

    // 6. Lock the username in the "usernames" collection
    // Storing the UID here helps if you ever need to reverse-lookup a user by username
    await setDoc(usernameRef, { uid: user.uid, username: `@${username}` });
    await setDoc(emailRef, { uid: user.uid, status: "verified", email: `${email}` });

    // 7. Success & Redirect
    showMessage('Account created successfully! Redirecting to login...', 'signUpMessage', false);
    
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500); // Brief delay so the user can read the success message

  } catch (error) {
    console.log("Signup error: ", error);
    
    // Handle specific Firebase Auth errors
    if (error.code === 'auth/email-already-in-use') {
      showMessage('This email is already in use. Please use a different email.', 'signUpMessage', true);
    } else {
      showMessage('An error occurred while creating your account.', 'signUpMessage', true);
    }
  }
};

const btnSignIn = () => {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
 
if (!email || !password) {
  showMessage('Please fill in all required fields.', 'signInMessage', true);
} else{
  signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    const user = userCredential.user;
    localStorage.setItem('nexusUserId', user.uid);
    showMessage('Login successful! Redirecting to dashboard...', 'signInMessage', false);
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 2000);
  })
  .catch((error) => {
    const errorCode = error.code;
    if (errorCode === 'auth/invalid-credential') {
      showMessage('Invalid credentials. Please check your email and password.', 'signInMessage', true);
    } else {
      showMessage('An error occurred during login. Please try again.', 'signInMessage', true);
    }
  });
}
}

const btnSignInGoogle = () => {
  signInWithPopup(auth, provider)
      .then(async (result) => {
        const user = result.user;
        console.log(user);
        // const email = user.email.toLowerCase();
        const userData = {
          email: `${user.email}`,
          firstName: '',
          lastName: '',
          username: ``,
          dob: '',
          gender: ''
        };
          const emailRef = doc(db, "emails", user.email);
          const emailSnap = await getDoc(emailRef);

          if (emailSnap.exists()) {
              localStorage.setItem('nexusUserId', user.uid);
              showMessage('Login successful! Redirecting to dashboard...', 'signInMessage', false);
              setTimeout(() => {
                window.location.href = 'dashboard.html';
              }, 2000);
          } else {
            const parts = `${user.displayName}`.split(" ");

            const fname = parts.shift();
            const lname = parts.join(" ");
            userData.email = user.email;
            userData.firstName = fname;
            userData.lastName = lname;

            const batch = writeBatch(db);

              const userRef = doc(db, "users", user.uid);
              batch.set(userRef, userData);

              batch.set(emailRef, {uid: user.uid, status: "verified", email: `${user.email}`});

              await batch.commit();

              localStorage.setItem('nexusUserId', user.uid);
              showMessage('Login with Google successful! Redirecting to dashboard...', 'signInMessage', false);
              setTimeout(() => {
                window.location.href = 'dashboard.html';
              }, 2000);
          }

      }).catch((error) => {
    const errorCode = error.code;
    console.log(errorCode)
  });
}

window.btnSignUp = btnSignUp;
window.btnSignIn = btnSignIn;
window.btnSignInGoogle = btnSignInGoogle;
// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";
  import { getAuth, onAuthStateChanged, updateProfile, verifyBeforeUpdateEmail, updatePassword, signOut } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
  import { getFirestore, onSnapshot, updateDoc, setDoc, getDoc, writeBatch, doc } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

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
  const user = auth.currentUser;

  const welcomeText = document.getElementById('welcomeText');
  const fName = document.getElementById('profFirstName');
  const lName = document.getElementById('profLastName');
  const username = document.getElementById('profUsername');
  const dob = document.getElementById('profDob');
  const gender = document.getElementById('profGender');
  const email = document.getElementById('profEmail');

  const cachedUser = JSON.parse(localStorage.getItem("nexusUser"));

if (cachedUser) {
    welcomeText.textContent = `Welcome back, ${cachedUser.firstName}`;
    fName.value = cachedUser.firstName || "";
    lName.value = cachedUser.lastName || "";
    username.value = cachedUser.username || "";
    dob.value = cachedUser.dob || "";
    gender.value = cachedUser.gender || "";
    email.value = cachedUser.email || "";
}

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        localStorage.removeItem("nexusUserId");
        localStorage.removeItem("nexusUser");
        window.location.replace("login.html");
        return;
    }

    const userRef = doc(db, "users", user.uid);

    onSnapshot(userRef, async (docSnap) => {

        if (!docSnap.exists()) return;

        let userData = docSnap.data();

        if (user.email !== userData.email) {

            await updateDoc(userRef, {
                email: user.email
            });

            //Automated Update of the Email Address under emails
          const emailRef = doc(db, "emails", userData.email);

          onSnapshot(emailRef, async (docS) => {

            if (!docS.exists()) return;

            let uData = docS.data();
            const batch = writeBatch(db);

            if (user.email !== uData.email) {
              const newEmailRef = doc(db, "emails", `${user.email}`);
              batch.set(newEmailRef, { uid: user.uid, status: 'verified', email: `${user.email}` });

              if (`${uData.email}`) {
                const oldEmailRef = doc(db, "emails", uData.email);
                batch.delete(oldEmailRef);
              }

              await batch.commit();
            }
          });

            userData.email = user.email;
        }

        welcomeText.textContent = `Welcome back, ${userData.firstName}`;
        fName.value = userData.firstName || "";
        lName.value = userData.lastName || "";
        username.value = userData.username || "";
        dob.value = userData.dob || "";
        gender.value = userData.gender || "";
        email.value = userData.email || "";

        localStorage.setItem(
            "nexusUser",
            JSON.stringify(userData)
        );

    });

});

 // Dashboard Tab Switching & Profile Logic
  const navOverview = document.getElementById('navOverview');
  const navProfile = document.getElementById('navProfile');
  const navSettings = document.getElementById('navSettings');
  const overviewTab = document.getElementById('overviewTab');
  const profileTab = document.getElementById('profileTab');
  const settingsTab = document.getElementById('settingsTab');

  if (navOverview && navProfile && navSettings && overviewTab && profileTab && settingsTab) {
    navOverview.addEventListener('click', (e) => {
      e.preventDefault();
      navOverview.classList.add('active');
      navProfile.classList.remove('active');
      navSettings.classList.remove('active');
      overviewTab.style.display = 'block';
      profileTab.style.display = 'none';
      settingsTab.style.display = 'none';
    });

    navProfile.addEventListener('click', (e) => {
      e.preventDefault();
      navProfile.classList.add('active');
      navOverview.classList.remove('active');
      navSettings.classList.remove('active');
      profileTab.style.display = 'block';
      overviewTab.style.display = 'none';
      settingsTab.style.display = 'none';
    });

    navSettings.addEventListener('click', (e) => {
      e.preventDefault();
      navSettings.classList.add('active');
      navOverview.classList.remove('active');
      navProfile.classList.remove('active');
      settingsTab.style.display = 'block';
      overviewTab.style.display = 'none';
      profileTab.style.display = 'none';
    });
  }

  const btnCancelEdit = () => {
    navOverview.click();
  }

  const logoutBtn = () => {
    signOut(auth)
    .then(() => {
    localStorage.removeItem('nexusUserId');
    localStorage.removeItem("nexusUser");
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 500)
    }).catch((error) => {
      console.error("Error during logout: ", error);
    });

  }

const btnEditUserData = async () => {
  const loggedInUserId = localStorage.getItem('nexusUserId');
  const msg = document.getElementById('profileSaveMsg');

  // Helper helper to handle your alert UI toasts smoothly
  const showToast = (text) => {
    msg.textContent = text;
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 2000);
  };

  if (!loggedInUserId) {
    console.log("No user is currently logged in.");
    return;
  }

  const rawUsername = username.value.trim().toLowerCase();
  const firstName = fName.value.trim();
  const lastName = lName.value.trim();
  const dateOfBirth = dob.value;
  const userGender = gender.value;

  // 1. Input Validations
  if (!firstName || !lastName || !rawUsername || !dateOfBirth || !userGender) {
    showToast("Please fill in all required fields.");
    return;
  }

  if (rawUsername.charAt(0) !== '@') {
    showToast("Username must start with '@'.");
    return;
  }

  try {
    // 2. Fetch current profile data to check what their existing username is
    const userDocRef = doc(db, "users", loggedInUserId);
    const userSnap = await getDoc(userDocRef);

    if (!userSnap.exists()) {
      showToast("Profile records not found.");
      return;
    }

    const currentUserData = userSnap.data();
    const oldUsername = currentUserData.username; // e.g. "@johndoe"

    // Normalize both configurations for document lookup (stripping '@' and lowercasing)
    const newUsernameId = rawUsername.replace('@', '').toLowerCase();
    const oldUsernameId = oldUsername ? oldUsername.replace('@', '').toLowerCase() : null;

    // Initialize a atomic Firestore batch write
    const batch = writeBatch(db);
    let usernameChanged = oldUsernameId !== newUsernameId;

    // 3. Handle Username Availability Check if it's a new username
    if (usernameChanged) {
      const newUsernameRef = doc(db, "usernames", newUsernameId);
      const newUsernameSnap = await getDoc(newUsernameRef);

      if (newUsernameSnap.exists()) {
        showToast("This username is already taken. Please choose another.");
        return; // Halt process completely
      }

      // Claim the new username slot in the batch
      batch.set(newUsernameRef, { uid: loggedInUserId, username: rawUsername });

      // Free up the old username slot if it existed
      if (oldUsernameId) {
        const oldUsernameRef = doc(db, "usernames", oldUsernameId);
        batch.delete(oldUsernameRef);
      }
    }

    // 4. Stage main profile document updates inside the batch
    const updatedUserData = {
      firstName: firstName,
      lastName: lastName,
      username: rawUsername,
      dob: dateOfBirth,
      gender: userGender
    };
    batch.update(userDocRef, updatedUserData);

    // 5. Execute all database writes concurrently
    await batch.commit();

    // 6. Update Firebase Auth Display Name Client Profile 
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, {
        displayName: `${firstName} ${lastName}`
      });
    }

    // 7. Update UI Layout Elements
    welcomeText.innerHTML = `Welcome back, ${firstName}`;
    showToast("Profile updated successfully!");

  } catch (error) {
    console.error("Error saving user data to Firestore: ", error);
    showToast("An error occurred while saving your profile.");
  }
};


const btnEditEmail = async () => {
  const loggedInUserId = localStorage.getItem('nexusUserId');
  const msg = document.getElementById('emailSaveMsg');

  const showToast = (text) => {
    msg.textContent = text;
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 3000);
  };

  if (!loggedInUserId) {
    console.log("No user is currently logged in.");
    return;
  }

  const newEmail = email.value.trim().toLowerCase(); // Always lowercase emails
  if (!newEmail) {
    showToast("Please enter a valid email address.");
    return;
  }

  // Prevent users from re-submitting their own current email
  if (newEmail === auth.currentUser.email.toLowerCase()) {
    showToast("This is already your current email address.");
    return;
  }

  try {
    // 1. Check if the email document exists in your custom Firestore registry
    const emailDocRef = doc(db, "emails", newEmail);
    const emailSnap = await getDoc(emailDocRef);

    if (emailSnap.exists()) {
      const emailData = emailSnap.data();
      // If it exists and belongs to someone else, block them
      if (emailData.uid !== loggedInUserId) {
        showToast("This email is already registered to another account.");
        return;
      }
    }

    // 2. Trigger the Firebase Auth verification email
    await verifyBeforeUpdateEmail(auth.currentUser, newEmail);

    showToast("A verification link has been sent to your new email. Please verify it to complete the update.");

    // 3. Reserve the email as "pending" so no other user can take it
    // const cachedU = JSON.parse(localStorage.getItem("nexusUser"));
    //
    // const eDocRef = doc(db, "emails", cachedU.email);
    // await updateDoc(eDocRef, {
    //   status: "pending",
    // });

  } catch (error) {
    console.error("Email update workflow error:", error);

    if (error.code === 'auth/requires-recent-login') {
      showToast("Security notice: Please log out and log back in to change your email address.");
      setTimeout(() => {
        logoutBtn(); 
      }, 2500);
    } else if (error.code === 'auth/invalid-new-email') {
        showToast("The email format entered is invalid.");             
    } else {
        showToast("An error occurred. Please try again later.");
        console.log(error.code);
    }
  }
};

  const btnEditPassword = () => {
    const loggedInUserId = localStorage.getItem('nexusUserId');
    const newPassword = document.getElementById('profPassword');
    const newCPassword = document.getElementById('profCPassword');
    const msg = document.getElementById('passwordSaveMsg');

    if (loggedInUserId) {

      if(newPassword.value ===''|| newCPassword.value ==='') {
        msg.textContent = "Please fill in all password fields.";
        msg.style.display = 'block';
        setTimeout(() => {
          msg.style.display = 'none';
        }, 2000)
      } else {
      if (newPassword.value !== newCPassword.value) {
        msg.textContent = "Passwords do not match. Please try again.";
        msg.style.display = 'block';
        setTimeout(() => {
          msg.style.display = 'none';
        }, 2000)
      } else { 

        updatePassword(auth.currentUser, newPassword.value.trim())
        .then(() => {
          msg.textContent = "Password updated successfully!";
          msg.style.display = 'block';
        setTimeout(() => {
          msg.style.display = 'none';
        }, 2000) 
        })
        .catch((error) => {
          if (error.code === 'auth/password-does-not-meet-requirements') {
            msg.textContent = "Password does not meet requirements. Must be alphanumeric and have special characters.";
            msg.style.display = 'block';
            setTimeout(() => {
            msg.style.display = 'none';
           }, 2000)
          } else if (error.code === 'auth/requires-recent-login') {
            msg.textContent = "Please log out and log back in to change your password.";
            msg.style.display = 'block';
            setTimeout(() => {
              msg.style.display = 'none';
            }, 2000)
          } else {
          console.error(error.code);
          }
        });
      }
      }
    } else {
      console.log("No user is currently logged in.");
    }
  }

  window.btnCancelEdit = btnCancelEdit;
  window.logoutBtn = logoutBtn;
  window.btnEditUserData = btnEditUserData;
  window.btnEditEmail = btnEditEmail;
  window.btnEditPassword = btnEditPassword;
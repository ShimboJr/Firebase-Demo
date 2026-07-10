// onAuthStateChanged(auth, async (user) => {

//   const loggedInUserId = localStorage.getItem('nexusUserId');
//   if (loggedInUserId) {

//     if (user === null) {
//         console.log("No authenticated user.");
//         localStorage.removeItem('nexusUserId');
//         setTimeout(() => {
//           window.location.href = 'login.html';
//         }, 500)
//     }

//     try {
//         await reload(user);

//     const userRef = doc(db, "users", loggedInUserId);
//     const snap = await getDoc(userRef);

//     if (snap.exists()) {
//     const firestoreEmail = snap.data().email;
//     const authEmail = auth.currentUser.email;

//     if (firestoreEmail !== authEmail) {
//         await updateDoc(userRef, {
//             email: authEmail
//         });

//         console.log("Firestore email synchronized.");
//     }
//     }
//     } catch (error) {
//         console.log(error);
//     }

//     const docRef = doc(db, "users", loggedInUserId);
//     getDoc(docRef)
//       .then((docSnap) => {
//         if (docSnap.exists()) {
//           const userData = docSnap.data();

//           welcomeText.innerHTML = `Welcome back, ${userData.firstName}`;
//           fName.value = userData.firstName || '';
//           lName.value = userData.lastName || '';
//           username.value = userData.username || '';
//           dob.value = userData.dob || '';
//           gender.value = userData.gender || '';
//           email.value = userData.email || '';

//         } else {
//           console.log("No such document found!");
//         }

//       })
//       .catch((error) => {
//         console.error("Error fetching user data: ");
//       });
//   } else {
//     console.log("No user is currently logged in.");
//   }
// })

  // const btnEditEmail = async () => {
  //   const loggedInUserId = localStorage.getItem('nexusUserId');
  //   if (loggedInUserId) {
  //     const docRef = doc(db, "users", loggedInUserId);
  //     const userData = {
  //     email: email.value.trim(),
  //     };
  //     updateDoc(docRef, userData)
  //     .then(() => {

  //       const newEmail = email.value.trim();
  //       updateEmail(auth.currentUser, newEmail)
  //       .then(() => {
  //         // Email updated!
  //         // ...
  //       })
  //       .catch((error) => {
  //          console.log(error);
  //         console.log(error.code);
  //         console.log(error.message);
  //       });
  //       const msg = document.getElementById('emailSaveMsg');
  //       msg.style.display = 'block';
  //       setTimeout(() => {
  //         msg.style.display = 'none';
  //       }, 3000)
  //     })
  //     .catch((error) => {
  //       console.error("Error saving user data to Firestore: ", error);
  //     });
  //   } else {
  //     console.log("No user is currently logged in.");
  //   }
  // }

  // const btnSignUp = () => {
// const email = document.getElementById('emailReg').value.trim();
// const password = document.getElementById('passwordReg').value.trim();
// const firstName = document.getElementById('fName').value.trim();
// const lastName = document.getElementById('lName').value.trim();
// const username = document.getElementById('username').value.trim();
// const dob = document.getElementById('dob').value;
// const gender = document.getElementById('gender').value;

// if (!email || !password || !firstName || !lastName || !username || !dob || !gender) {
//   showMessage('Please fill in all required fields.', 'signUpMessage', true);
// } else{
//   createUserWithEmailAndPassword(auth, email, password)
//   .then((userCredential) => {
//     const user = userCredential.user;
//     const userData = {
//       email: email,
//       firstName: firstName,
//       lastName: lastName,
//       username: `@${username}`,
//       dob: dob,
//       gender: gender
//     };
//     showMessage('Account created successfully! Redirecting to login...', 'signUpMessage', false);
//     const docRef = doc(db, "users", user.uid);
//     const uRef = doc(db, "usernames", user.uid);
//     setDoc(docRef, userData)
//       .then(() => {
//         setDoc(uRef, { username: `@${username}` })
//           .then(() => {
//             window.location.href = 'login.html';
//           })
//           .catch((error) => {
//             console.error("Error saving username to Firestore: ", error);
//           });
//       })
//       .catch((error) => {
//         console.error("Error saving user data to Firestore: ", error);
//       });

//   })
//   .catch((error) => {
//     const errorCode = error.code;
//     if (errorCode === 'auth/email-already-in-use') {
//       showMessage('This email is already in use. Please use a different email.', 'signUpMessage', true);
//     } else {
//       showMessage('An error occurred while creating your account.', 'signUpMessage', true);
//     }
//   });

// }

// }

 // const btnEditUserData = () => {
  //   const loggedInUserId = localStorage.getItem('nexusUserId');
  //   const msg = document.getElementById('profileSaveMsg');

  //   if (loggedInUserId) {
  //     if (!fName.value || !lName.value || !username.value || !dob.value || !gender.value) {
  //       msg.textContent = "Please fill in all required fields.";
  //       msg.style.display = 'block';
  //       setTimeout(() => {
  //         msg.style.display = 'none';
  //       }, 2000)
  //     } else if (username.value.trim().charAt(0) !== '@') {
  //       msg.textContent = "Username must start with '@'.";
  //       msg.style.display = 'block';
  //       setTimeout(() => {
  //         msg.style.display = 'none';
  //       }, 2000)
  //     } else { 
  //     const docRef = doc(db, "users", loggedInUserId);
  //     const userData = {
  //     firstName: fName.value.trim(),
  //     lastName: lName.value.trim(),
  //     username: username.value.trim(),
  //     dob: dob.value,
  //     gender: gender.value  
  //     };
  //     updateDoc(docRef, userData)
  //     .then(() => {

  //       updateProfile(auth.currentUser, {
  //         displayName: `${fName.value.trim()} ${lName.value.trim()}`
  //       })
  //       .then(() => {

  //       })
  //       .catch((error) => {

  //       });

  //         welcomeText.innerHTML = `Welcome back, ${fName.value.trim()}`;
  //         msg.textContent = "Profile updated successfully!";
  //         msg.style.display = 'block';
  //         setTimeout(() => {
  //           msg.style.display = 'none';
  //         }, 2000)
  //     })
  //     .catch((error) => {
  //       console.error("Error saving user data to Firestore: ", error);
  //     });
      
  //     }
  //   } else {
  //     console.log("No user is currently logged in.");
  //   }
  // }


  // const btnEditEmail = async () => {
  //   const loggedInUserId = localStorage.getItem('nexusUserId');
  //   const msg = document.getElementById('emailSaveMsg');
  
  //   if (loggedInUserId) {
  
  //     try {
  //         const newEmail = email.value.trim();
  
  //         await verifyBeforeUpdateEmail(auth.currentUser, newEmail);
  
  //                   msg.textContent = "A verification link has been sent to your new email address. Please verify it before continuing.";
  //             msg.style.display = 'block';
  //             setTimeout(() => {
  //               msg.style.display = 'none';
  //             }, 2000)
    
  //     } catch (error) {
  //        if (error.code === 'auth/email-already-in-use') {
  //             msg.textContent = "This email is already taken by another account.";
  //             msg.style.display = 'block';
  //             setTimeout(() => {
  //               msg.style.display = 'none';
  //             }, 2000)
  //           } else if (error.code === 'auth/requires-recent-login') {
  //             msg.textContent = "Please log out and log back in to change your email address.";
  //             msg.style.display = 'block';
  //             setTimeout(() => {
  //               msg.style.display = 'none';
  //               logoutBtn();
  //             }, 2000)
  //           } else if (error.code === 'auth/invalid-new-email') {
  //             msg.textContent = "The email format entered is invalid.";
  //             msg.style.display = 'block';
  //             setTimeout(() => {
  //               msg.style.display = 'none';
  //             }, 2000)
  //           } else {
  //           console.log(error.code);
  //           }
  //     }
  // } else {
  //       console.log("No user is currently logged in.");
  //     }
  
  // }



const emailRef = doc(db, "emails", userData.email);

await onSnapshot(emailRef, async (docS) => {

    if (!docS.exists()) return;

    let uData = docS.data();
    const batch = writeBatch(db);

    if (user.email !== uData.email) {
        const newEmailRef = doc(db, "emails", `${user.email}`);
        batch.set(newUserEmailRef, { uid: loggedInUserId, status: 'verified', email: `${user.email}` });

        if (`${uData.email}`) {
            const oldEmailRef = doc(db, "emails", uData.email);
            batch.delete(oldEmailRef);
        }

        await batch.commit();
    }
});
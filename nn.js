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
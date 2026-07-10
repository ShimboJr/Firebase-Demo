document.addEventListener('DOMContentLoaded', () => {
  
  // Login Form Handling
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      let isValid = true;

      // Basic validation
      if (!email || !email.includes('@')) {
        document.getElementById('emailGroup').classList.add('error');
        isValid = false;
      } else {
        document.getElementById('emailGroup').classList.remove('error');
      }

      if (!password || password.length < 6) {
        document.getElementById('passwordGroup').classList.add('error');
        isValid = false;
      } else {
        document.getElementById('passwordGroup').classList.remove('error');
      }

      if (isValid) {
        // Mock login
        const btn = loginForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Logging in...';
        btn.disabled = true;

        setTimeout(() => {
          // Store a mock user
          localStorage.setItem('nexusUser', JSON.stringify({ email: email, name: email.split('@')[0] }));
          window.location.href = 'dashboard.html';
        }, 800);
      }
    });
  }

  // Register Form Handling
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get fields
      const fields = ['firstName', 'lastName', 'username', 'dob', 'gender', 'emailReg', 'passwordReg'];
      let isValid = true;
      let userData = {};

      fields.forEach(field => {
        const input = document.getElementById(field);
        const group = document.getElementById(field + 'Group') || document.getElementById(field.replace('Reg', 'GroupReg')); // Handling ID differences
        
        if (!input.value) {
          if (group) group.classList.add('error');
          isValid = false;
        } else {
          if (group) group.classList.remove('error');
          userData[field] = input.value;
          
          // Specific validations
          if (field === 'emailReg' && !input.value.includes('@')) {
            if (group) group.classList.add('error');
            isValid = false;
          }
          if (field === 'passwordReg' && input.value.length < 6) {
            if (group) group.classList.add('error');
            isValid = false;
          }
        }
      });

      if (isValid) {
        const btn = registerForm.querySelector('button');
        btn.innerText = 'Creating Account...';
        btn.disabled = true;

        setTimeout(() => {
          localStorage.setItem('nexusUser', JSON.stringify({ 
            email: userData.emailReg, 
            name: userData.firstName,
            firstName: userData.firstName,
            lastName: userData.lastName,
            username: userData.username,
            dob: userData.dob,
            gender: userData.gender
          }));
          window.location.href = 'dashboard.html';
        }, 1000);
      }
    });
  }

  // Dashboard Handling
  const welcomeText = document.getElementById('welcomeText');
  const logoutBtn = document.getElementById('logoutBtn');

  if (welcomeText) {
    const user = JSON.parse(localStorage.getItem('nexusUser'));
    if (user && user.name) {
      // Capitalize first letter
      const name = user.name.charAt(0).toUpperCase() + user.name.slice(1);
      welcomeText.innerText = `Welcome back, ${name}`;
    } else {
      // Redirect to login if not authenticated (mock)
      window.location.href = 'login.html';
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('nexusUser');
      window.location.href = 'login.html';
    });
  }

  // Dashboard Tab Switching & Profile Logic
  const navOverview = document.getElementById('navOverview');
  const navProfile = document.getElementById('navProfile');
  const overviewTab = document.getElementById('overviewTab');
  const profileTab = document.getElementById('profileTab');
  const profileForm = document.getElementById('profileForm');

  if (navOverview && navProfile && overviewTab && profileTab) {
    navOverview.addEventListener('click', (e) => {
      e.preventDefault();
      navOverview.classList.add('active');
      navProfile.classList.remove('active');
      overviewTab.style.display = 'block';
      profileTab.style.display = 'none';
    });

    navProfile.addEventListener('click', (e) => {
      e.preventDefault();
      navProfile.classList.add('active');
      navOverview.classList.remove('active');
      profileTab.style.display = 'block';
      overviewTab.style.display = 'none';
      
      // Load user data into form
      const user = JSON.parse(localStorage.getItem('nexusUser'));
      if (user) {
        if(user.firstName) document.getElementById('profFirstName').value = user.firstName;
        if(user.lastName) document.getElementById('profLastName').value = user.lastName;
        if(user.username) document.getElementById('profUsername').value = user.username;
        if(user.dob) document.getElementById('profDob').value = user.dob;
        if(user.gender) document.getElementById('profGender').value = user.gender;
        if(user.email) document.getElementById('profEmail').value = user.email;
      }
    });

    if(profileForm) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem('nexusUser')) || {};
        user.firstName = document.getElementById('profFirstName').value;
        user.lastName = document.getElementById('profLastName').value;
        user.username = document.getElementById('profUsername').value;
        user.dob = document.getElementById('profDob').value;
        user.gender = document.getElementById('profGender').value;
        user.email = document.getElementById('profEmail').value;
        user.name = user.firstName; // update display name
        
        localStorage.setItem('nexusUser', JSON.stringify(user));
        
        const msg = document.getElementById('profileSaveMsg');
        msg.style.display = 'block';
        setTimeout(() => msg.style.display = 'none', 3000);
        
        // Update welcome text
        const welcomeText = document.getElementById('welcomeText');
        if(welcomeText && user.name) {
          const name = user.name.charAt(0).toUpperCase() + user.name.slice(1);
          welcomeText.innerText = `Welcome back, ${name}`;
        }
      });
      
      const btnCancelEdit = document.getElementById('btnCancelEdit');
      if (btnCancelEdit) {
        btnCancelEdit.addEventListener('click', () => {
          navOverview.click(); // go back to overview
        });
      }
    }
  }
});

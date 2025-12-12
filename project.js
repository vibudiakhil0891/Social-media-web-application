// Redirect to login if not logged in
if (window.location.pathname.includes('index.html') && !localStorage.getItem('currentUser')) {
    window.location.href = "login.html";
}

// Show logged in user info
if (localStorage.getItem('currentUser') && window.location.pathname.includes('index.html')) {
    document.getElementById('userInfo').innerText =
        "Logged in as: " + localStorage.getItem('currentUser');
}

// Register
function register() {
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    if (!username || !password) return alert('Fill all fields');

    let users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[username]) return alert('User already exists');

    users[username] = { password: password, posts: [] };
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registered! Login now.');
    window.location.href = 'login.html';
}

// Login
function login() {
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;

    let users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[username] && users[username].password === password) {
        localStorage.setItem('currentUser', username);
        window.location.href = 'index.html';
    } else {
        alert('Invalid credentials');
    }
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Create Post
function createPost() {
    let content = document.getElementById('postContent').value;
    if (!content) return alert('Enter something to post');

    let username = localStorage.getItem('currentUser');
    let users = JSON.parse(localStorage.getItem('users'));
    let post = { content: content, likes: 0 };
    users[username].posts.unshift(post);
    localStorage.setItem('users', JSON.stringify(users));
    document.getElementById('postContent').value = '';
    loadFeed();
}

// Load Feed
function loadFeed() {
    let feedDiv = document.getElementById('feed');
    if (!feedDiv) return;
    feedDiv.innerHTML = '';

    let users = JSON.parse(localStorage.getItem('users') || '{}');
    for (let user in users) {
        users[user].posts.forEach((post, index) => {
            let div = document.createElement('div');
            div.className = 'post';
            div.innerHTML = `<strong>${user}</strong>: ${post.content} 
            <button onclick="likePost('${user}', ${index})">Like (${post.likes})</button>`;
            feedDiv.appendChild(div);
        });
    }
}

// Like Post
function likePost(user, index) {
    let users = JSON.parse(localStorage.getItem('users'));
    users[user].posts[index].likes += 1;
    localStorage.setItem('users', JSON.stringify(users));
    loadFeed();
}

// Load feed automatically on index page
loadFeed();

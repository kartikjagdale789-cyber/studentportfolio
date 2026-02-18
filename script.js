let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function displayPosts() {

    const postDiv = document.getElementById("posts");

    postDiv.innerHTML = "";

    posts.forEach((post, index) => {

        const div = document.createElement("div");

        div.className = "post";

        div.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button class="delete" onclick="deletePost(${index})">
                Delete
            </button>
        `;

        postDiv.appendChild(div);
    });
}

function addPost() {

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if(title === "" || content === "") {
        alert("Fill all fields");
        return;
    }

    posts.push({ title, content });

    savePosts();

    displayPosts();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

function deletePost(index) {

    posts.splice(index, 1);

    savePosts();

    displayPosts();
}

displayPosts();

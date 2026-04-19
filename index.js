// github.js

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function getGitHubUser(username) {
  const url = `https://api.github.com/users/${username}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("User not found");
    }

    const data = await response.json();

    console.log("\nGitHub User Details:\n");
    console.log("Name:", data.name);
    console.log("Username:", data.login);
    console.log("Followers:", data.followers);
    console.log("Following:", data.following);
    console.log("Public Repos:", data.public_repos);
    console.log("Bio:", data.bio);
    console.log("Profile Link:", data.html_url);
  } catch (error) {
    console.log(error.message);
  } finally {
    rl.close();
  }
}

rl.question("Enter GitHub username: ", function (username) {
  getGitHubUser(username);
});

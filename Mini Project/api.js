// API of the Project

// for profile

export async function profile(username) {
  try {
    let data = await fetch(`https://api.github.com/users/${username}`);
    let extractedData = await data.json();
    // console.log(extractedData);
    if (Object.hasOwn(extractedData, "name") === true) {
      console.log(`Name: ${extractedData.name}`);
    } else {
      console.log("Not Set");
    }
    if (Object.hasOwn(extractedData, "bio") === true) {
      console.log(`Bio: ${extractedData.bio}`);
    } else {
      console.log("Not Set");
    }
    console.log(`Followers: ${extractedData.followers}`);
    console.log(`Following: ${extractedData.following}`);
    console.log(`Total Public Repo: ${extractedData.public_repos}`);
  } catch (error) {
    console.log(error);
  }
}

export async function repo(username) {
  try {
    let data = await fetch(`https://api.github.com/users/${username}/repos`);
    let extractData = await data.json();
    let obj = extractData[0];
    console.log(obj.name);
  } catch (error) {
    console.log(error);
  }
}

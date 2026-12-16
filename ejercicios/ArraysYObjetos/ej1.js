const godofredo = {
  username: "godofredo_23",
  bio: "",
  website: null,
  followers: 1280,
  isVerified: false,
  posts: [
    { id: 1, caption: "Primer día en el máster 🤓", likes: 87 },
    { id: 2, caption: "", likes: 152 },
    { id: 3, caption: "Domingo de paella", likes: 61 },
  ],
};
const rutofisio = {
  username: "rutofisio.fit",
  bio: "Entreno, como, repito 💪",
  website: "https://rutofisio.fit",
  followers: 0,
  isVerified: true,
  posts: [],
};

//1
function getUsernameText(profile) {
    return `@` + profile.username;
}
console.log(getUsernameText(godofredo));
console.log(getUsernameText(rutofisio));

//2
function getBioText(profile) {
    if(profile.bio.length === 0){
        return 'Sin biografía';
    } else {
        return profile.bio;
    }
}
console.log(getBioText(godofredo));
console.log(getBioText(rutofisio));

//3
function getWebsiteText(profile) {
    if(profile.website === null){
        return 'Sin enlace';
    } else {
        return profile.website;
    }
}
console.log(getWebsiteText(godofredo));
console.log(getWebsiteText(rutofisio));

//4
function getTotalLikes(profile) {
    let totalLikes = 0;
    profile.posts.forEach(function (post) {
        totalLikes += post.likes;
    });
    return totalLikes;
}
console.log(getTotalLikes(godofredo));
console.log(getTotalLikes(rutofisio));

//5
function countPostsWithoutCaption(profile) {
    let postsNoCaption = 0;
    if (profile.posts.length === 0) {
        return postsNoCaption;
    }
    profile.posts.forEach(function (post) {
        if (post.caption.length === 0) {
            postsNoCaption++;
        }
    });
    return postsNoCaption;
}
console.log(countPostsWithoutCaption(godofredo));
console.log(countPostsWithoutCaption(rutofisio));

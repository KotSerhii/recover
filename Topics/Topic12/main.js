{

    //===================== Promise race, all, any======================================//

    const users = fetch('https://jsonplaceholder.typicode.com/users')
        .then(value => value.json())

    const posts = fetch('https://jsonplaceholder.typicode.com/posts')
        .then(value => value.json())

    Promise.all([users,posts]).then(result=>{     // async operation union in one promise
       let[users,posts]=result;
        for (const user of users) {
            user.posts=[];
            for (const post of posts) {
                if(user.id===post.userId){
                    user.posts.push(post);
                }
            }
        }
        console.log(users);
    });

    Promise.race([users,posts]).then(result=> console.log(result))    // in result we get the first answer and it doesn`t matter whether the answer contains an error or not

    Promise.any([users,posts]).then(result=> console.log(result)) // we get first successful result from server

}
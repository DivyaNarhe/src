
// export default function UserComponent(){
//     const user = {
//         name: "Divya",
//         age: 25,
//         isLoggedIn: true,
//         profileComplete: true,
//         city: "",
//         experience: 4
//     };

//     const { name, age, isLoggedIn, profileComplete, city,experience} = user;
//     const compare = age == "25";
//     const strictCompare = age === "25";
//     const result =age >= 18 ? "user is adult" : "user is Minor"
//     const res = experience ?? 4;
//     let profileStatus;

//     if( profileComplete){
//         profileStatus= " Profile is complete."
//     }else{
//         profileStatus= "Profile is incomplete."
//     }
//     console.log("Compare:", compare);
//     console.log("strictCompare: ", strictCompare);
//     console.log("Experience: ", res);
//     return(
//         <>
//         <h1>Test</h1>  
//             { result}
//             { isLoggedIn && `Welcome ${name}` }
//             { city || "Guest"}
//            <p>{profileStatus}</p>
//         </>
  
// );
// }

export default function UserComponent() {
    const user = {
        name: "Divya",
        age: 25,
        isLoggedIn: true,
        profileComplete: false,
        city: "",
        experience: 0
    };

    const {
        name,
        age,
        isLoggedIn,
        profileComplete,
        city,
        experience
    } = user;

    // Ternary operator
    const result = age >= 18
        ? "User is adult"
        : "User is minor";

    // Logical AND
    const welcome = isLoggedIn && `Welcome ${name}`;

    // Logical OR
    const userCity = city || "Guest";

    // Nullish coalescing
    const exp = experience ?? 4;

    const result1 = experience || 4;
    const result2 = experience ?? 4;

    // If/else
    let profileStatus;

    if (profileComplete) {
        profileStatus = "Profile is complete";
    } else {
        profileStatus = "Profile is incomplete";
    }

    // Comparison operators
    const compare = age == "25";
    const strictCompare = age === "25";

    return (
        <>
            <h1>JavaScript Operators</h1>

            <p>{result}</p>
            <p>{welcome}</p>
            <p>{userCity}</p>
            <p>Experience: {exp}</p>
            <p>{profileStatus}</p>
            <p>Loose comparison: {String(compare)}</p>
            <p>Strict comparison: {String(strictCompare)}</p>
            {/* 0 is falsy, so || returns 4. */}
            <p>Result1 with ||: {result1}</p> 
            {/* 0 is neither null nor undefined, so ?? returns 0. */}
            <p>Result2 with ??: {result2}</p>
        </>
    );
}
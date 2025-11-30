let users = [
  { 
    name: "amisha rathore",
    bio : "im a nonchalant girl, calm, observant, and sometimes chaotic in a poetic way.",
    pic: "https://media.istockphoto.com/id/2170942447/photo/close-up-of-girl-green-eye.jpg?s=2048x2048&w=is&k=20&c=w62Jw8hAEPVu5oxUZpnkh4Ol5-PYpqm0U2PPITS603k="
  },

  { 
    name: "rhea kapoor",
    bio : "i am daydream, read, love quiet cafés, and analyze people more than I should.",
    pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
  }, 

  { 
    name: "rudra  malhotra",
    bio : "i laugh too loud, love too deeply, and never apologize for it.",
    pic: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
  },

  { 
    name: "amit bhardwaj",
    bio : "i’m equal parts logic and emotion — programmer by thought, poet by instinct.",
    pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
  },

  { 
    name: "mehak arora",
    bio : "i collect memories, not people — i care small but care intensely.",
    pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb"
  },

  { 
    name: "aisha siddiqui",
    bio : "the kind of person who listens more than she speaks — and notices everything.",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2"
  },

  { 
    name: "kriti verma",
    bio : "sarcastic on the outside, soft on the inside — like a toasted marshmallow.",
    pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
  }
];

function showcase(arr){
    arr.forEach(function(user){
        let card = document.createElement("div");
        card.className = "card";

        let img = document.createElement("img");
        img.className = "bg-img";
        img.src = user.pic;
        img.alt = "";

        let blur = document.createElement("div");
        blur.className = "blurred-layer";

        let content = document.createElement("div");
        content.className = "content";

        let h3 = document.createElement("h3");
        h3.textContent = user.name;

        let p = document.createElement("p");
        p.textContent = user.bio;

        content.appendChild(h3);
        content.appendChild(p);
 
        card.appendChild(img);
        card.appendChild(blur);
        card.appendChild(content);

        document.querySelector(".cards").appendChild(card);
    });
}

// IMPORTANT: call the function
showcase(users);
let inp = document.querySelector("input");
inp.addEventListener("input", function(){
    let newusers = users.filter((usr) =>{
        return usr.name.startsWith(inp.value);
    });
    document.querySelector(".cards").innerHTML = "";
    showcase(newusers); 
});
const inventors = {
    gosling: {
        name: "James Gosling",
        img: "images/james gosling.jpg",
        info: "James Gosling is known as the father of Java — he led the team at Sun Microsystems that created Java in the mid-1990s."
    },
    van_rossum: {
        name: "Guido van Rossum",
        img: "images/guido van rossum.jpg",
        info: "Guido van Rossum is the creator of the Python programming language. He was the 'Benevolent Dictator for Life' of Python until 2018. :contentReference[oaicite:0]{index=0}"
    },
    stroustrup: {
        name: "Bjarne Stroustrup",
        img: "images/bjrane stroustrup.jpg",
        info: "Bjarne Stroustrup designed and implemented C++, a language widely used for systems and application software. :contentReference[oaicite:1]{index=1}"
    },
    eich: {
        name: "Brendan Eich",
        img: "images/brendan eich.jpg",
        info: "Brendan Eich created JavaScript in 1995 and co-founded the Mozilla project. :contentReference[oaicite:2]{index=2}"
    },
    ritchie: {
        name: "Dennis Ritchie",
        img: "images/dennies ritchie.jpg",
        info: "Dennis Ritchie developed the C programming language and, along with Ken Thompson, co-created the UNIX operating system. :contentReference[oaicite:3]{index=3}"
    },
    thompson: {
        name: "Ken Thompson",
        img: "images/ken thompson.jpg",
        info: "Ken Thompson co-created UNIX and worked on early systems programming. He also contributed to other languages and OS research."
    },
    matsumoto: {
        name: "Yukihiro Matsumoto",
        img: "images/yukihiro matsumoto.jpg",
        info: "Yukihiro Matsumoto (\"Matz\") is the creator of the Ruby programming language. :contentReference[oaicite:4]{index=4}"
    },
    hopper: {
        name: "Grace Hopper",
        img: "images/grace hopper.jpg",
        info: "Grace Hopper was a pioneer in computer science and helped develop compilers and the language COBOL. :contentReference[oaicite:5]{index=5}"
    },
    wall: {
        name: "Larry Wall",
        img: "images/larry wall.jpg",
        info: "Larry Wall is the creator of the Perl programming language, first released in 1987."
    },
    mccarthy: {
        name: "John McCarthy",
        img: "images/john mccarthy.jpg",
        info: "John McCarthy coined the term 'Artificial Intelligence' and created the Lisp programming language in 1958. :contentReference[oaicite:6]{index=6}"
    }
};


function updateDisplay(){
    const sel = document.getElementById("inventorSelect");
    const key = sel.value;

    const photo = document.getElementById("inventorPhoto");
    const info = document.getElementById("inventorInfo");

    if ( key && inventors[key] ) {
        photo.src = inventors[key].img;
        photo.alt = inventors[key].name;
        info.textContent = inventors[key].info;
    } else {
        photo.src = "";
        photo.alt = "";
        info.textContent = "";
    }
}

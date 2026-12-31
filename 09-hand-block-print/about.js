/* EDIT THE ABOUT TEXT HERE. It updates every page. One line in quotes = one paragraph. */
const ABOUT=[
  "The Art Kommune is a unique organization conceptualised to comprehensively promote the infusion of Art into every spectrum of existence and life in our world. Our belief is that art and the expression of art brings harmony to the world and beautifies the inner soul.",
  "An art studio which creates, curates artworks and provides a platform to promote all the current and future artists from various fields."
];
ABOUT.forEach(t=>{const p=document.createElement('p');p.textContent=t;document.getElementById('about').append(p)});

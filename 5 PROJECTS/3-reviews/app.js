// local reviews data
const reviews = [
  {
    id: 1,
    name: 'susan smith',
    job: 'web developer',
    img: 'https://www.course-api.com/images/people/person-1.jpeg',
    text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
  },
  {
    id: 2,
    name: 'anna johnson',
    job: 'web designer',
    img: 'https://www.course-api.com/images/people/person-2.jpeg',
    text: 'Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.',
  },
  {
    id: 3,
    name: 'peter jones',
    job: 'intern',
    img: 'https://www.course-api.com/images/people/person-4.jpeg',
    text: 'Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.',
  },
  {
    id: 4,
    name: 'bill anderson',
    job: 'the boss',
    img: 'https://www.course-api.com/images/people/person-3.jpeg',
    text: 'Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic. ',
  },
];

const chehra = document.querySelector('.chehra');
const naam = document.getElementById('naam');
const kaam = document.getElementById('kaam');
const rev = document.getElementById('rev');

const prevBtn = document.querySelector('.leftBtn');
const nextBtn = document.querySelector('.rightBtn');
const randomBtn = document.querySelector('.randomBtn');


const showPerson = (person) => {
  chehra.src = person.img;
  naam.textContent = person.name;
  kaam.textContent = person.job;
  rev.textContent = person.text;
  console.log("click");
}

let currIndex = 0;
const peopleCount = reviews.length;

const updateIndex = function(curr){
  if(curr > 3){
    curr %= peopleCount;
  }
  else if(curr < 0){
    curr *= -1;
    curr++;
    curr%= peopleCount;
    curr = peopleCount-curr;
  }
  return curr;
}

nextBtn.addEventListener('click',() => {
  currIndex++;
  const index = updateIndex(currIndex);
  showPerson(reviews[index]);
});

prevBtn.addEventListener('click',() => {
  currIndex--;
  const index = updateIndex(currIndex);
  showPerson(reviews[index]);
});

randomBtn.addEventListener('click',() => {
  currIndex = Math.floor(Math.random()*4);
  const index = updateIndex(currIndex);
  showPerson(reviews[index]);
});

document.addEventListener("reef:signal", (event) => {
  console.log("[reef:signal]", event.detail, event);
});

document.addEventListener("reef:render", (event) => {
  console.log("[reef:render]", event);
});

// Create a signal object
let myStore = reef.store({
  greeting: 'Hello',
  name: 'World',
  cards: [],
  bag: { pocket: "?" }
}, {
  // setName, addCard, updateBag, setBag,
  setName(state, name) {
    state.name = name;
  },
  addCard(state, cardNo) {
    state.cards.push(cardNo);
  },
  setBag(state, obj) {
    state.bag = obj;
  },
  updateBag(state, k, v) {
    state.bag[k] = v;
  },

});


function myTemplate() {
  console.log("[myTemplate]");
  const state = myStore.value;
  let h = `<h1>Compd</h1>`;
  h += `<ul>`;
  h += `<li>Greeting: ${state.greeting}</l1>`;
  h += `<li>Name: ${state.name}</l1>`;
  h += `<li>Cards: ${state.cards.join(', ')}</l1>`;
  h += `<li>Bag: ${JSON.stringify(state.bag)}</l1>`;
  h += `<ul>`;
  return h;
}

// API: render(elementOrSelector, htmlStr, optionalEventFuncs) 
// Eg. reef.render("#app", `<h1>Hi</h1>`);

// API: component(elementOrSelector, templateFunc, options{events{},signals[]})  => {.start(), .stop(), .render()}
reef.component("#app", myTemplate, {});


// Automate a sequence of delayde changes to the data
const ops = [
  () => myStore.setName("Updated name"),
  () => myStore.addCard(42),
  () => myStore.updateBag("pocket", "ring"),
  () => myStore.setBag({ ins: "we hates it" }),
  () => myStore.setBag({ ins: "we hates it" }),
  () => myStore.updateBag("ins", "forever!"),
];

const delaySeconds = 2;
ops.forEach((fn, i) => {
  const t = (1 + i) * delaySeconds * 1000;
  setTimeout(() => fn(), t);
});

// ops.forEach(fn => fn());

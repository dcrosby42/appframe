
document.addEventListener("reef:signal", (event) => {
  console.log("[reef:signal]", event.detail);
});

document.addEventListener("reef:render", (event) => {
  console.log("[reef:render]", event);
});

// Create a signal object
let mySignal = reef.signal({
  greeting: 'Hello',
  name: 'World',
  cards: [],
  bag: { pocket: "?" }
});


function myTemplate() {
  console.log("[myTemplate]");
  const state = mySignal;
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
  () => mySignal.name = "Dang", // event.detail => {prop: 'name', value: 'Dang', action: 'set'}
  () => mySignal.cards.push(1), // event.detail => {prop: '0', value: 1, action: 'set'}
  () => mySignal.bag.pocket = "ring", // event.detail => {prop: 'pocket', value: 'ring', action: 'set'}
  () => mySignal.bag = { ins: "we hates it" }, // event.detail => {prop: 'bag', value: {ins: 'we hates it'}, action: 'set'}
  () => mySignal.bag = { ins: "we hates it" }, // WILL trigger reef:signal
  () => mySignal.bag.ins = "we hates it", // will NOT trigger reef:signal
];

const delaySeconds = 2;
ops.forEach((fn, i) => {
  const t = (1 + i) * delaySeconds * 1000;
  setTimeout(() => fn(), t);
});

// ops.forEach(fn => fn());

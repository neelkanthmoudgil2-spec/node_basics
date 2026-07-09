function greet(marks, subject) {
  console.log(
    `Hello ${this.name}, you have scored ${marks} marks in ${subject}.`,
  );
}

let obj = {
  name: "Ramesh",
};

greet.apply(obj, [90, "Hindi"]);

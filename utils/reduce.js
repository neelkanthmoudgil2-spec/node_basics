function execute() {
  const initialValue = 0;

  const arr = [1, 2, 3, 4, 5];

  const sum = arr.reduce((acc, val) => acc + val, initialValue);

  console.log(sum);
}

module.exports = execute;

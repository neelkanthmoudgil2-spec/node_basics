function buffer() {
  //   const size = 10;
  //   const safeBuffer = Buffer.alloc(10);
  //   const unSafeBuffer = Buffer.allocUnsafe(10);
  //   const dataBuffer = Buffer.from("I am cool!");

  //   console.log(`safeBuffer = ${safeBuffer}`);
  //   console.log(`unSafeBuffer = ${unSafeBuffer}`);
  //   console.log(`dataBuffer = ${dataBuffer}`);

  const userBuffer = Buffer.alloc(90);

  userBuffer.write("Name: Rahul");
  userBuffer.write("email: rahul@gamil.com", 20);

  userBuffer.write("age: 33", 65, 5);

  //   console.log(userBuffer.toString("utf-8"));

  for (let byte of userBuffer) {
    console.log(byte);
  }
}

module.exports = buffer;

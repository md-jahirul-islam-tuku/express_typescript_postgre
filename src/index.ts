import app from "./app";

const main = () => {
  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
};

main();

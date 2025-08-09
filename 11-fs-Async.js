const { readFile, writeFile } = require("fs");

readFile("./content/firsttext.txt", "utf8", (err, result) => {
  if (err) {
    console.error("Error reading first text file:", err);
    return;
  }
  const firsttext = result;
  readFile("./content/second.txt", "utf8", (err, result) => {
    if (err) {
      console.error("Error reading Second text file:", err);
      return;
    }
    const secondText = result;
    writeFile(
      "./content/combinedAsyc.txt",
      `${firsttext} ${secondText}`,
      { flag: "a" },
      (err) => {
        if (err) {
          console.error("Error writing to combined file:", err);
          return;
        }
        console.log("Combined file written successfully.");
      }
    );
  });
});

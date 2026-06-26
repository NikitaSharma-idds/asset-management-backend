const seedAdmin = require("./admin.seed");

async function main() {
  await seedAdmin();
}

main()
  .then(() => {
    console.log("✅ Seeding completed");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
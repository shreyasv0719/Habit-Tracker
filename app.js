const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let habits = [];

console.log(`
██╗  ██╗ █████╗ ██████╗ ██╗████████╗
██║  ██║██╔══██╗██╔══██╗██║╚══██╔══╝
███████║███████║██████╔╝██║   ██║
██╔══██║██╔══██║██╔══██╗██║   ██║
██║  ██║██║  ██║██████╔╝██║   ██║
╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝   ╚═╝

████████╗██████╗  █████╗  ██████╗██╗  ██╗███████╗██████╗
╚══██╔══╝██╔══██╗██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗
   ██║   ██████╔╝███████║██║     █████╔╝ █████╗  ██████╔╝
   ██║   ██╔══██╗██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗
   ██║   ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║
   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
`);

console.log("📅 Started on: " + new Date());
console.log("⏳ Loading Habit Tracker...");

function showMenu() {

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━");
  console.log("     📌 HABIT TRACKER");
  console.log("━━━━━━━━━━━━━━━━━━━━━━");

  console.log("1. ➕ Add Habit");
  console.log("2. 📋 View Habits");
  console.log("3. ✅ Mark Habit Complete");
  console.log("4. ❌ Delete Habit");
  console.log("5. 🚪 Exit");

  rl.question("\n👉 Choose option: ", handleInput);
}

function handleInput(choice) {

  if (choice === "1") {

    rl.question("📝 Enter habit name: ", function(habit) {

      if (habit === "") {

        console.log("⚠ Habit name cannot be empty");

      } else {

        habits.push({
          name: habit,
          completed: false
        });

        console.log("✅ Habit Added Successfully!");
      }

      showMenu();
    });

  } else if (choice === "2") {

    console.log("\n━━━━━━━━━━━━━━━━━━━━━━");
    console.log("📋 YOUR HABITS");
    console.log("━━━━━━━━━━━━━━━━━━━━━━");

    console.log("📌 Total Habits: " + habits.length);

    let completedCount = 0;

    for (let i = 0; i < habits.length; i++) {

      if (habits[i].completed) {
        completedCount++;
      }
    }

    console.log("✅ Completed: " + completedCount + "/" + habits.length);

    if (habits.length === 0) {

      console.log("⚠ No habits added.");

    } else {

      for (let i = 0; i < habits.length; i++) {

        let status;

        if (habits[i].completed) {
          status = "✅ Completed";
        } else {
          status = "⌛ Pending";
        }

        console.log(
          "• " +
          (i + 1) +
          ". " +
          habits[i].name +
          " - " +
          status
        );
      }
    }

    showMenu();

  } else if (choice === "3") {

    rl.question("🔢 Enter habit number: ", function(number) {

      let index = number - 1;

      if (habits[index]) {

        habits[index].completed = true;

        console.log("🎉 Habit marked completed!");
        console.log("🔥 Keep going! Stay consistent!");

      } else {

        console.log("⚠ Invalid habit number");
      }

      showMenu();
    });

  } else if (choice === "4") {

    rl.question("🗑 Enter habit number to delete: ", function(number) {

      let index = number - 1;

      if (habits[index]) {

        let deletedHabit = habits[index].name;

        habits.splice(index, 1);

        console.log("❌ " + deletedHabit + " deleted!");

      } else {

        console.log("⚠ Invalid habit number");
      }

      showMenu();
    });

  } else if (choice === "5") {

    console.log("\n━━━━━━━━━━━━━━━━━━━━━━");
    console.log("👋 Thanks for using Habit Tracker!");
    console.log("🔥 Stay consistent and keep improving!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━");

    rl.close();

  } else {

    console.log("⚠ Invalid option");
    showMenu();
  }
}

showMenu();
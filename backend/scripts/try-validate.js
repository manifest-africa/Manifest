import { registerSchema } from "../src/validation/auth.schemas.js";

function show(label, input) {
  const result = registerSchema.safeParse(input);
  console.log(`\n--- ${label} ---`);

  if (result.success) {
    console.log("success:", true);
    console.log("data:", result.data);
  } else {
    console.log("success:", false);
    console.log(
      result.error.issues.map((issue) => ({
        field: issue.path[0],
        message: issue.message,
      }))
    );
  }
}

show("valid, messy input", {
  name: "  Eric  ",
  email: " Eric@X.com ",
  password: "correct-horse",
});

show("everything wrong", {
  name: "",
  email: "not-an-email",
  password: "abc",
});

show("extra field", {
  name: "Eric",
  email: "eric@x.com",
  password: "correct-horse",
  role: "admin",
});

show("missing email", {
  name: "Eric",
  password: "correct-horse",
});
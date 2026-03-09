

// ---- FUNCTIONS ----
const errorFuction = async function (req) {
  // Simulate business error using req.reject()
  return req.reject(234, "This is an error from errorFuction");
};

const successFunction = async function (req) {
  return {
    ok: true,
    message: "successFunction executed successfully",
    echo: "Function OK"
  };
};

// ---- ACTIONS ----
const errorAction = async function (req) {
  // Throw an action-level error
  return req.reject(500, "errorAction failed due to simulated error");
};

const successAction = async function (req) {
  return {
    ok: true,
    message: "successAction completed successfully",
    echo: "Action OK"
  };
  
};

module.exports = {
  errorAction,
  errorFuction,
  successAction,
  successFunction
};


// ---- FUNCTIONS ----
const errorFuction = async function (req) {
  // Simulate business error using req.reject()
  return req.error(404, "This is an error from errorFuction");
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
  return req.reject(404, "errorAction failed due to simulated error");
};

const successAction = async function (req) {
  return {
    ok: true,
    message: "successAction completed successfully",
    echo: "Action OK"
  };
  
};

const getUserData = async function(req){
  
const u = req.user;

  return {
    id: u.id,
    email: u.attr.email,
    roles: Object.keys(u.roles)
  };

}

module.exports = {
  errorAction,
  errorFuction,
  successAction,
  successFunction,
  getUserData
};
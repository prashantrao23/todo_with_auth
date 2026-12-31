const userSessionId = new Map();

function setUser(id, user){
    userSessionId.set(id,user);
}

function getUser(id, user){
    const get_user = userSessionId.get(id);
    return get_user;
}

function removeUser(id) {
    userSessionId.delete(id);
}

module.exports = {setUser, getUser, removeUser}
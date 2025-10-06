let inMemoryWorkshop;

function init() {
    inMemoryWorkshop = [];
    return Promise.resolve();
}

function getWorkshopList() {
    return new Promise((resolve, ) => {
        resolve(inMemoryWorkshop)
    })
}

function getWorkshopByName(name) {
    return new Promise((resolve, reject) => {
        if (!name) {
            reject(new Error("name parameter is required"))
        }
        resolve(inMemoryWorkshop.find(workshop => workshop.name === name))
    })
}

function addWorkshop(name, description) {
    return new Promise((resolve, reject) => {
        if (!name) {
            reject(new Error("Workshop name required"))
        }
        if (!description) {
            reject(new Error("Workshop description required"))
        }
        inMemoryWorkshop.push({
            name: name,
            description: description
        })
        resolve()
    })
}

function removeWorkshopByName(name) {
    return new Promise((resolve, reject) => {
        let workshop = inMemoryWorkshop.find(w => w.name === name)
        if (!workshop) {
            return reject(new Error("Workshop not found"))
        }
        inMemoryWorkshop.pop(inMemoryWorkshop.indexOf(workshop))

        resolve()
    })
}

function updateWorkshop(oldName, newName, description) {
    return new Promise((resolve, reject) => {
        let workshop = inMemoryWorkshop.find(w => w.name === oldName)
        if (!workshop) {
            return reject(new Error("Workshop not found"))
        }
        workshop.name = newName
        workshop.description = description
        resolve()
    })
}


module.exports = {
    init,
    getWorkshopList,
    getWorkshopByName,
    addWorkshop,
    removeWorkshopByName,
    updateWorkshop
}
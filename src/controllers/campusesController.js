const campuses = [
    { id: 1, code: "AUB", name: "Auburn Campus", city: "Auburn", open: true, programs: ["CS", "IT", "Nursing"] },
    { id: 2, code: "KCC", name: "Kent Campus", city: "Kent", open: true, programs: ["CS", "Business"] },
    { id: 3, code: "SEA", name: "Seattle Center", city: "Seattle", open: false, programs: ["Continuing Ed"] },
    { id: 4, code: "TAC", name: "Tacoma Site", city: "Tacoma", open: true, programs: ["Trades", "IT"] },
    { id: 5, code: "REN", name: "Renton Annex", city: "Renton", open: false, programs: ["ESL", "GED"] }
];

export const getAllInfo = (req, res) => {
    res
    .status(200)
    .json({
        message: "Campus directory routes",
        "routes": [
            "Get /", 
            "Get /about|info", 
            "Get /:id", 
            "GET /search?city=&open=&program="
        ],
    });
}

export const getAllLocations = (req, res) => {
    const locations = campuses.map(campus => ({
        code: campus.code,
        name: campus.name,
        city: campus.city
    }));

    res
    .status(200)
    .json({
        message: "List of campus locations",
        locations: locations
    });
}


const prisma = require("../db");

const SERVICES = [
    {
        service_name: "El Nasr Tyres",
        service_type: "TYRE_CHANGE",
        location: "Cairo",
        availability: true
    },
    {
        service_name: "Nile Lube & Oil",
        service_type: "OIL_CHANGE",
        location: "Giza",
        availability: true
    },
    {
        service_name: "Sparkle Car Wash",
        service_type: "CAR_WASH",
        location: "Alexandria",
        availability: true
    },
    {
        service_name: "Delta Road Rescue",
        service_type: "TOW_SERVICE",
        location: "Dakahlia",
        availability: true
    },
    {
        service_name: "VoltFix Auto",
        service_type: "BATTERY_REPLACEMENT",
        location: "Sharkia",
        availability: true
    },
    {
        service_name: "SafeStop Brakes",
        service_type: "BRAKE_SERVICE",
        location: "Qalyubia",
        availability: true
    },
    {
        service_name: "ScanPro Auto",
        service_type: "ENGINE_DIAGNOSTICS",
        location: "Gharbia",
        availability: true
    },
    {
        service_name: "CoolDrive AC",
        service_type: "AC_SERVICE",
        location: "Port Said",
        availability: true
    },
    {
        service_name: "ElectroCar Center",
        service_type: "CAR_ELECTRICAL",
        location: "Suez",
        availability: false
    },
    {
        service_name: "QuickFuel Egypt",
        service_type: "FUEL_DELIVERY",
        location: "Red Sea",
        availability: true
    }
];

async function main() {
    const result = await prisma.$transaction(async (tx) => {
        await tx.service.deleteMany();
        const created = await tx.service.createMany({ data: SERVICES });
        const total = await tx.service.count();
        return { created: created.count, totalServices: total };
    });

    console.log(
        JSON.stringify({
            ok: true,
            ...result
        })
    );
}

main()
    .catch((error) => {
        console.log(JSON.stringify({ ok: false, error: error.message }));
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

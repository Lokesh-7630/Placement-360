import Student from "../models/Student.js";
import PlacementDrive from "../models/PlacementDrive.js";
import {
    getDepartmentMatchValues,
    normalizeDepartment,
    normalizeDepartmentList
} from "./departmentUtils.js";

export default async function normalizeLegacyDepartments() {
    const entcAliases = getDepartmentMatchValues("ENTC");
    const people = await Student.find({
        role: { $in: ["student", "faculty"] },
        $or: [
            { branch: { $in: entcAliases } },
            { branches: { $in: entcAliases } }
        ]
    }).select("_id role branch branches");

    const peopleOperations = [];
    for (const person of people) {
        if (person.role === "faculty") {
            const branches = normalizeDepartmentList(
                person.branches?.length ? person.branches : [person.branch]
            );
            const branch = branches[0] || normalizeDepartment(person.branch);
            if (
                branch !== person.branch ||
                JSON.stringify(branches) !== JSON.stringify(person.branches || [])
            ) {
                peopleOperations.push({
                    updateOne: {
                        filter: { _id: person._id },
                        update: { $set: { branch, branches } }
                    }
                });
            }
        } else {
            const branch = normalizeDepartment(person.branch);
            if (branch !== person.branch) {
                peopleOperations.push({
                    updateOne: {
                        filter: { _id: person._id },
                        update: { $set: { branch } }
                    }
                });
            }
        }
    }

    if (peopleOperations.length) {
        await Student.bulkWrite(peopleOperations, { ordered: false });
    }

    const drives = await PlacementDrive.find({
        eligibleBranches: { $in: entcAliases }
    }).select("_id eligibleBranches");

    const driveOperations = drives
        .map(drive => ({
            id: drive._id,
            eligibleBranches: normalizeDepartmentList(drive.eligibleBranches)
        }))
        .filter(item => JSON.stringify(item.eligibleBranches) !== JSON.stringify(
            drives.find(drive => String(drive._id) === String(item.id))?.eligibleBranches || []
        ))
        .map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { eligibleBranches: item.eligibleBranches } }
            }
        }));

    if (driveOperations.length) {
        await PlacementDrive.bulkWrite(driveOperations, { ordered: false });
    }

    console.log(
        `Department normalization complete: ${peopleOperations.length} student/faculty records and ${driveOperations.length} placement drives updated.`
    );
}

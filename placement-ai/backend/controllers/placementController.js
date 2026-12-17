
import ExcelJS from "exceljs";
import Student from "../models/Student.js";

// Bulk import students from Excel
export const importStudents = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an Excel file"
            });
        }

        // Read Excel file
        const workbook = new ExcelJS.Workbook();

        await workbook.xlsx.load(req.file.buffer);

        const worksheet = workbook.worksheets[0];

        if (!worksheet) {
            return res.status(400).json({
                message: "Excel worksheet is empty"
            });
        }

        // Read column headers
        const headers = {};

        worksheet.getRow(1).eachCell((cell, colNumber) => {
            headers[String(cell.value).trim().toLowerCase()] = colNumber;
        });

        const requiredColumns = [
            "name",
            "email",
            "branch",
            "graduationyear"
        ];

        const missingColumns = requiredColumns.filter(
            column => !headers[column]
        );

        if (missingColumns.length > 0) {
            return res.status(400).json({
                message: "Missing required Excel columns",
                missingColumns
            });
        }

        const validStudents = [];
        const errors = [];
        const seenEmails = new Set();

        // Process student rows
        for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber++) {
            const row = worksheet.getRow(rowNumber);

            const name = row.getCell(headers.name).text.trim();
            const email = row.getCell(headers.email).text.trim().toLowerCase();
            const branch = row.getCell(headers.branch).text.trim();
            const graduationYear = Number(
                row.getCell(headers.graduationyear).value
            );

            const skillsColumn = headers.skills;
            const skillsValue = skillsColumn
                ? row.getCell(skillsColumn).text.trim()
                : "";

            if (!name && !email && !branch && !skillsValue) {
                continue;
            }

            if (!name || !email || !branch || !graduationYear) {
                errors.push({
                    row: rowNumber,
                    email,
                    message: "Required student details are missing"
                });
                continue;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errors.push({
                    row: rowNumber,
                    email,
                    message: "Invalid email address"
                });
                continue;
            }

            if (
                !Number.isInteger(graduationYear) ||
                graduationYear < 2000 ||
                graduationYear > 2100
            ) {
                errors.push({
                    row: rowNumber,
                    email,
                    message: "Invalid graduation year"
                });
                continue;
            }

            if (seenEmails.has(email)) {
                errors.push({
                    row: rowNumber,
                    email,
                    message: "Duplicate email in Excel file"
                });
                continue;
            }

            seenEmails.add(email);

            validStudents.push({
                name,
                email,
                branch,
                graduationYear,
                skills: skillsValue
                    ? skillsValue.split(",").map(skill => skill.trim()).filter(Boolean)
                    : [],
                role: "student",
                isActive: false
            });
        }

        // Check existing students in MongoDB
        const emails = validStudents.map(student => student.email);

        const existingStudents = await Student.find({
            email: { $in: emails }
        }).select("email");

        const existingEmails = new Set(
            existingStudents.map(student => student.email)
        );

        const newStudents = validStudents.filter(student => {
            if (existingEmails.has(student.email)) {
                errors.push({
                    email: student.email,
                    message: "Email already exists in database"
                });
                return false;
            }

            return true;
        });

        // Save valid students
        let importedCount = 0;

        if (newStudents.length > 0) {
            const result = await Student.insertMany(
                newStudents,
                { ordered: false }
            );

            importedCount = result.length;
        }

        return res.status(200).json({
            message: "Excel import completed",
            summary: {
                totalRows: worksheet.rowCount - 1,
                imported: importedCount,
                skipped: errors.length
            },
            errors
        });

    } catch (error) {
        console.error("Excel import error:", error);

        return res.status(500).json({
            message: "Failed to import students"
        });
    }
};

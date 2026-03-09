const cds = require('@sap/cds');

const customlogic = require('../customLogics/customLogic')


class functionandActionService extends cds.ApplicationService {

    init() {

        this.on('errorFuction', customlogic.errorFuction)
        this.on('successFunction', customlogic.successFunction)
        this.on('errorAction', customlogic.errorAction)
        this.on('successAction', customlogic.successAction)

        // -------------------------------
        // NEW: Functions & Actions (4)
        // -------------------------------

        // 1) Function with parameters + return
        this.on('computeScore', async (req) => {
            const { name, age } = req.data;

            if (!name || age == null) {
                return req.reject(400, 'Parameters "name" and "age" are required.');
            }
            if (age < 0) {
                return req.reject(422, 'Age cannot be negative.');
            }

            // simple deterministic score
            const score = Math.min(100, (name.length * 5) + (age * 2));
            return {
                ok: true,
                message: 'Score computed successfully',
                score
            };
        });

        // 2) Function with parameters, no return
        this.on('checkEligibility', async (req) => {
            const { age, enrolled } = req.data;
            if (age == null) return req.reject(400, '"age" is required');

            // purely read-only checks; no return body
            if (age < 18 && enrolled) {
                // Example: just a business warning turned into error for demo
                return req.reject(409, 'Underage students cannot be marked as enrolled.');
            }
            return {}; // empty as per CDS returns {}
        });

        // 3) Action with parameters + return
        this.on('upsertStudent', async (req) => {
            const { student } = req.data;
            if (!student?.name || !student?.email) {
                return req.reject(400, 'student.name and student.email are required');
            }

            // const tx = cds.transaction(req);
            // Check if a student exists by unique email
            // const existing = await tx.run(
            //     SELECT.one.from(students).where({ email: student.email })
            // );

            // let id, status;
            // if (existing) {
            //     await tx.run(UPDATE(students).set(student).where({ email: student.email }));
            //     id = existing.ID;
            //     status = 'updated';
            // } else {
            //     const inserted = await tx.run(INSERT.into(students).entries(student));
            //     // INSERT result may vary; normalize ID retrieval
            //     id = inserted?.ID || inserted?.[0]?.ID;
            //     status = 'created';
            // }

            return {
                id: 1,
                status: 'pass',
                message: `Student ${student.name} successfully`
            };
        });

        // 4) Action with parameters, no return
        this.on('sendNotification', async (req) => {
            const { targetEmail, subject, body } = req.data;
            if (!targetEmail || !subject) return req.reject(400, 'targetEmail and subject are required');

            // Side-effect placeholder (email/event/etc.). Do your integration here.
            // await someEmailService.send({ to: targetEmail, subject, text: body });

            return; // no response body
        });













        // getting user data.

        this.on('me',customlogic.getUserData);


        return super.init();
    }
}


module.exports = { functionandActionService }
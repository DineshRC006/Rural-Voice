const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        const db = mongoose.connection.db;

        // Move everybody to Ariyalur for test
        const ariyalur = await db.collection('villages').findOne({ name: 'Ariyalur' });
        if (ariyalur) {
            const res = await db.collection('users').updateMany(
                {},
                { $set: { village: ariyalur._id, villageName: 'Ariyalur' } }
            );
            console.log(`Moved ${res.modifiedCount} users to Ariyalur`);
        } else {
            console.log('Ariyalur not found!');
        }

        process.exit(0);
    }).catch(e => {
        console.error(e);
        process.exit(1);
    });

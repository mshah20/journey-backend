import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import axios from 'axios';
import * as cheerio from 'cheerio';
import 'dotenv/config';
import admin from "firebase-admin";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
// const serviceAccount = require("./config/serviceAccountKey.json");

const PORT = process.env.PORT || 3000;
const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

if (!serviceAccountJson) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is not configured");
}

const serviceAccount = JSON.parse(serviceAccountJson);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});
  
const auth = admin.auth();
const db = admin.firestore();

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

const errorMap = {
    'auth/id-token-expired': { status: 401, message: 'Your session has expired. Please login again.' } ,
    'INVALID_EMAIL': { status: 401, message: 'Invalid login credentials.' },
    'INVALID_LOGIN_CREDENTIALS': { status: 401, message: 'Invalid login credentials.' },
}

const linkedInExtract = async (jobURL) => {
    try {
        if (!jobURL.startsWith("https://www.linkedin.com/jobs/view/")) {
            return { status: 400, message: "Invalid URL." }
        }

        const response = await axios.get(jobURL);
        const $ = cheerio.load(response.data);

        const jobTitle = $(".top-card-layout__title").text().trim()
        const companyName = $(".topcard__org-name-link").text().trim()
        const companyURLFull = $(".topcard__org-name-link").attr("href");
        const companyURL = companyURLFull.split("?")[0];
        const description = $(".show-more-less-html__markup").html()
            .replace(/\s+/g, ' ')            // replace whitespace
            .trim();
        
        const result = {
            jobTitle,
            jobURL,
            companyName,
            companyURL,
            description,
            status: 200
        }

        // console.log(result)
        return result
    } 
    catch (error) {
        console.error(error)        
    }
}

const toJobResponse = (doc) => {
    const job = { ...doc.data() };
    delete job.uid;
    delete job.timestamp;

    return { ...job, id: doc.id };
};



app.get('/test', async (req, res) => {
    return res.status(200).json({
        message: "Test endpoint successful."        
    })
})

app.get('/import', async (req, res) => {
    const { url } = req.query;

    // Test Example Output
    // setTimeout(() => res.send({       
    //     jobTitle: 'Web Developer',
    //     jobURL: url,
    //     companyName: 'DataAnnotation',
    //     companyURL: 'https://www.linkedin.com/company/dataannotationtech',
    //     description: 'We are looking for a Web Developer to join our team to train AI models. You will measure the progress of these AI chatbots, evaluate their logic, and solve problems to improve the quality of each model.<br><br>To apply to this role, you will need to be proficient in either Python and/or JavaScript. Your role will require proficiency in at least one programming language (JavaScript, Python, C#, C++, HTML, SQL, or Swift) in order to solve coding problems (think LeetCode, HackerRank, etc). For each coding problem, you must be able to explain how your solution solves the problem.<br><br><strong>Benefits<br><br></strong> <ul> <li>This is a full-time or part-time REMOTE position</li> <li>You’ll be able to choose which projects you want to work on</li> <li>You can work on your own schedule</li> <li>Projects are paid hourly starting at $40+ USD per hour, with bonuses on high-quality and high-volume work<br><br></li> </ul><strong>Responsibilities<br><br></strong> <ul> <li>Give AI chatbots coding challenges and evaluate their outputs</li> <li>Evaluate the quality produced by AI models for correctness and performance<br><br></li> </ul><strong>Qualifications<br><br></strong> <ul> <li>Fluency in English (native or bilingual level)</li> <li>Detail-oriented</li> <li>Experience with algorithms, data structures, and debugging workflows </li> <li>A current, in progress, or completed Bachelor’s degree is preferred but not required<br><br></li> </ul><strong>Notes<br><br></strong>Payment is made via PayPal. We will never ask for any money from you. PayPal will handle any currency conversions from USD. Only applicants in the United States will be considered for this role. This is an independent contract position.<br><br>#coder'
    // }), 2000)

    const result = await linkedInExtract(url)

    if (result.status === 200) {
        // setTimeout(() => {
        //     res.set('Content-Type', 'application/json')
        //     res.status(200).send(result)
        // }, 2000)
        
        res.set('Content-Type', 'application/json')
        res.status(200).send(result)
    } else {
        res.status(result.status).json({ message: result.message })
    }    
})

app.post("/signup", async (req, res) => {
    const { email, password } = req.body;
  
    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields!"})
    }
    
    try {
        const user = await auth.createUser({
            email,
            password
        });
    
        await db.collection("users").doc(user.uid).set({
            email,
            createdAt: admin.firestore.Timestamp.now(),
            uid: user.uid
        });
    
        return res.status(200).json({
            message: "Account created successfully."
        });
    
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
})

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields!" });
    }

    try {
        const response = await axios.post(
            `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_APIKEY}`,
        {
            email,
            password,
            returnSecureToken: true
        }
        );

        const { idToken, localId: uid } = response.data;

        return res.status(200).json({
            message: "Login successful",
            idToken
        });

    } catch (error) {
        const code = error.response?.data?.error?.message;    
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})

app.post("/reset-password", async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is required." });
    }

    try {
        await axios.post(
            `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${process.env.FIREBASE_APIKEY}`,
            {
                requestType: "PASSWORD_RESET",
                email
            }
        );

        return res.status(200).json({
            message: "If an account exists for that email, a password reset link has been sent."
        });
    } catch (error) {
        const code = error.response?.data?.error?.message;

        if (code === "EMAIL_NOT_FOUND") {
            return res.status(200).json({
                message: "If an account exists for that email, a password reset link has been sent."
            });
        }

        console.error("Failed to send password reset email:", code || error.message);
        return res.status(400).json({
            message: "Unable to send a password reset email. Please try again later."
        });
    }
})

app.post("/jobs", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
    
        const {
            jobBoard,     
            jobURL,
            title,
            company,
            companyURL,
            description,
            date,
            status 
        } = req.body;
    
        if (!title || !company || !date) {
            return res.status(400).json({ message: "Missing required fields!" });
        }
        
        await db.collection("jobs").add({
            uid,
            jobBoard,     
            jobURL,
            title,
            company,
            companyURL,
            description,
            date,
            timestamp: admin.firestore.Timestamp.now(),
            status            
        });

        return res.status(200).json({
            message: "Job added successfully."
        });

    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})

app.get("/jobs", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;

        if (req.query.limit !== undefined) {
            if (typeof req.query.limit !== "string" || !/^\d+$/.test(req.query.limit)) {
                return res.status(400).json({ message: "Invalid page size." });
            }

            const pageSize = Number(req.query.limit);
            if (pageSize < 1 || pageSize > 20) {
                return res.status(400).json({ message: "Page size must be between 1 and 20." });
            }

            const cursorId = req.query.cursor;
            if (cursorId !== undefined && (typeof cursorId !== "string" || !cursorId)) {
                return res.status(400).json({ message: "Invalid pagination cursor." });
            }

            let query = db
                .collection("jobs")
                .where("uid", "==", uid)
                .orderBy("timestamp", "desc")
                .limit(pageSize + 1);

            if (cursorId) {
                const cursorDoc = await db.collection("jobs").doc(cursorId).get();
                if (!cursorDoc.exists || cursorDoc.data().uid !== uid) {
                    return res.status(400).json({ message: "Invalid pagination cursor." });
                }
                query = query.startAfter(cursorDoc);
            }

            const snapshot = await query.get();
            const pageDocs = snapshot.docs.slice(0, pageSize);
            const hasMore = snapshot.docs.length > pageSize;
            const jobs = pageDocs.map(toJobResponse);

            return res.status(200).json({
                message: "Jobs obtained successfully.",
                jobs,
                hasMore,
                nextCursor: hasMore ? pageDocs[pageDocs.length - 1].id : null
            });
        }

        const snapshot = await db
        .collection("jobs")
        .where("uid", "==", uid)
        .orderBy("date", "desc")
        .orderBy("timestamp", "desc")
        .get();

        const jobs = snapshot.docs.map(toJobResponse);

        return res.status(200).json({
            message: "Jobs obtained successfully.",
            jobs
        });

    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})

app.get("/jobs/stats", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
        const userJobs = db.collection("jobs").where("uid", "==", uid);

        const [
            totalSnapshot,
            appliedSnapshot,
            rejectedSnapshot,
            offeredSnapshot,
            acceptedSnapshot
        ] = await Promise.all([
            userJobs.count().get(),
            userJobs.where("status", "==", "applied").count().get(),
            userJobs.where("status", "==", "rejected").count().get(),
            userJobs.where("status", "==", "offered").count().get(),
            userJobs.where("status", "==", "accepted").count().get()
        ]);

        return res.status(200).json({
            message: "Application statistics obtained successfully.",
            stats: {
                total: totalSnapshot.data().count,
                applied: appliedSnapshot.data().count,
                rejected: rejectedSnapshot.data().count,
                offered: offeredSnapshot.data().count,
                accepted: acceptedSnapshot.data().count
            }
        });
    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;

        return res.status(status).json({ message });
    }
})

app.put("/jobs/:id", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;

        const jobId = req.params.id;
        const updates = req.body;

        const docRef = db.collection("jobs").doc(jobId);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ message: "Job not found." });
        }

        if (doc.data().uid !== uid) {
            return res.status(403).json({ message: "Not allowed to update this job." });
        }

        await docRef.update(updates);
        return res.status(200).json({ message: "Job updated successfully." });

    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})

app.delete("/jobs/:id", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
    
        const jobId = req.params.id;
    
        const doc = await db.collection("jobs").doc(jobId).get();
  
        if (!doc.exists || doc.data().uid !== uid) {
            return res.status(403).json({ message: "Not allowed." });
        }
  
        await db.collection("jobs").doc(jobId).delete();
  
        return res.status(200).json({ message: "Job deleted successfully." });
  
    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})

app.post("/boards", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
    
        const {
            company,
            url
        } = req.body;
    
        if (!company || !url) {
            return res.status(400).json({ message: "Missing fields!" });
        }
        
        await db.collection("boards").add({
            uid,
            company,
            url,
            isFavorite: false,
            timestamp: admin.firestore.Timestamp.now(),           
        });

        return res.status(200).json({
            message: "Board added successfully."
        });

    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})
  
app.get("/boards", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;

        const snapshot = await db
        .collection("boards")
        .where("uid", "==", uid)
        .orderBy("isFavorite", "desc")
        .orderBy("company", "asc")
        .get();

        const boards = snapshot.docs.map((doc) => {
            const board = { ...doc.data() };
            delete board.uid;
            delete board.timestamp;

            return { ...board, id: doc.id };
        });

        return res.status(200).json({
            message: "Boards obtained successfully.",
            boards
        });

    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})

app.put("/boards/:id", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;

        const boardId = req.params.id;
        const updates = req.body;

        const docRef = db.collection("boards").doc(boardId);
        const doc = await docRef.get();

        if (!doc.exists) {
        return res.status(404).json({ message: "Board not found." });
        }

        if (doc.data().uid !== uid) {
        return res.status(403).json({ message: "Not allowed to update this board." });
        }

        await docRef.update(updates);
        return res.status(200).json({ message: "Board updated successfully." });

    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})

app.delete("/boards/:id", async (req, res) => {
    try {
        const idToken = req.headers.authorization?.split(" ")[1];
        const decoded = await auth.verifyIdToken(idToken);
        const uid = decoded.uid;
    
        const boardId = req.params.id;
    
        const doc = await db.collection("boards").doc(boardId).get();
  
        if (!doc.exists || doc.data().uid !== uid) {
            return res.status(403).json({ message: "Not allowed." });
        }
  
        await db.collection("boards").doc(boardId).delete();
  
        return res.status(200).json({ message: "Board deleted successfully." });
  
    } catch (error) {
        const code = error.code
        const status = errorMap[code] ? errorMap[code].status : (error.status || 400);
        const message = errorMap[code] ? errorMap[code].message : error.message;
    
        return res.status(status).json({ message });
    }
})

app.listen(PORT, () => {console.log(`Server started on port ${PORT}`)})
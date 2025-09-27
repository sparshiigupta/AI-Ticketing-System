import { inngest } from "../client.js";
import User from "../../models/user.js";
import { NonRetriableError } from "inngest";
import { sendEmail } from "../../utils/mailer.js";

export const onUserSignup = inngest.createFunction(
    { id: "on/user/signup", retries: 2 },
    { event: "user/signup" },
    async ({ event, step }) => {
        try{
            const {name, email} = event.data;
            const user = await step.run("get-user-details", async () => {
                const userObject = await User.findOne({email})
                if(!userObject){
                    throw new NonRetriableError("User not found in database");
                }
                return userObject;
            })

            await step.run("send-welcome-email", async () => {
                const subject = "Welcome to the Ticketing System!";
                const text = `
                Hello ${name},
                \n\nThank you for signing up for our Ticketing System. We're excited to have you on board!
                \n\nBest regards,
                \nThe Ticketing System Team
                `;

                await sendEmail(user.email, subject, text);
            })

            return { success: true };
        }catch(error){
            console.error("Error in onUserSignup function:", error.message);
            return { success: false}
        }
    }
)
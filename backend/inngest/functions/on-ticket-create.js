import inngest from "../client.js";
import Ticket from "../../models/ticket.js";
import User from "../../models/user.js";
import { NonRetriableError } from "inngest";
import { sendEmail } from "../../utils/mailer.js";
import { analyseTicket } from "../../utils/ai.js";

export const onTicketCreated = inngest.createFunction(
    {id: "on/ticket/create", retries: 0,concurrency: { limit: 1 }},
    {event: "ticket/create"},
    async ({event, step}) => {
        try{
            const {ticketId} = event.data;
            const ticket = await step.run("fetch-ticket", async() => {
                const ticketObject = await Ticket.findById(ticketId);
                if(!ticketObject){
                    throw new NonRetriableError("Ticket not found in database");
                }
                return ticketObject;
            })

            await step.run("update-ticket-status", async() => {
                await Ticket.findByIdAndUpdate(ticket._id, {
                    status: "TODO"
                });
            })

            console.log("Sending data to AI", ticket)
            const aiResponse = await analyseTicket(ticket)

            console.log("AI Response:", aiResponse)

            const relatedskills = await step.run("ai-processing", async() => {
                let skills = []
                if(aiResponse){
                    await Ticket.findByIdAndUpdate(ticket._id, {
                        priority: !["low", "medium", "high"]
                        .includes(aiResponse.priority) ? "medium"
                        : aiResponse.priority,
                        helpfulNotes: aiResponse.notes,
                        status: "IN_PROGRESS",
                        relatedSkills: aiResponse.required_skills
                    })

                    skills = aiResponse.required_skills || []
                }
                return skills;
            })

            const moderator = await step.run("assign-moderator", async() => {
                let user = await User.findOne({
                    role: "moderator",
                    skills: {
                        $elemMatch: { 
                            $regex: relatedskills.join("|"),
                            $options: "i"
                        }
                    }
                });

                if(!user){
                    user = await User.findOne({role: "admin"});
                }

                await Ticket.findByIdAndUpdate(ticket._id, {
                    assignedTo: user?._id || null,
                })

                return user;
            })

            await step.run("send-email-notification", async() => {
                if(moderator){
                    const finalTicket = await Ticket.findById(ticket._id);
                    await sendEmail(
                        moderator.email,
                        "Ticket Assigned: " + finalTicket.title,
                        `Hello ${moderator?.name},
                        \n\nA new ticket titled "${finalTicket.title}" has been assigned to you. Please review and take the necessary actions.
                        \n\nBest regards,
                        \nThe Ticketing System Team`
                    )
                }
            })

            return { success: true };
        }
        catch(error){
            console.error("Error in onTicketCreated function:", error.message);
            return { success: false }
        }

    }
)
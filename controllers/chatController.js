const OpenAI = require("openai")
const Chat = require("../models/Chat");
const { Messages } = require("openai/resources/chat/completions.js");
const { model } = require("mongoose");
const { Content } = require("openai/resources/skills.js");

const askQuestion = async (req, res) => {


    try {


        const client = new OpenAI({

            apiKey: process.env.OPENAI_KEY,
            baseURL: "https://openrouter.ai/api/v1"



        });


        const { question } = req.body;
        if (!question) {

            returnres.status(401).json({

                success: false,
                message: "please write question"

            })


        }


        const response = await client.chat.completions.create({
            model: "google/gemma-4-31b-it:free",

            messages: [

                {

                    role: "system",
                    content: "you are help teacher . explain in simple Hinglish with examples"



                },

                {

                    role: "user",
                    content: question


                }


            ]


        });



        const answer = response.choices[0].message.content;
        const chat = await Chat.create({ question, answer });


        res.status(201).json({



            success: true,
            message: "answer generated succesfully",
            data: chat



        });


    }

    catch (err) {


        console.log("unable to solve doubt", err);

        res.status(500).json({

            success: false,
            message: "failed to generate answer",

            error: err.message



        });



    }


};


const getAllChats = async (req, res) => {


    try {


        const chats = await Chat.find().sort({ ceratedAt: -1 });
        res.status(201).json({

            success: true,
            message: "all chat history",
            chats



        })

    }

    catch (err) {

        console.log("unable to fetch chays", err);
        res.status(500).json({

            success: false,
            message: "unable to fetch chat histiry"


        });


    }

};

module.exports = { askQuestion, getAllChats }
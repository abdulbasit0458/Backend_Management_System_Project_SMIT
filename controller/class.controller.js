const express = require("express");
const Class = require("../Models/class.js");

const classList = async (req, res) => {
    try{
        const data = await Class.find();
        res.json({code: 200, messsage:"class list find ", data: data});        
    }catch(err){
        res.json({code: 500, message: "Internal server error", error: err.message});
    }};



const createClass = async (req, res) => {
    try{
        const { name, room, teacher } = req.body;
        const data = await Class.create({
            name,
            room,
            teacher
        });
        res.json({code: 201, message: "Class created successfully", data: data});
    }catch(err){
        res.json({code: 500, message: "Internal server error", error: err.message});
    }};

    module.exports = { classList, createClass };

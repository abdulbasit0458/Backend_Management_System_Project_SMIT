const sendGrid = require("@sendgrid/mail");





const sendEmail = async (to, subject, templateId, dynamicTemplateData) => 
{
    
    sendGrid.setApiKey(process.env.SENDGRID_API_KEY);
    await sendGrid.send({
        to,
        from: process.env.SENDGRID_FROM_EMAIL,
        subject,
        templateId,
        dynamicTemplateData,
    })
    return {message: "Email sent successfully"};

}
module.exports = {
    sendEmail,
};
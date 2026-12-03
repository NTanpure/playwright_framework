import { info } from "console";
import fs from "fs";


class Logger
{

    static logFolder = "./logs";

    static logFile= "./logs/automation.log";


    static createlogFolder()
    {
        fs.mkdirSync(Logger.logFolder, {recursive :true})
    }

    static getTime()
    {
        return new Date().toLocaleString()    // let D1=new date()  //2026-10-10 8.10AM
                                            // D1.toLocaleString()
    }


    static info(message)  //Entering text:  standard_user
    {
        Logger.createlogFolder()
        const logmessage = `[INFO] ${Logger.getTime()} -${message}` 
        console.log(logmessage)
        fs.appendFileSync(Logger.logFile, logmessage + "\n");
    }

    static sucess(message)
    {
        Logger.createlogFolder()
        const logmessage = `[SUCCESS] ${Logger.getTime()} -${message}` 
        console.log(logmessage)
        fs.appendFileSync(Logger.logFile, logmessage + "\n");
    }


    static error(message)
    {
        Logger.createlogFolder()
        const logmessage = `[ERROR] ${Logger.getTime()} -${message}` 
        console.log(logmessage)
        fs.appendFileSync(Logger.logFile, logmessage + "\n");
    }

}

export default Logger;